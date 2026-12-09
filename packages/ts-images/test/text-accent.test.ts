import { describe, expect, it } from 'bun:test'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createImageData } from '../src/core/image-data'
import { loadFont } from '../src/font'
import { drawText, layoutText } from '../src/text'

/**
 * A headline's closing phrase in another colour.
 *
 * A site that sets its headline as "Build it. Protect it. *Pass it on.*", with
 * the last phrase in its accent colour, had share cards that drew the whole
 * line in one colour, because a card title was one string in one colour. The
 * phrase is now named and drawn in the accent, wherever the line wraps.
 */

const FONT = '/Users/chris/Code/Fonts/Satoshi/WEB/fonts/Satoshi-Bold.ttf'
const hasFont = existsSync(FONT)
const font = hasFont ? loadFont(new Uint8Array(await readFile(FONT))) : (null as never)

const INK = { r: 0, g: 0, b: 0 }
const ACCENT = { r: 255, g: 0, b: 0 }

/** Count inked pixels in a column range, split by which colour they lean to. */
function inked(image: ReturnType<typeof createImageData>, from: number, to: number, rows: [number, number] = [0, image.height]) {
  let ink = 0
  let accent = 0
  for (let y = rows[0]; y < rows[1]; y++) {
    for (let x = from; x < to; x++) {
      const i = (y * image.width + x) * 4
      const [r, g, b] = [image.data[i]!, image.data[i + 1]!, image.data[i + 2]!]
      if (r > 200 && g < 80 && b < 80)
        accent++
      else if (r < 80 && g < 80 && b < 80)
        ink++
    }
  }
  return { ink, accent }
}

describe.skipIf(!hasFont)('drawText accent', () => {
  it('draws the closing phrase in the accent and the rest in the ink', () => {
    const text = 'Build it. Pass it on.'
    const image = createImageData(700, 100, { fill: { r: 255, g: 255, b: 255, a: 1 } })
    drawText(image, { text, font, size: 48, x: 10, y: 70, color: INK, accent: { text: 'Pass it on.', color: ACCENT } })

    const lead = layoutText({ text: 'Build it. ', font, size: 48 }).width
    const before = inked(image, 10, Math.floor(10 + lead) - 2)
    const after = inked(image, Math.ceil(10 + lead) + 2, 700)

    expect(before.ink).toBeGreaterThan(100)
    expect(before.accent).toBe(0)
    expect(after.accent).toBeGreaterThan(100)
    expect(after.ink).toBe(0)
  })

  it('follows the phrase onto the next line when the text wraps', () => {
    const text = 'Build it. Protect it. Pass it on.'
    const image = createImageData(420, 200, { fill: { r: 255, g: 255, b: 255, a: 1 } })
    const drawn = drawText(image, { text, font, size: 48, x: 10, y: 60, maxWidth: 400, color: INK, accent: { text: 'Pass it on.', color: ACCENT } })

    expect(drawn.lines.length).toBeGreaterThan(1)
    const lastLine = drawn.lines.at(-1)!
    expect(lastLine.endsWith('Pass it on.')).toBe(true)

    // The first line holds none of the phrase.
    const first = inked(image, 0, 420, [10, 70])
    expect(first.ink).toBeGreaterThan(100)
    expect(first.accent).toBe(0)
  })

  it('leaves the text in one colour when the phrase does not end it', () => {
    const image = createImageData(700, 100, { fill: { r: 255, g: 255, b: 255, a: 1 } })
    drawText(image, { text: 'Build it. Pass it on.', font, size: 48, x: 10, y: 70, color: INK, accent: { text: 'Build it.', color: ACCENT } })

    const all = inked(image, 0, 700)
    expect(all.ink).toBeGreaterThan(100)
    expect(all.accent).toBe(0)
  })
})
