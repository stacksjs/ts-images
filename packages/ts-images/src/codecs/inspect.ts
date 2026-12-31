/**
 * Image container boundary inspection, trailing-data / polyglot detection, and
 * pre-decode malware scanning hooks (Guardian P8.19).
 */

export type EmbeddedPayloadType = 'zip' | 'html' | 'script' | 'pe' | 'elf'

export interface ImageInspection {
  /** Detected image format from leading magic bytes, or null if unknown. */
  format: string | null
  /** Total input length in bytes. */
  byteLength: number
  /**
   * Logical end offset of the image container (e.g. JPEG EOI, PNG IEND, GIF
   * trailer, WebP RIFF size, ISOBMFF top-level boxes, BMP header size), or
   * null when the format is unknown or truncated before its trailer.
   */
  logicalEnd: number | null
  /** Number of bytes present past `logicalEnd` (0 when none or unknown). */
  trailingLength: number
  /** True when `trailingLength > 0`. */
  hasTrailingData: boolean
  /** Embedded container/executable signatures detected in trailing data. */
  embeddedTypes: EmbeddedPayloadType[]
  /** True when trailing data contains recognized embedded payload signatures. */
  polyglot: boolean
}

export type PreDecodeScanVerdict =
  | boolean
  | { clean: true }
  | { clean: false, signature?: string, reason?: string }

export type PreDecodeScanner = (
  buffer: Uint8Array,
  inspection: ImageInspection,
) => PreDecodeScanVerdict | Promise<PreDecodeScanVerdict>

/** Minimal structural type matching `@zig-utils/anti-virus`'s `ZavEngine`. */
export interface ZavEngineLike {
  scanBuffer: (bytes: Uint8Array) => { verdict: string, signature?: string | null }
}

/**
 * Ready-made pre-decode scanner adapter over `@zig-utils/anti-virus`
 * (`ZavEngine`). Structurally typed so `ts-images` carries no hard dependency
 * on it.
 */
export function createZavScanner(engine: ZavEngineLike): PreDecodeScanner {
  return (buffer: Uint8Array): PreDecodeScanVerdict => {
    const res = engine.scanBuffer(buffer)
    if (res.verdict === 'clean')
      return { clean: true }

    const signature = res.signature ?? undefined
    return {
      clean: false,
      ...(signature ? { signature } : {}),
      reason: res.verdict === 'infected'
        ? `malware detected: ${signature ?? 'unknown'}`
        : `scan verdict: ${res.verdict}`,
    }
  }
}

const AVIF_BRANDS = new Set(['avif', 'avis'])
const HEIF_BRANDS = new Set(['heic', 'heix', 'heim', 'heis', 'hevc', 'hevx'])
const KNOWN_ISOBMFF_BOXES = new Set([
  'ftyp',
  'meta',
  'mdat',
  'free',
  'skip',
  'moov',
  'moof',
  'mfra',
  'pdin',
  'styp',
  'sidx',
  'ssix',
  'prft',
  'uuid',
  'wide',
  'jp2 ',
  'jP  ',
  'jxl ',
  'jxlc',
  'jxlp',
])

function readU16BE(b: Uint8Array, off: number): number {
  return (b[off] << 8) | b[off + 1]
}

function readU32BE(b: Uint8Array, off: number): number {
  return ((b[off] << 24) | (b[off + 1] << 16) | (b[off + 2] << 8) | b[off + 3]) >>> 0
}

function readU32LE(b: Uint8Array, off: number): number {
  return (b[off] | (b[off + 1] << 8) | (b[off + 2] << 16) | (b[off + 3] << 24)) >>> 0
}

function readFourCC(b: Uint8Array, off: number): string {
  return String.fromCharCode(b[off], b[off + 1], b[off + 2], b[off + 3])
}

function isobmffImageFormat(buffer: Uint8Array): string | null {
  if (buffer.length < 12)
    return null
  const major = readFourCC(buffer, 8)
  if (AVIF_BRANDS.has(major))
    return 'avif'
  if (HEIF_BRANDS.has(major))
    return 'heif'
  const boxSize = Math.min(buffer.length, readU32BE(buffer, 0))
  const compatible: string[] = []
  for (let offset = 16; offset + 4 <= boxSize; offset += 4)
    compatible.push(readFourCC(buffer, offset))
  if (compatible.some(b => AVIF_BRANDS.has(b)))
    return 'avif'
  if (compatible.some(b => HEIF_BRANDS.has(b)))
    return 'heif'
  return major === 'mif1' || major === 'miaf' ? 'avif' : null
}

/**
 * Sniff image format from leading magic bytes.
 */
export function detectMagicFormat(buffer: Uint8Array): string | null {
  if (buffer.length < 12)
    return null

  // JPEG: FF D8 FF
  if (buffer[0] === 0xFF && buffer[1] === 0xD8 && buffer[2] === 0xFF)
    return 'jpeg'

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47
    && buffer[4] === 0x0D && buffer[5] === 0x0A && buffer[6] === 0x1A && buffer[7] === 0x0A
  )
    return 'png'

  // GIF: "GIF"
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46)
    return 'gif'

  // BMP: "BM"
  if (buffer[0] === 0x42 && buffer[1] === 0x4D)
    return 'bmp'

  // WebP: RIFF....WEBP
  if (
    buffer[0] === 0x52 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x46
    && buffer[8] === 0x57 && buffer[9] === 0x45 && buffer[10] === 0x42 && buffer[11] === 0x50
  )
    return 'webp'

  // AVIF/HEIF: ftypXXXX at offset 4
  if (buffer[4] === 0x66 && buffer[5] === 0x74 && buffer[6] === 0x79 && buffer[7] === 0x70)
    return isobmffImageFormat(buffer)

  // TIFF: "II*\0" or "MM\0*"
  if (
    (buffer[0] === 0x49 && buffer[1] === 0x49 && buffer[2] === 0x2A && buffer[3] === 0x00)
    || (buffer[0] === 0x4D && buffer[1] === 0x4D && buffer[2] === 0x00 && buffer[3] === 0x2A)
  )
    return 'tiff'

  // SVG: XML text starting with `<svg`, `<?xml ... <svg`, or `<!-- ... <svg`
  if (isSvgBuffer(buffer))
    return 'svg'

  return null
}

function isSvgBuffer(buffer: Uint8Array): boolean {
  const sample = buffer.subarray(0, Math.min(buffer.length, 1024))
  // Reject binary buffers containing NUL bytes early.
  for (let i = 0; i < sample.length; i++) {
    if (sample[i] === 0x00)
      return false
  }
  const head = new TextDecoder().decode(sample).replace(/^\uFEFF/, '').trimStart().toLowerCase()
  return head.startsWith('<svg')
    || (head.startsWith('<?xml') && head.includes('<svg'))
    || (head.startsWith('<!--') && head.includes('<svg'))
}

function asciiLower(byte: number): number {
  return (byte >= 0x41 && byte <= 0x5A) ? byte + 0x20 : byte
}

function matchAscii(buffer: Uint8Array, pos: number, literal: string): boolean {
  if (pos + literal.length > buffer.length)
    return false
  for (let i = 0; i < literal.length; i++) {
    if (asciiLower(buffer[pos + i]) !== literal.charCodeAt(i))
      return false
  }
  return true
}

function isTagNameDelimiter(byte: number): boolean {
  return byte === 0x20 || byte === 0x09 || byte === 0x0A || byte === 0x0D || byte === 0x3E || byte === 0x2F
}

function findSvgEnd(buffer: Uint8Array): number | null {
  const len = buffer.length
  let pos = 0
  let depth = 0
  let seenRoot = false

  while (pos < len) {
    if (buffer[pos] !== 0x3C) { // '<'
      pos++
      continue
    }

    // XML comment <!-- ... -->
    if (matchAscii(buffer, pos, '<!--')) {
      pos += 4
      while (pos + 2 < len && !(buffer[pos] === 0x2D && buffer[pos + 1] === 0x2D && buffer[pos + 2] === 0x3E))
        pos++
      if (pos + 2 >= len)
        return null
      pos += 3
      continue
    }

    // CDATA <![CDATA[ ... ]]>
    if (matchAscii(buffer, pos, '<![cdata[')) {
      pos += 9
      while (pos + 2 < len && !(buffer[pos] === 0x5D && buffer[pos + 1] === 0x5D && buffer[pos + 2] === 0x3E))
        pos++
      if (pos + 2 >= len)
        return null
      pos += 3
      continue
    }

    // Processing instruction <? ... ?>
    if (pos + 1 < len && buffer[pos + 1] === 0x3F) {
      pos += 2
      while (pos + 1 < len && !(buffer[pos] === 0x3F && buffer[pos + 1] === 0x3E))
        pos++
      if (pos + 1 >= len)
        return null
      pos += 2
      continue
    }

    // Closing </svg>
    if (matchAscii(buffer, pos, '</svg') && pos + 5 < len && isTagNameDelimiter(buffer[pos + 5])) {
      pos += 5
      while (pos < len && buffer[pos] !== 0x3E)
        pos++
      if (pos >= len)
        return null
      pos++ // consume '>'
      if (depth > 0)
        depth--
      if (seenRoot && depth === 0) {
        let end = pos
        while (end < len && (buffer[end] === 0x20 || buffer[end] === 0x09 || buffer[end] === 0x0A || buffer[end] === 0x0D))
          end++
        return end
      }
      continue
    }

    // Opening <svg ...> (handles self-closing <svg .../>)
    if (matchAscii(buffer, pos, '<svg') && pos + 4 < len && isTagNameDelimiter(buffer[pos + 4])) {
      pos += 4
      let quote = 0
      let selfClosing = false
      while (pos < len) {
        const b = buffer[pos++]
        if (quote !== 0) {
          if (b === quote)
            quote = 0
        }
        else if (b === 0x22 || b === 0x27) {
          quote = b
        }
        else if (b === 0x3E) {
          // Check if immediately preceded by '/'
          let prev = pos - 2
          while (prev >= 0 && (buffer[prev] === 0x20 || buffer[prev] === 0x09 || buffer[prev] === 0x0A || buffer[prev] === 0x0D))
            prev--
          selfClosing = prev >= 0 && buffer[prev] === 0x2F
          break
        }
      }
      if (!seenRoot) {
        seenRoot = true
        if (selfClosing) {
          let end = pos
          while (end < len && (buffer[end] === 0x20 || buffer[end] === 0x09 || buffer[end] === 0x0A || buffer[end] === 0x0D))
            end++
          return end
        }
        depth = 1
      }
      else if (!selfClosing) {
        depth++
      }
      continue
    }

    pos++
  }

  return null
}

/** Find the logical end of a JPEG stream (offset immediately after top-level EOI `FF D9`). */
function findJpegEnd(buffer: Uint8Array): number | null {
  if (buffer.length < 4 || buffer[0] !== 0xFF || buffer[1] !== 0xD8)
    return null

  let pos = 2
  while (pos < buffer.length) {
    // Skip fill 0xFF bytes before marker
    while (pos < buffer.length && buffer[pos] !== 0xFF)
      pos++
    while (pos < buffer.length && buffer[pos] === 0xFF)
      pos++
    if (pos >= buffer.length)
      return null

    const marker = buffer[pos++]
    if (marker === 0xD9) {
      // EOI
      return pos
    }
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD8)) {
      // Standalone marker without length
      continue
    }

    if (pos + 2 > buffer.length)
      return null
    const segLen = readU16BE(buffer, pos)
    if (segLen < 2 || pos + segLen > buffer.length)
      return null
    pos += segLen

    if (marker === 0xDA) {
      // Start of Scan: entropy-coded data until next non-stuffed, non-RST marker.
      while (pos < buffer.length) {
        if (buffer[pos] !== 0xFF) {
          pos++
          continue
        }
        // Scan past any consecutive 0xFF fill bytes
        let next = pos + 1
        while (next < buffer.length && buffer[next] === 0xFF)
          next++
        if (next >= buffer.length)
          return null
        const b = buffer[next]
        if (b === 0x00 || (b >= 0xD0 && b <= 0xD7)) {
          // Stuffed 0xFF or RSTn marker inside scan data
          pos = next + 1
          continue
        }
        // Reached the next real marker (such as EOI 0xD9 or another SOS/DHT)
        pos = next - 1
        break
      }
    }
  }
  return null
}

/** Find the logical end of a PNG stream (immediately after the IEND chunk + CRC). */
function findPngEnd(buffer: Uint8Array): number | null {
  if (buffer.length < 20)
    return null

  let pos = 8
  while (pos + 12 <= buffer.length) {
    const chunkLen = readU32BE(buffer, pos)
    const type = readFourCC(buffer, pos + 4)
    const nextPos = pos + 12 + chunkLen
    if (nextPos > buffer.length)
      return null
    if (type === 'IEND')
      return nextPos
    pos = nextPos
  }
  return null
}

/** Find the logical end of a GIF87a/89a stream (immediately after the 0x3B trailer). */
function findGifEnd(buffer: Uint8Array): number | null {
  if (buffer.length < 14)
    return null

  const packed = buffer[10]
  let pos = 13
  if ((packed & 0x80) !== 0) {
    const gctSize = 3 * (1 << ((packed & 0x07) + 1))
    pos += gctSize
  }

  const skipSubBlocks = (): boolean => {
    while (pos < buffer.length) {
      const len = buffer[pos++]
      if (len === 0)
        return true
      if (pos + len > buffer.length)
        return false
      pos += len
    }
    return false
  }

  while (pos < buffer.length) {
    const intro = buffer[pos++]
    if (intro === 0x3B) {
      // GIF trailer
      return pos
    }
    if (intro === 0x21) {
      // Extension block: skip label byte, then sub-blocks
      if (pos >= buffer.length)
        return null
      pos++
      if (!skipSubBlocks())
        return null
      continue
    }
    if (intro === 0x2C) {
      // Image Descriptor: 9 bytes + optional LCT + LZW min code size + sub-blocks
      if (pos + 9 > buffer.length)
        return null
      const imgPacked = buffer[pos + 8]
      pos += 9
      if ((imgPacked & 0x80) !== 0) {
        const lctSize = 3 * (1 << ((imgPacked & 0x07) + 1))
        pos += lctSize
      }
      if (pos >= buffer.length)
        return null
      pos++ // LZW minimum code size
      if (!skipSubBlocks())
        return null
      continue
    }
    return null
  }
  return null
}

/** Find the logical end of a WebP RIFF container (`8 + riffPayloadSize`). */
function findWebpEnd(buffer: Uint8Array): number | null {
  if (buffer.length < 12)
    return null
  const riffSize = readU32LE(buffer, 4)
  const end = 8 + riffSize
  if (end < 12 || end > buffer.length)
    return null
  return end
}

/** Find the logical end of a BMP image from its `bfSize` header field. */
function findBmpEnd(buffer: Uint8Array): number | null {
  if (buffer.length < 14)
    return null
  const bfSize = readU32LE(buffer, 2)
  if (bfSize < 14 || bfSize > buffer.length)
    return null
  return bfSize
}

/** Find the logical end of an ISO BMFF container (AVIF / HEIF) by walking top-level boxes. */
function findIsoBmffEnd(buffer: Uint8Array): number | null {
  if (buffer.length < 12)
    return null

  let pos = 0
  let sawBox = false
  while (pos + 8 <= buffer.length) {
    const rawSize = readU32BE(buffer, pos)
    const boxType = readFourCC(buffer, pos + 4)

    // After the initial ftyp box, stop if the next bytes are not a valid top-level ISOBMFF box
    // (for example, appended ZIP/HTML/ELF trailing data).
    if (sawBox && !KNOWN_ISOBMFF_BOXES.has(boxType))
      break

    let boxSize: number
    if (rawSize === 0) {
      // Size 0 means box runs to EOF
      return buffer.length
    }
    else if (rawSize === 1) {
      if (pos + 16 > buffer.length)
        break
      const hi = readU32BE(buffer, pos + 8)
      const lo = readU32BE(buffer, pos + 12)
      boxSize = hi * 0x1_0000_0000 + lo
      if (boxSize < 16)
        break
    }
    else if (rawSize < 8) {
      break
    }
    else {
      boxSize = rawSize
    }

    if (pos + boxSize > buffer.length)
      break
    pos += boxSize
    sawBox = true
  }

  return sawBox ? pos : null
}

/**
 * Find the logical end offset of a supported image format, or null if the
 * buffer is unrecognized or truncated before its container end.
 */
export function findLogicalEnd(buffer: Uint8Array, format: string | null): number | null {
  switch (format) {
    case 'jpeg': return findJpegEnd(buffer)
    case 'png': return findPngEnd(buffer)
    case 'gif': return findGifEnd(buffer)
    case 'webp': return findWebpEnd(buffer)
    case 'bmp': return findBmpEnd(buffer)
    case 'avif':
    case 'heif': return findIsoBmffEnd(buffer)
    case 'svg': return findSvgEnd(buffer)
    default: return null
  }
}

function indexOfBytes(haystack: Uint8Array, needle: readonly number[]): number {
  const limit = haystack.length - needle.length
  outer: for (let i = 0; i <= limit; i++) {
    for (let j = 0; j < needle.length; j++) {
      if (haystack[i + j] !== needle[j])
        continue outer
    }
    return i
  }
  return -1
}

/**
 * Detect embedded container/executable/script signatures inside trailing data.
 */
export function detectEmbeddedPayloads(trailing: Uint8Array): EmbeddedPayloadType[] {
  if (trailing.length === 0)
    return []

  const found: EmbeddedPayloadType[] = []

  // ZIP: PK\x03\x04 (local header), PK\x05\x06 (EOCD), PK\x07\x08
  if (
    indexOfBytes(trailing, [0x50, 0x4B, 0x03, 0x04]) !== -1
    || indexOfBytes(trailing, [0x50, 0x4B, 0x05, 0x06]) !== -1
    || indexOfBytes(trailing, [0x50, 0x4B, 0x07, 0x08]) !== -1
  ) {
    found.push('zip')
  }

  // ELF: 0x7F 'E' 'L' 'F'
  if (indexOfBytes(trailing, [0x7F, 0x45, 0x4C, 0x46]) !== -1) {
    found.push('elf')
  }

  // PE: "MZ" with valid e_lfanew -> "PE\0\0", or standalone "PE\0\0" header
  let isPe = false
  for (let i = 0; i + 64 <= trailing.length; i++) {
    if (trailing[i] === 0x4D && trailing[i + 1] === 0x5A) {
      const peOff = readU32LE(trailing, i + 60)
      if (peOff >= 64 && i + peOff + 4 <= trailing.length) {
        if (
          trailing[i + peOff] === 0x50
          && trailing[i + peOff + 1] === 0x45
          && trailing[i + peOff + 2] === 0x00
          && trailing[i + peOff + 3] === 0x00
        ) {
          isPe = true
          break
        }
      }
    }
  }
  if (!isPe && indexOfBytes(trailing, [0x50, 0x45, 0x00, 0x00]) !== -1) {
    // Also detect minimal MZ + PE\0\0 markers
    const mz = indexOfBytes(trailing, [0x4D, 0x5A])
    if (mz !== -1)
      isPe = true
  }
  if (isPe)
    found.push('pe')

  // Text-based polyglot indicators (HTML and script)
  const sampleLen = Math.min(trailing.length, 64 * 1024)
  let lower = ''
  for (let i = 0; i < sampleLen; i++) {
    const c = trailing[i]
    lower += (c >= 0x41 && c <= 0x5A) ? String.fromCharCode(c + 32) : String.fromCharCode(c)
  }

  if (
    lower.includes('<!doctype html')
    || lower.includes('<html')
    || lower.includes('<head')
    || lower.includes('<body')
    || lower.includes('<iframe')
    || lower.includes('<svg')
  ) {
    found.push('html')
  }

  if (
    lower.includes('<script')
    || lower.includes('javascript:')
    || lower.includes('<?php')
    || lower.includes('#!/')
  ) {
    found.push('script')
  }

  return found
}

/**
 * Inspect an image buffer for its format, logical container end, trailing
 * bytes, and embedded polyglot payload signatures (zip, html, script, pe, elf).
 */
export function inspect(buffer: Uint8Array): ImageInspection {
  const format = detectMagicFormat(buffer)
  const logicalEnd = findLogicalEnd(buffer, format)
  const trailingLength = logicalEnd !== null && buffer.length > logicalEnd
    ? buffer.length - logicalEnd
    : 0
  const embeddedTypes = trailingLength > 0 && logicalEnd !== null
    ? detectEmbeddedPayloads(buffer.subarray(logicalEnd))
    : []

  return {
    format,
    byteLength: buffer.length,
    logicalEnd,
    trailingLength,
    hasTrailingData: trailingLength > 0,
    embeddedTypes,
    polyglot: embeddedTypes.length > 0,
  }
}

/**
 * Run a pre-decode scanner against an image buffer and throw if it rejects.
 */
export async function runPreDecodeScan(
  buffer: Uint8Array,
  inspection: ImageInspection,
  scanner: PreDecodeScanner,
): Promise<void> {
  const verdict = await scanner(buffer, inspection)
  const clean = typeof verdict === 'boolean' ? verdict : verdict.clean
  if (!clean) {
    const detail = typeof verdict === 'object' && verdict !== null && !verdict.clean
      ? (verdict.reason ?? (verdict.signature ? `malware detected: ${verdict.signature}` : 'rejected by scanner'))
      : 'rejected by scanner'
    throw new Error(`ts-images: pre-decode scan rejected ${inspection.format ?? 'image'}: ${detail}`)
  }
}
