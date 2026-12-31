import type { PreDecodeScanner } from './codecs'
import { decode, encode } from './codecs'
import { resize } from './core/resize'

export type SniffedImageFormat = 'jpeg' | 'png' | 'webp' | 'gif' | 'avif' | 'heic'
export type SanitizeOutputFormat = 'jpeg' | 'png' | 'webp'

export interface SanitizeImageOptions {
  /** Maximum allowed input size in bytes. */
  maxBytes?: number
  /** Maximum width or height in pixels. Larger images are scaled down with aspect ratio preserved and no upscaling. */
  maxEdge?: number
  /** Maximum decoded pixel count (width * height) enforced prior to codec allocation. Defaults to 33,177,600. */
  maxPixels?: number
  /** Output format after re-encoding. Defaults to `'jpeg'`. */
  format?: SanitizeOutputFormat
  /** Output encoder quality (1-100). Defaults to `82`. */
  quality?: number
  /** Restrict accepted input formats. Defaults to all formats recognized by `sniffImageFormat`. */
  allowedFormats?: ReadonlyArray<SniffedImageFormat>
  /** Refuse images with trailing data past their logical container end. Default: false. */
  strict?: boolean
  /** Optional pre-decode malware scan hook invoked before decoding. */
  scan?: PreDecodeScanner
}

export interface SanitizedImage {
  bytes: Uint8Array
  width: number
  height: number
  format: SanitizeOutputFormat
  mimeType: string
}

const AVIF_BRANDS = new Set(['avif', 'avis'])
const HEIC_BRANDS = new Set(['heic', 'heix', 'heim', 'heis', 'hevc', 'hevx'])
const GENERIC_HEIF_BRANDS = new Set(['mif1', 'miaf'])

const OUTPUT_MIME_TYPES: Record<SanitizeOutputFormat, string> = {
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
}

function readFourCC(bytes: Uint8Array, offset: number): string {
  return String.fromCharCode(
    bytes[offset],
    bytes[offset + 1],
    bytes[offset + 2],
    bytes[offset + 3],
  )
}

function sniffIsoBmffFormat(bytes: Uint8Array): 'avif' | 'heic' | null {
  if (bytes.length < 12)
    return null

  const major = readFourCC(bytes, 8)
  if (AVIF_BRANDS.has(major))
    return 'avif'
  if (HEIC_BRANDS.has(major))
    return 'heic'

  const rawBoxSize = ((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0
  const boxEnd = rawBoxSize >= 16 ? Math.min(bytes.length, rawBoxSize) : bytes.length

  let foundHeic = false
  for (let offset = 16; offset + 4 <= boxEnd; offset += 4) {
    const brand = readFourCC(bytes, offset)
    if (AVIF_BRANDS.has(brand))
      return 'avif'
    if (HEIC_BRANDS.has(brand))
      foundHeic = true
  }

  if (foundHeic || GENERIC_HEIF_BRANDS.has(major))
    return 'heic'

  return null
}

/**
 * Sniff an uploaded image's format from its magic bytes without trusting file
 * extensions or MIME headers.
 */
export function sniffImageFormat(bytes: Uint8Array): SniffedImageFormat | null {
  if (!(bytes instanceof Uint8Array) || bytes.length < 3)
    return null

  // JPEG: FF D8 FF
  if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF)
    return 'jpeg'

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes.length >= 8
    && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47
    && bytes[4] === 0x0D && bytes[5] === 0x0A && bytes[6] === 0x1A && bytes[7] === 0x0A
  ) {
    return 'png'
  }

  // GIF: GIF87a or GIF89a
  if (
    bytes.length >= 6
    && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46
    && bytes[3] === 0x38 && (bytes[4] === 0x37 || bytes[4] === 0x39) && bytes[5] === 0x61
  ) {
    return 'gif'
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 12
    && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
    && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) {
    return 'webp'
  }

  // ISO BMFF (AVIF / HEIC): ....ftyp
  if (
    bytes.length >= 12
    && bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70
  ) {
    return sniffIsoBmffFormat(bytes)
  }

  return null
}

/**
 * Validate, orient, downscale, and re-encode an uploaded image buffer.
 *
 * Re-encoding from decoded RGBA pixels strips EXIF/XMP/IPTC metadata and
 * neutralizes polyglot payloads, while `applyOrientation: true` bakes EXIF
 * rotation into the pixel grid before discarding the metadata.
 */
export async function sanitizeImage(
  input: Uint8Array,
  options: SanitizeImageOptions = {},
): Promise<SanitizedImage> {
  if (!(input instanceof Uint8Array) || input.byteLength === 0)
    throw new Error('ts-images: image input is empty')

  const {
    maxBytes,
    maxEdge,
    maxPixels,
    format = 'jpeg',
    quality = 82,
    allowedFormats,
    strict,
    scan,
  } = options

  if (maxBytes !== undefined) {
    if (!Number.isFinite(maxBytes) || maxBytes <= 0)
      throw new RangeError('ts-images: maxBytes must be a positive number')
    if (input.byteLength > maxBytes)
      throw new Error(`ts-images: image exceeds maxBytes limit of ${maxBytes} bytes (got ${input.byteLength})`)
  }

  if (maxEdge !== undefined && (!Number.isFinite(maxEdge) || maxEdge <= 0))
    throw new RangeError('ts-images: maxEdge must be a positive number')

  if (!Number.isFinite(quality) || quality < 1 || quality > 100)
    throw new RangeError('ts-images: quality must be a number between 1 and 100')

  const mimeType = OUTPUT_MIME_TYPES[format]
  if (!mimeType)
    throw new Error(`ts-images: unsupported sanitize output format "${String(format)}"`)

  const detected = sniffImageFormat(input)
  if (!detected)
    throw new Error('ts-images: unsupported or unrecognized image format')

  if (allowedFormats && !allowedFormats.includes(detected))
    throw new Error(`ts-images: image format "${detected}" is not allowed`)

  let image = await decode(input, { applyOrientation: true, strict, scan, maxPixels })

  if (maxEdge !== undefined && (image.width > maxEdge || image.height > maxEdge)) {
    const scale = Math.min(maxEdge / image.width, maxEdge / image.height)
    const targetWidth = Math.max(1, Math.round(image.width * scale))
    const targetHeight = Math.max(1, Math.round(image.height * scale))
    image = resize(image, { width: targetWidth, height: targetHeight, fit: 'inside' })
  }

  const bytes = await encode(image, format, { quality })

  return {
    bytes,
    width: image.width,
    height: image.height,
    format,
    mimeType,
  }
}
