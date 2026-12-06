import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { decode, encode } from '../src/codecs'
import { jpegExifOrientation } from '../src/core/exif'
import { createImageData } from '../src/core/image-data'
import { sanitizeImage, sniffImageFormat } from '../src/sanitize'

const fixture = (name: string): Uint8Array => new Uint8Array(readFileSync(join(import.meta.dir, 'fixtures', name)))

function ftyp(major: string, compatible: string[] = []): Uint8Array {
  const size = 16 + compatible.length * 4
  const bytes = new Uint8Array(size + 8)
  new DataView(bytes.buffer).setUint32(0, size)
  bytes.set(new TextEncoder().encode(`ftyp${major}\0\0\0\0${compatible.join('')}`), 4)
  return bytes
}

function withExifOrientation(jpeg: Uint8Array, orientation: number): Uint8Array {
  const tiff = [
    0x4D, 0x4D, // "MM" big-endian
    0x00, 0x2A, // 42
    0x00, 0x00, 0x00, 0x08, // IFD0 offset
    0x00, 0x01, // 1 entry
    0x01, 0x12, // tag 0x0112 orientation
    0x00, 0x03, // type SHORT
    0x00, 0x00, 0x00, 0x01, // count 1
    0x00, orientation, 0x00, 0x00, // value
    0x00, 0x00, 0x00, 0x00, // next IFD offset
  ]
  const payload = [0x45, 0x78, 0x69, 0x66, 0x00, 0x00, ...tiff]
  const segLen = payload.length + 2
  const app1 = [0xFF, 0xE1, (segLen >> 8) & 0xFF, segLen & 0xFF, ...payload]

  const out = new Uint8Array(jpeg.length + app1.length)
  out.set(jpeg.subarray(0, 2), 0)
  out.set(app1, 2)
  out.set(jpeg.subarray(2), 2 + app1.length)
  return out
}

function solidImage(width: number, height: number, r = 200, g = 80, b = 40): ReturnType<typeof createImageData> {
  const img = createImageData(width, height)
  for (let i = 0; i < img.data.length; i += 4) {
    img.data[i] = r
    img.data[i + 1] = g
    img.data[i + 2] = b
    img.data[i + 3] = 255
  }
  return img
}

describe('sniffImageFormat', () => {
  it('identifies JPEG, PNG, WebP, and GIF87a/GIF89a signatures', () => {
    expect(sniffImageFormat(new Uint8Array([0xFF, 0xD8, 0xFF, 0xE0]))).toBe('jpeg')
    expect(sniffImageFormat(new Uint8Array([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]))).toBe('png')
    expect(sniffImageFormat(new TextEncoder().encode('RIFF\x00\x00\x00\x00WEBP'))).toBe('webp')
    expect(sniffImageFormat(new TextEncoder().encode('GIF87a\x01\x00'))).toBe('gif')
    expect(sniffImageFormat(new TextEncoder().encode('GIF89a\x01\x00'))).toBe('gif')
  })

  it('identifies HEIC and AVIF ISO BMFF ftyp brands', () => {
    expect(sniffImageFormat(ftyp('heic', ['mif1', 'heic']))).toBe('heic')
    expect(sniffImageFormat(ftyp('heix'))).toBe('heic')
    expect(sniffImageFormat(ftyp('hevc'))).toBe('heic')
    expect(sniffImageFormat(ftyp('mif1'))).toBe('heic')
    expect(sniffImageFormat(ftyp('mif1', ['mif1', 'heic']))).toBe('heic')
    expect(sniffImageFormat(ftyp('avif', ['mif1', 'miaf']))).toBe('avif')
    expect(sniffImageFormat(ftyp('avis', ['mif1']))).toBe('avif')
    expect(sniffImageFormat(ftyp('mif1', ['mif1', 'avif']))).toBe('avif')
  })

  it('returns null for unrecognized, truncated, or non-image inputs', () => {
    expect(sniffImageFormat(new Uint8Array(0))).toBeNull()
    expect(sniffImageFormat(new Uint8Array([0xFF, 0xD8]))).toBeNull()
    expect(sniffImageFormat(new TextEncoder().encode('GIF99a'))).toBeNull()
    expect(sniffImageFormat(new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"/>'))).toBeNull()
    expect(sniffImageFormat(ftyp('isom', ['mp41']))).toBeNull()
    expect(sniffImageFormat(new TextEncoder().encode('RIFF\x00\x00\x00\x00WAVE'))).toBeNull()
  })
})

describe('sanitizeImage', () => {
  it('validates input size, magic bytes, and allowedFormats', async () => {
    const png = await encode(solidImage(8, 6), 'png')

    await expect(sanitizeImage(new Uint8Array(0))).rejects.toThrow(/empty/i)
    await expect(sanitizeImage(new TextEncoder().encode('not an image'))).rejects.toThrow(/unrecognized/i)
    await expect(sanitizeImage(png, { maxBytes: png.byteLength - 1 })).rejects.toThrow(/maxBytes/i)
    await expect(sanitizeImage(png, { allowedFormats: ['jpeg', 'webp'] })).rejects.toThrow(/not allowed/i)
    await expect(sanitizeImage(png, { maxEdge: 0 })).rejects.toThrow(RangeError)
  })

  it('applies EXIF orientation and strips EXIF metadata on re-encode', async () => {
    const rawJpeg = await encode(solidImage(12, 6), 'jpeg', { quality: 95 })
    const rotatedJpeg = withExifOrientation(rawJpeg, 6)
    expect(jpegExifOrientation(rotatedJpeg)).toBe(6)

    const result = await sanitizeImage(rotatedJpeg)

    expect(result.format).toBe('jpeg')
    expect(result.mimeType).toBe('image/jpeg')
    expect(sniffImageFormat(result.bytes)).toBe('jpeg')
    // Orientation 6 swaps 12x6 into upright 6x12.
    expect([result.width, result.height]).toEqual([6, 12])
    // EXIF APP1 metadata is stripped from the re-encoded JPEG.
    expect(jpegExifOrientation(result.bytes)).toBe(1)
    expect(new TextDecoder('latin1').decode(result.bytes)).not.toContain('Exif\0\0')

    const decoded = await decode(result.bytes, { applyOrientation: false })
    expect([decoded.width, decoded.height]).toEqual([6, 12])
  })

  it('downscales to maxEdge preserving aspect ratio without upscaling', async () => {
    const widePng = await encode(solidImage(40, 20), 'png')
    const downscaled = await sanitizeImage(widePng, { maxEdge: 10, format: 'png' })
    expect(downscaled.format).toBe('png')
    expect(downscaled.mimeType).toBe('image/png')
    expect(sniffImageFormat(downscaled.bytes)).toBe('png')
    expect([downscaled.width, downscaled.height]).toEqual([10, 5])

    const smallPng = await encode(solidImage(8, 6), 'png')
    const unchanged = await sanitizeImage(smallPng, { maxEdge: 100, format: 'png' })
    expect([unchanged.width, unchanged.height]).toEqual([8, 6])
  })

  it('supports webp output format and HEIC input', async () => {
    const png = await encode(solidImage(16, 12), 'png')
    const webp = await sanitizeImage(png, { format: 'webp', quality: 80 })
    expect(webp.format).toBe('webp')
    expect(webp.mimeType).toBe('image/webp')
    expect(sniffImageFormat(webp.bytes)).toBe('webp')
    expect([webp.width, webp.height]).toEqual([16, 12])

    const heic = fixture('iphone-small.heic')
    expect(sniffImageFormat(heic)).toBe('heic')
    const sanitizedHeic = await sanitizeImage(heic, { maxEdge: 64, format: 'jpeg', allowedFormats: ['heic'] })
    expect(sanitizedHeic.format).toBe('jpeg')
    expect(sanitizedHeic.mimeType).toBe('image/jpeg')
    expect(sniffImageFormat(sanitizedHeic.bytes)).toBe('jpeg')
    expect(Math.max(sanitizedHeic.width, sanitizedHeic.height)).toBeLessThanOrEqual(64)
  }, 30_000)
})
