import { describe, expect, test } from 'bun:test'
import { activityShareBasemap, activityShareCardSvg } from '../src/activity-card'
import { decode, inspect } from '../src/codecs'
import { sanitizeImage } from '../src/sanitize'
import { transformImageBuffer } from '../src/transform-url'

function makeFakePngHeader(width: number, height: number): Uint8Array {
  const buf = new Uint8Array(33)
  buf.set([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A], 0)
  const view = new DataView(buf.buffer)
  view.setUint32(8, 13, false)
  buf.set([0x49, 0x48, 0x44, 0x52], 12) // IHDR
  view.setUint32(16, width, false)
  view.setUint32(20, height, false)
  return buf
}

describe('ts-images Wave-3 hardening', () => {
  test('rejects oversized PNG header before codec decode', async () => {
    const bomb = makeFakePngHeader(20000, 20000)
    await expect(decode(bomb, { maxPixels: 1_000_000 })).rejects.toThrow(/exceeds safety limit/)
    await expect(sanitizeImage(bomb, { maxPixels: 1_000_000 })).rejects.toThrow(/exceeds safety limit/)
    await expect(transformImageBuffer(bomb, { width: 100 }, { maxPixels: 1_000_000 })).rejects.toThrow(/exceeds safety limit/)
  })

  test('rejects huge intrinsic SVG dimensions before rasterization', async () => {
    const svgBomb = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg" width="50000" height="50000"></svg>')
    await expect(decode(svgBomb, { maxPixels: 1_000_000 })).rejects.toThrow(/exceeds safety limit/)
  })

  test('findSvgEnd handles multi-byte UTF-8 cleanly and catches trailing polyglot </svg>', () => {
    const validUtf8 = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"><text>© Café — 🏃‍♂️</text></svg>\n')
    const infoValid = inspect(validUtf8)
    expect(infoValid.format).toBe('svg')
    expect(infoValid.hasTrailingData).toBe(false)
    expect(infoValid.trailingLength).toBe(0)

    const polyglot = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg><script>alert(1)</script></svg>')
    const infoPolyglot = inspect(polyglot)
    expect(infoPolyglot.format).toBe('svg')
    expect(infoPolyglot.hasTrailingData).toBe(true)
    expect(infoPolyglot.trailingLength).toBeGreaterThan(0)
  })

  test('activityShareBasemap rejects image/svg+xml tiles and accepts raster tiles', async () => {
    const route = [{ lat: 37.77, lng: -122.42 }, { lat: 37.78, lng: -122.41 }]
    const rejected = await activityShareBasemap(route, {
      tileUrl: 'https://tiles.example/{z}/{x}/{y}.png',
      fetch: async () => new Response('<svg/>', { headers: { 'content-type': 'image/svg+xml' } }),
    })
    expect(rejected).toBeNull()

    const accepted = await activityShareBasemap(route, {
      tileUrl: 'https://tiles.example/{z}/{x}/{y}.png',
      fetch: async () => new Response(new Uint8Array([0x89, 0x50, 0x4E, 0x47]), { headers: { 'content-type': 'image/png' } }),
    })
    expect(accepted?.tiles?.length).toBeGreaterThan(0)
  })

  test('activityShareCardSvg handles negative projected coordinates without undefined', () => {
    const svg = activityShareCardSvg({
      activityType: 'Run',
      distance: '5.0 km',
      duration: '25:00',
      route: [{ lat: 37.77, lng: -122.42 }, { lat: 37.78, lng: -122.41 }],
      title: 'Morning Run',
      basemap: {
        preset: 'square',
        projection: { left: 10, top: 10, scale: 1000 },
        tiles: [{ href: 'data:image/png;base64,AA==', size: 256, x: 0, y: 0 }],
      },
    })
    expect(svg).not.toContain('cx="undefined"')
    expect(svg).not.toContain('cy="undefined"')
  })
})
