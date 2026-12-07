import { Buffer } from 'node:buffer'
import { describe, expect, it } from 'bun:test'
import { createZavScanner, decode, detectFormat, encode, inspect } from '../src/codecs'
import { createImageData } from '../src/core/image-data'
import { sanitizeImage } from '../src/sanitize'

const EICAR = 'X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*'

function makeSampleImage() {
  const img = createImageData(4, 4)
  for (let i = 0; i < img.data.length; i += 4) {
    img.data[i] = 40
    img.data[i + 1] = 120
    img.data[i + 2] = 200
    img.data[i + 3] = 255
  }
  return img
}

function concat(...parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, p) => sum + p.length, 0)
  const out = new Uint8Array(total)
  let offset = 0
  for (const p of parts) {
    out.set(p, offset)
    offset += p.length
  }
  return out
}

function makeBox(type: string, payload: Uint8Array): Uint8Array {
  const size = 8 + payload.length
  const out = new Uint8Array(size)
  out[0] = (size >>> 24) & 0xFF
  out[1] = (size >>> 16) & 0xFF
  out[2] = (size >>> 8) & 0xFF
  out[3] = size & 0xFF
  for (let i = 0; i < 4; i++)
    out[4 + i] = type.charCodeAt(i)
  out.set(payload, 8)
  return out
}

function makeMinimalIsoBmff(brand: string): Uint8Array {
  const ftypPayload = new Uint8Array(12)
  for (let i = 0; i < 4; i++)
    ftypPayload[i] = brand.charCodeAt(i)
  for (let i = 0; i < 4; i++)
    ftypPayload[8 + i] = brand.charCodeAt(i)
  const ftyp = makeBox('ftyp', ftypPayload)
  const mdat = makeBox('mdat', new Uint8Array([1, 2, 3, 4]))
  return concat(ftyp, mdat)
}

function makeMinimalPe(): Uint8Array {
  const pe = new Uint8Array(96)
  pe[0] = 0x4D // M
  pe[1] = 0x5A // Z
  pe[60] = 64 // e_lfanew = 64
  pe[64] = 0x50 // P
  pe[65] = 0x45 // E
  pe[66] = 0x00
  pe[67] = 0x00
  return pe
}

describe('inspect: trailing data and polyglot detection (Guardian P8.19)', () => {
  it('classifies clean images of every supported format with zero trailing bytes', async () => {
    const img = makeSampleImage()
    const fixtures: Array<[string, Uint8Array]> = [
      ['jpeg', await encode(img, 'jpeg')],
      ['png', await encode(img, 'png')],
      ['gif', await encode(img, 'gif')],
      ['bmp', await encode(img, 'bmp')],
      ['webp', await encode(img, 'webp')],
      ['avif', makeMinimalIsoBmff('avif')],
      ['heif', makeMinimalIsoBmff('heic')],
    ]

    for (const [expectedFormat, bytes] of fixtures) {
      const info = inspect(bytes)
      expect(info.format, expectedFormat).toBe(expectedFormat)
      expect(info.logicalEnd, expectedFormat).toBe(bytes.length)
      expect(info.trailingLength, expectedFormat).toBe(0)
      expect(info.hasTrailingData, expectedFormat).toBe(false)
      expect(info.embeddedTypes, expectedFormat).toEqual([])
      expect(info.polyglot, expectedFormat).toBe(false)
      expect(detectFormat(bytes, { strict: true }), expectedFormat).toBe(expectedFormat)
    }
  })

  it('detects a JPEG with an appended ZIP archive', async () => {
    const jpeg = await encode(makeSampleImage(), 'jpeg')
    const zipBytes = new Uint8Array([
      0x50, 0x4B, 0x03, 0x04, 0x14, 0x00, 0x00, 0x00,
      0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    ])
    const polyglot = concat(jpeg, zipBytes)

    const info = inspect(polyglot)
    expect(info.format).toBe('jpeg')
    expect(info.logicalEnd).toBe(jpeg.length)
    expect(info.trailingLength).toBe(zipBytes.length)
    expect(info.hasTrailingData).toBe(true)
    expect(info.embeddedTypes).toContain('zip')
    expect(info.polyglot).toBe(true)

    // Default detectFormat and decode are report-only; strict refuses trailing data
    expect(detectFormat(polyglot)).toBe('jpeg')
    expect(detectFormat(polyglot, { strict: true })).toBeNull()
    const decoded = await decode(polyglot)
    expect(decoded.width).toBe(4)
    await expect(decode(polyglot, { strict: true })).rejects.toThrow('trailing bytes')
    await expect(sanitizeImage(polyglot, { strict: true })).rejects.toThrow('trailing bytes')
  })

  it('detects a PNG with appended HTML and script payload', async () => {
    const png = await encode(makeSampleImage(), 'png')
    const html = new TextEncoder().encode('<html><body><script>alert(1)</script></body></html>')
    const polyglot = concat(png, html)

    const info = inspect(polyglot)
    expect(info.format).toBe('png')
    expect(info.logicalEnd).toBe(png.length)
    expect(info.trailingLength).toBe(html.length)
    expect(info.hasTrailingData).toBe(true)
    expect(info.embeddedTypes).toContain('html')
    expect(info.embeddedTypes).toContain('script')
    expect(info.polyglot).toBe(true)

    // Default detectFormat is report-only; strict refuses trailing data before the PNG codec runs
    expect(detectFormat(polyglot)).toBe('png')
    expect(detectFormat(polyglot, { strict: true })).toBeNull()
    await expect(decode(polyglot, { strict: true })).rejects.toThrow('trailing bytes')
    await expect(sanitizeImage(polyglot, { strict: true })).rejects.toThrow('trailing bytes')
  })

  it('detects ELF and PE payloads appended to GIF, WebP, BMP, AVIF, and HEIF', async () => {
    const img = makeSampleImage()
    const elf = new Uint8Array([0x7F, 0x45, 0x4C, 0x46, 0x02, 0x01, 0x01, 0x00])
    const pe = makeMinimalPe()

    const cases: Array<[string, Uint8Array, Uint8Array, 'elf' | 'pe']> = [
      ['gif', await encode(img, 'gif'), elf, 'elf'],
      ['webp', await encode(img, 'webp'), pe, 'pe'],
      ['bmp', await encode(img, 'bmp'), elf, 'elf'],
      ['avif', makeMinimalIsoBmff('avif'), pe, 'pe'],
      ['heif', makeMinimalIsoBmff('heic'), elf, 'elf'],
    ]

    for (const [fmt, clean, tail, expectedType] of cases) {
      const combined = concat(clean, tail)
      const info = inspect(combined)
      expect(info.format, fmt).toBe(fmt)
      expect(info.logicalEnd, fmt).toBe(clean.length)
      expect(info.trailingLength, fmt).toBe(tail.length)
      expect(info.embeddedTypes, fmt).toContain(expectedType)
      expect(info.polyglot, fmt).toBe(true)
    }
  })

  it('reports EICAR appended to a PNG via the pre-decode scan hook before decoding', async () => {
    const png = await encode(makeSampleImage(), 'png')
    const eicarPng = concat(png, new TextEncoder().encode(EICAR))

    const seenInspections: Array<{ format: string | null, trailingLength: number }> = []
    const zavLike = {
      scanBuffer(bytes: Uint8Array) {
        const text = Buffer.from(bytes).toString('utf8')
        if (text.includes(EICAR))
          return { verdict: 'infected', signature: 'Eicar-Test-Signature' }
        return { verdict: 'clean', signature: null }
      },
    }
    const zavHook = createZavScanner(zavLike)
    const wrappedScan: typeof zavHook = (buf, info) => {
      seenInspections.push({ format: info.format, trailingLength: info.trailingLength })
      return zavHook(buf, info)
    }

    await expect(decode(eicarPng, { scan: wrappedScan })).rejects.toThrow('Eicar-Test-Signature')
    expect(seenInspections).toEqual([{ format: 'png', trailingLength: EICAR.length }])

    // Clean PNG passes the pre-decode hook and decodes normally
    const decoded = await decode(png, { scan: wrappedScan })
    expect(decoded.width).toBe(4)
    expect(decoded.height).toBe(4)

    // sanitizeImage also enforces the pre-decode scan hook
    await expect(sanitizeImage(eicarPng, { scan: zavHook })).rejects.toThrow('Eicar-Test-Signature')
  })
})
