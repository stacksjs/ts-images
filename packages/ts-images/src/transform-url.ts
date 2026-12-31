import type { PreDecodeScanner } from './codecs'
import type { ImageData, ResizeFit, ResizeOptions } from './core'
import { createHash } from 'node:crypto'
import { decode, detectFormat, encode } from './codecs'
import {
  blur,
  composite,
  contrast,
  createSolidColor,
  crop,
  flip,
  flop,
  getDominantColor,
  grayscale,
  invert,
  modulate,
  resize,
  rotate,
  sepia,
  sharpen,
  trim,
} from './core'
import { imageToSplatHash, splatHashToBase64 } from './splathash'
import { rgbaToThumbHash } from './thumbhash'

export type UrlImageFormat = 'auto' | 'avif' | 'webp' | 'jpeg' | 'png' | 'gif'
export type ResolvedUrlImageFormat = Exclude<UrlImageFormat, 'auto'>

export interface ImageTransformBounds {
  maxWidth?: number
  maxHeight?: number
  maxPixels?: number
  maxBlur?: number
  allowedWidths?: readonly number[]
}

export interface ImageTransformSpec {
  width?: number
  height?: number
  dpr?: number
  fit: ResizeFit
  position: NonNullable<ResizeOptions['position']>
  focus?: readonly [number, number]
  crop?: { left: number, top: number, width: number, height: number }
  format: UrlImageFormat
  resolvedFormat: ResolvedUrlImageFormat
  quality: number
  lossless?: boolean
  rotate?: number
  flip?: 'h' | 'v' | 'hv'
  blur?: number
  sharpen?: number
  grayscale?: boolean
  sepia?: boolean
  invert?: boolean
  brightness?: number
  saturation?: number
  hue?: number
  contrast?: number
  background?: string
  trim?: boolean
  maxBytes?: number
  placeholder?: 'thumbhash' | 'splathash' | 'dominant'
  metaOnly?: boolean
}

export interface ImageHistogram {
  r: number[]
  g: number[]
  b: number[]
  luma: number[]
}

export interface ImageTransformResult {
  bytes: Uint8Array
  contentType: string
  format: ResolvedUrlImageFormat
  width: number
  height: number
  originalWidth: number
  originalHeight: number
  originalBytes: number
  savingsBytes: number
  savingsPercent: number
  cacheKey: string
  dominantColor: string
  thumbhash?: string
  splathash?: string
  histogram?: ImageHistogram
}

const MIME_BY_FORMAT: Record<ResolvedUrlImageFormat, string> = {
  avif: 'image/avif',
  webp: 'image/webp',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function parseIntParam(raw: string | null): number | undefined {
  if (!raw) return undefined
  const n = Number.parseInt(raw, 10)
  return Number.isFinite(n) ? n : undefined
}

function parseFloatParam(raw: string | null): number | undefined {
  if (!raw) return undefined
  const n = Number.parseFloat(raw)
  return Number.isFinite(n) ? n : undefined
}

function parseBoolParam(raw: string | null): boolean {
  if (!raw) return false
  return ['1', 'true', 'yes', 'on'].includes(raw.toLowerCase())
}

function parseHexColor(hex: string): [number, number, number, number] | null {
  const clean = hex.replace(/^#/, '').trim()
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    const r = Number.parseInt(clean[0]! + clean[0]!, 16)
    const g = Number.parseInt(clean[1]! + clean[1]!, 16)
    const b = Number.parseInt(clean[2]! + clean[2]!, 16)
    return [r, g, b, 255]
  }
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return [
      Number.parseInt(clean.slice(0, 2), 16),
      Number.parseInt(clean.slice(2, 4), 16),
      Number.parseInt(clean.slice(4, 6), 16),
      255,
    ]
  }
  return null
}

/**
 * Negotiate best web image format from an HTTP `Accept` header.
 */
export function negotiateImageFormat(acceptHeader?: string, fallback: ResolvedUrlImageFormat = 'webp'): ResolvedUrlImageFormat {
  const accept = (acceptHeader || '').toLowerCase()
  if (accept.includes('image/avif')) return 'avif'
  if (accept.includes('image/webp')) return 'webp'
  if (accept.includes('image/jpeg')) return 'jpeg'
  if (accept.includes('image/png')) return 'png'
  return fallback
}

/**
 * Parse and strictly validate on-the-fly URL query parameters for image delivery.
 * Protects against decompression/resize DoS via configurable pixel & dimension bounds.
 */
export function parseImageTransformQuery(
  input: URLSearchParams | string | Record<string, string | undefined>,
  acceptHeader?: string,
  bounds: ImageTransformBounds = {},
): ImageTransformSpec {
  const params = input instanceof URLSearchParams
    ? input
    : typeof input === 'string'
      ? new URLSearchParams(input.startsWith('?') ? input.slice(1) : input)
      : new URLSearchParams(
          Object.entries(input)
            .filter(([, v]) => v !== undefined)
            .map(([k, v]) => [k, String(v)]),
        )

  const maxWidth = bounds.maxWidth ?? 4096
  const maxHeight = bounds.maxHeight ?? 4096
  const maxBlur = bounds.maxBlur ?? 100

  const dprRaw = parseFloatParam(params.get('dpr'))
  const dpr = dprRaw ? clamp(dprRaw, 1, 3) : 1

  let width = parseIntParam(params.get('w') ?? params.get('width'))
  let height = parseIntParam(params.get('h') ?? params.get('height'))

  if (width !== undefined) {
    width = clamp(Math.round(width * dpr), 1, maxWidth)
    if (bounds.allowedWidths && bounds.allowedWidths.length > 0) {
      width = bounds.allowedWidths.reduce((best, cand) =>
        Math.abs(cand - width!) < Math.abs(best - width!) ? cand : best, bounds.allowedWidths[0]!)
    }
  }
  if (height !== undefined) {
    height = clamp(Math.round(height * dpr), 1, maxHeight)
  }

  const fitRaw = (params.get('fit') || 'cover').toLowerCase()
  const fit: ResizeFit = (['cover', 'contain', 'fill', 'inside', 'outside'].includes(fitRaw) ? fitRaw : 'cover') as ResizeFit

  const posRaw = (params.get('pos') ?? params.get('position') ?? 'center').toLowerCase()
  const validPos = ['center', 'top', 'bottom', 'left', 'right', 'top-left', 'top-right', 'bottom-left', 'bottom-right']
  const position = (validPos.includes(posRaw) ? posRaw : 'center') as NonNullable<ResizeOptions['position']>

  let focus: [number, number] | undefined
  const focusRaw = params.get('focus')
  if (focusRaw) {
    const parts = focusRaw.split(',').map(s => Number.parseFloat(s.trim()))
    if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
      focus = [clamp(parts[0]!, 0, 1), clamp(parts[1]!, 0, 1)]
    }
  }

  let cropSpec: ImageTransformSpec['crop']
  const cropRaw = params.get('crop')
  if (cropRaw) {
    const nums = cropRaw.split(',').map(s => Number.parseInt(s.trim(), 10))
    if (nums.length === 4 && nums.every(n => Number.isFinite(n) && n >= 0) && nums[2]! > 0 && nums[3]! > 0) {
      cropSpec = { left: nums[0]!, top: nums[1]!, width: nums[2]!, height: nums[3]! }
    }
  }

  const fmtRaw = (params.get('f') ?? params.get('format') ?? 'auto').toLowerCase()
  const normalizedFmt = fmtRaw === 'jpg' ? 'jpeg' : fmtRaw
  const format: UrlImageFormat = (['auto', 'avif', 'webp', 'jpeg', 'png', 'gif'].includes(normalizedFmt)
    ? normalizedFmt
    : 'auto') as UrlImageFormat
  const resolvedFormat: ResolvedUrlImageFormat = format === 'auto'
    ? negotiateImageFormat(acceptHeader, 'webp')
    : format

  const quality = clamp(parseIntParam(params.get('q') ?? params.get('quality')) ?? 82, 1, 100)
  const lossless = parseBoolParam(params.get('lossless')) || undefined

  const rotRaw = parseIntParam(params.get('rotate') ?? params.get('rot'))
  const rot = rotRaw !== undefined ? ((rotRaw % 360) + 360) % 360 : undefined

  const flipRaw = (params.get('flip') || '').toLowerCase()
  const flipVal = (['h', 'v', 'hv'].includes(flipRaw) ? flipRaw : undefined) as ImageTransformSpec['flip']

  const blurRaw = parseFloatParam(params.get('blur'))
  const blurVal = blurRaw !== undefined && blurRaw > 0 ? clamp(blurRaw, 0.3, maxBlur) : undefined

  const sharpenRaw = parseFloatParam(params.get('sharpen'))
  const sharpenVal = sharpenRaw !== undefined && sharpenRaw > 0 ? clamp(sharpenRaw, 0.1, 10) : undefined

  const brightness = parseFloatParam(params.get('brightness'))
  const saturation = parseFloatParam(params.get('saturation'))
  const hue = parseFloatParam(params.get('hue'))
  const contrastVal = parseFloatParam(params.get('contrast'))
  const background = params.get('bg') ?? params.get('background') ?? undefined
  const maxBytes = parseIntParam(params.get('maxBytes') ?? params.get('maxbytes'))

  const phRaw = (params.get('placeholder') || '').toLowerCase()
  const placeholder = (['thumbhash', 'splathash', 'dominant'].includes(phRaw) ? phRaw : undefined) as ImageTransformSpec['placeholder']

  return {
    width,
    height,
    dpr: dpr !== 1 ? dpr : undefined,
    fit,
    position,
    focus,
    crop: cropSpec,
    format,
    resolvedFormat,
    quality,
    lossless,
    rotate: rot && rot !== 0 ? rot : undefined,
    flip: flipVal,
    blur: blurVal,
    sharpen: sharpenVal,
    grayscale: parseBoolParam(params.get('grayscale') ?? params.get('gray')) || undefined,
    sepia: parseBoolParam(params.get('sepia')) || undefined,
    invert: parseBoolParam(params.get('invert')) || undefined,
    brightness: brightness !== undefined ? clamp(brightness, 0.1, 3) : undefined,
    saturation: saturation !== undefined ? clamp(saturation, 0, 3) : undefined,
    hue: hue !== undefined ? clamp(hue, -360, 360) : undefined,
    contrast: contrastVal !== undefined ? clamp(contrastVal, -1, 1) : undefined,
    background,
    trim: parseBoolParam(params.get('trim')) || undefined,
    maxBytes: maxBytes !== undefined && maxBytes > 1024 ? maxBytes : undefined,
    placeholder,
    metaOnly: parseBoolParam(params.get('meta')) || undefined,
  }
}

/**
 * Deterministic SHA-256 derivative cache key. Equivalent query orderings
 * (`?w=800&q=80` vs `?q=80&w=800`) always produce the identical key.
 */
export function canonicalTransformKey(sourceEtag: string, spec: ImageTransformSpec): string {
  const canonical = JSON.stringify({
    e: sourceEtag,
    w: spec.width ?? null,
    h: spec.height ?? null,
    fit: spec.fit,
    pos: spec.position,
    focus: spec.focus ?? null,
    crop: spec.crop ?? null,
    fmt: spec.resolvedFormat,
    q: spec.quality,
    ll: spec.lossless ?? false,
    rot: spec.rotate ?? 0,
    flip: spec.flip ?? null,
    blur: spec.blur ?? 0,
    sharp: spec.sharpen ?? 0,
    gray: spec.grayscale ?? false,
    sepia: spec.sepia ?? false,
    inv: spec.invert ?? false,
    br: spec.brightness ?? null,
    sat: spec.saturation ?? null,
    hue: spec.hue ?? null,
    con: spec.contrast ?? null,
    bg: spec.background ?? null,
    trim: spec.trim ?? false,
    mb: spec.maxBytes ?? null,
  })
  return createHash('sha256').update(canonical).digest('hex')
}

/**
 * Compute normalized RGB and luminance histograms directly from RGBA ImageData.
 */
export function computeImageHistogram(image: ImageData, bins = 64): ImageHistogram {
  const count = Math.max(8, Math.min(256, Math.floor(bins)))
  const r = new Array<number>(count).fill(0)
  const g = new Array<number>(count).fill(0)
  const b = new Array<number>(count).fill(0)
  const luma = new Array<number>(count).fill(0)
  const data = image.data
  const scale = (count - 1) / 255

  // Stride-sample large images so histogram extraction stays sub-millisecond
  const totalPixels = image.width * image.height
  const pixelStep = Math.max(1, Math.floor(totalPixels / 100_000))

  for (let p = 0; p < totalPixels; p += pixelStep) {
    const idx = p * 4
    const rv = data[idx]!
    const gv = data[idx + 1]!
    const bv = data[idx + 2]!
    const lv = Math.round(0.2126 * rv + 0.7152 * gv + 0.0722 * bv)
    r[Math.round(rv * scale)]! += 1
    g[Math.round(gv * scale)]! += 1
    b[Math.round(bv * scale)]! += 1
    luma[Math.round(lv * scale)]! += 1
  }

  return { r, g, b, luma }
}

function applyFocalCrop(img: ImageData, targetW: number, targetH: number, focus: readonly [number, number]): ImageData {
  const targetRatio = targetW / targetH
  const srcRatio = img.width / img.height
  let cropW = img.width
  let cropH = img.height

  if (srcRatio > targetRatio) {
    cropW = Math.max(1, Math.round(img.height * targetRatio))
  }
  else if (srcRatio < targetRatio) {
    cropH = Math.max(1, Math.round(img.width / targetRatio))
  }

  const cx = Math.round(focus[0] * img.width)
  const cy = Math.round(focus[1] * img.height)
  const left = clamp(Math.round(cx - cropW / 2), 0, Math.max(0, img.width - cropW))
  const top = clamp(Math.round(cy - cropH / 2), 0, Math.max(0, img.height - cropH))

  return crop(img, { left, top, width: cropW, height: cropH })
}

/**
 * Pure-TypeScript on-the-fly image transformation pipeline (zero ffmpeg, zero native binary required).
 */
export async function transformImageBuffer(
  input: Uint8Array,
  spec: ImageTransformSpec,
  options: {
    etag?: string
    scan?: PreDecodeScanner
    includeHistogram?: boolean
    includePlaceholders?: boolean
    maxPixels?: number
  } = {},
): Promise<ImageTransformResult> {
  const etag = options.etag || createHash('sha256').update(input).digest('hex').slice(0, 16)
  const detected = detectFormat(input)
  const isSvg = detected === 'svg'

  const maxPixels = options.maxPixels ?? 33_177_600
  let img = await decode(input, {
    scan: options.scan,
    width: isSvg ? spec.width : undefined,
    height: isSvg ? spec.height : undefined,
    maxPixels,
  })

  if (img.width * img.height > maxPixels) {
    throw new Error(`Image pixel count (${img.width}x${img.height}) exceeds safety limit (${maxPixels})`)
  }

  const originalWidth = img.width
  const originalHeight = img.height

  if (spec.trim) {
    img = trim(img)
  }

  if (spec.crop) {
    const left = clamp(spec.crop.left, 0, Math.max(0, img.width - 1))
    const top = clamp(spec.crop.top, 0, Math.max(0, img.height - 1))
    const width = clamp(spec.crop.width, 1, img.width - left)
    const height = clamp(spec.crop.height, 1, img.height - top)
    img = crop(img, { left, top, width, height })
  }

  if (spec.width || spec.height) {
    if (spec.focus && spec.width && spec.height && spec.fit === 'cover') {
      img = applyFocalCrop(img, spec.width, spec.height, spec.focus)
      img = resize(img, { width: spec.width, height: spec.height, fit: 'fill' })
    }
    else {
      img = resize(img, {
        width: spec.width,
        height: spec.height,
        fit: spec.fit,
        position: spec.position,
      })
    }
  }

  if (spec.rotate) {
    img = rotate(img, spec.rotate)
  }

  if (spec.flip === 'h' || spec.flip === 'hv') {
    img = flop(img)
  }
  if (spec.flip === 'v' || spec.flip === 'hv') {
    img = flip(img)
  }

  if (spec.brightness !== undefined || spec.saturation !== undefined || spec.hue !== undefined) {
    img = modulate(img, {
      brightness: spec.brightness,
      saturation: spec.saturation,
      hue: spec.hue,
    })
  }

  if (spec.contrast !== undefined) {
    img = contrast(img, spec.contrast)
  }
  if (spec.grayscale) {
    img = grayscale(img)
  }
  if (spec.sepia) {
    img = sepia(img)
  }
  if (spec.invert) {
    img = invert(img)
  }
  if (spec.blur) {
    img = blur(img, spec.blur)
  }
  if (spec.sharpen) {
    img = sharpen(img, { sigma: spec.sharpen })
  }

  if (spec.background || spec.resolvedFormat === 'jpeg') {
    const rgba = spec.background ? parseHexColor(spec.background) : [255, 255, 255, 255]
    if (rgba) {
      const bg = createSolidColor(img.width, img.height, { r: rgba[0], g: rgba[1], b: rgba[2], a: rgba[3] })
      img = composite(bg, img, { left: 0, top: 0 })
    }
  }

  const dominantRgb = getDominantColor(img)
  const dominantColor = `#${[dominantRgb.r, dominantRgb.g, dominantRgb.b].map(v => v.toString(16).padStart(2, '0')).join('')}`

  const quality = spec.quality
  let encoded = await encode(img, spec.resolvedFormat, { quality, lossless: spec.lossless })

  // Adaptive quality binary search when subscriber sets ?maxBytes=
  if (spec.maxBytes && encoded.byteLength > spec.maxBytes && ['jpeg', 'webp', 'avif'].includes(spec.resolvedFormat)) {
    let lo = 15
    let hi = quality
    let best = encoded
    for (let step = 0; step < 4; step++) {
      const mid = Math.floor((lo + hi) / 2)
      const attempt = await encode(img, spec.resolvedFormat, { quality: mid })
      if (attempt.byteLength <= spec.maxBytes) {
        best = attempt
        lo = mid + 1
      }
      else {
        hi = mid - 1
      }
      if (lo > hi) break
    }
    encoded = best
  }

  let thumbhash: string | undefined
  let splathash: string | undefined
  if (options.includePlaceholders || spec.placeholder === 'thumbhash') {
    try {
      const thumbImg = (img.width > 64 || img.height > 64)
        ? resize(img, { width: 64, height: 64, fit: 'inside' })
        : img
      thumbhash = Buffer.from(rgbaToThumbHash(thumbImg.width, thumbImg.height, thumbImg.data)).toString('base64')
    }
    catch {
      // Optional placeholder
    }
  }
  if (options.includePlaceholders || spec.placeholder === 'splathash') {
    try {
      splathash = splatHashToBase64(imageToSplatHash(img))
    }
    catch {
      // Optional placeholder
    }
  }

  const savingsBytes = Math.max(0, input.byteLength - encoded.byteLength)
  const savingsPercent = input.byteLength > 0
    ? Math.round(((input.byteLength - encoded.byteLength) / input.byteLength) * 1000) / 10
    : 0

  return {
    bytes: encoded,
    contentType: MIME_BY_FORMAT[spec.resolvedFormat],
    format: spec.resolvedFormat,
    width: img.width,
    height: img.height,
    originalWidth,
    originalHeight,
    originalBytes: input.byteLength,
    savingsBytes,
    savingsPercent,
    cacheKey: canonicalTransformKey(etag, spec),
    dominantColor,
    thumbhash,
    splathash,
    histogram: options.includeHistogram ? computeImageHistogram(img) : undefined,
  }
}
