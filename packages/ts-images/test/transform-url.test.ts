import { describe, expect, it } from 'bun:test'
import { createImageData, encode, setPixel } from '../src'
import { canonicalTransformKey, parseImageTransformQuery, transformImageBuffer } from '../src/transform-url'

describe('ts-images URL transform engine (pure TS, zero ffmpeg)', () => {
  it('parses query params, negotiates Accept format, and produces deterministic cache keys', () => {
    const a = parseImageTransformQuery('w=800&q=78&f=auto&fit=cover&focus=0.5,0.25', 'image/avif,image/webp,*/*')
    const b = parseImageTransformQuery('focus=0.5,0.25&fit=cover&f=auto&q=78&w=800', 'image/avif,image/webp,*/*')
    expect(a.width).toBe(800)
    expect(a.resolvedFormat).toBe('avif')
    expect(a.focus).toEqual([0.5, 0.25])
    expect(canonicalTransformKey('etag-1', a)).toBe(canonicalTransformKey('etag-1', b))
  })

  it('clamps resize dimensions against DoS bounds and snaps allowedWidths', () => {
    const spec = parseImageTransformQuery('w=99999&h=99999&blur=500', '', {
      maxWidth: 2048,
      maxHeight: 2048,
      allowedWidths: [320, 640, 1280, 1920],
    })
    expect(spec.width).toBe(1920)
    expect(spec.height).toBe(2048)
    expect(spec.blur).toBe(100)
  })

  it('transforms an in-memory PNG buffer with focal crop, resize, grayscale, and histogram', async () => {
    const img = createImageData(120, 80)
    for (let y = 0; y < 80; y++) {
      for (let x = 0; x < 120; x++) {
        setPixel(img, x, y, x * 2, y * 3, 180, 255)
      }
    }
    const pngBytes = await encode(img, 'png')
    const spec = parseImageTransformQuery('w=40&h=40&fit=cover&focus=0.25,0.5&f=png&grayscale=1')
    const out = await transformImageBuffer(pngBytes, spec, {
      etag: 'fixture-1',
      includeHistogram: true,
      includePlaceholders: true,
    })

    expect(out.width).toBe(40)
    expect(out.height).toBe(40)
    expect(out.contentType).toBe('image/png')
    expect(out.bytes.byteLength).toBeGreaterThan(0)
    expect(out.dominantColor).toMatch(/^#[0-9a-f]{6}$/)
    expect(out.histogram?.r.length).toBe(64)
    expect(out.thumbhash).toBeTruthy()
  })
})
