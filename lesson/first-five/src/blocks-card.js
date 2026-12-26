import { canvas, asBlob, download } from './ui.js'
import { grid, words, sides, total, encode, same, satisfied } from './solid.js'
import { model } from './isometric.js'

// A pair of real attempts can travel as an image. The accompanying puzzle
// code reproduces the constraints only. No student identifiers or URL needed.
export async function challengeCard(stacks, t) {
  const couple = stacks.slice(0, 2).sort((a, b) => total(b) - total(a))
  if (!couple.length || !couple.every((h) => satisfied(h, t))) return
  if (couple.length === 2 && same(...couple)) couple.pop()
  const pair = couple.length > 1
  const c = canvas(1440, 1800),
    g = c.getContext('2d')
  const navy = '#102e42',
    jade = '#00685b',
    paper = '#fffef8'
  const type = (s, x, y, size, weight = 650, fill = navy, align = 'center', max = 1280) => {
    g.fillStyle = fill
    g.textAlign = align
    g.textBaseline = 'middle'
    g.font = weight + ' ' + size + 'px system-ui,"PingFang HK","Microsoft JhengHei",sans-serif'
    g.fillText(s, x, y, max)
  }
  const tile = (x, y, w, h, r, fill) => {
    g.beginPath()
    g.roundRect(x, y, w, h, r)
    g.fillStyle = fill
    g.fill()
  }
  const bg = g.createLinearGradient(0, 170, 1190, 1410)
  bg.addColorStop(0, '#f6fbef')
  bg.addColorStop(0.49, '#c7f0e5')
  bg.addColorStop(1, '#99e2d2')
  g.fillStyle = bg
  g.fillRect(0, 0, c.width, c.height)
  for (let x = 30; x < c.width; x += 38)
    for (let y = 377; y < 1100; y += 38) {
      g.beginPath()
      g.arc(x, y, 2, 0, Math.PI * 2)
      g.fillStyle = '#22897832'
      g.fill()
    }
  g.save()
  g.translate(115, 91)
  g.rotate(Math.PI / 4)
  for (const [x, y, i] of [
    [-32, -32, 0],
    [3, -32, 1],
    [-32, 3, 2],
    [3, 3, 3],
  ])
    tile(x, y, 29, 29, 6, ['#00796d', '#18b8a5', '#10a790', '#00796d'][i])
  g.restore()
  type('DD365', 181, 93, 50, 850, navy, 'left')
  type('三面砌圖', 406, 94, 40, 680, jade, 'left')
  type(t.n + ' × ' + t.n + '　立體挑戰', 1352, 94, 38, 620, navy, 'right')
  const diff = pair ? total(couple[0]) - total(couple[1]) : 0
  const label = pair ? (diff ? '少了 ' + diff + ' 塊積木，' : '兩個砌法，') : '只看三面，'
  type(label, 79, 230, 108, 850, navy, 'left')
  const hook = pair ? '為甚麼三面都相同？' : '你能把它砌出來嗎？'
  type(hook, 80, 363, 113, 820, jade, 'left')
  const level = Math.max(...t.front)
  for (const [i, h] of couple.entries()) {
    const kind = canvas(pair ? 690 : 844, 563)
    model(kind, h, { level, markers: false })
    const x = pair ? 384 + i * 672 : 720
    g.drawImage(kind, x - kind.width / 2, 439)
    tile(x - 93, 994, 186, 75, 40, i ? '#ffdb69' : navy)
    type(total(h) + ' 塊', x, 1033, 45, 780, i ? navy : paper)
  }
  tile(64, 1123, 1312, 400, 40, paper)
  const size = Math.min(85, Math.floor(221 / Math.max(t.n, level)))
  for (const [i, k] of sides.entries()) {
    const x = 300 + 420 * i
    const rows = grid(t, k, level)
    if (i) tile(x - 211, 1180, 2, 277, 1, '#d9e6df')
    type(words[i], x, 1191, 42, 690, navy)
    rows.forEach((row, r) =>
      row.forEach((z, j) => {
        tile(
          x + (j - t.n / 2) * size + 2,
          1364 + (r - rows.length / 2) * size + 2,
          size - 4,
          size - 4,
          Math.round(size * 0.12),
          z ? '#0e968a' : '#e2eeea',
        )
      }),
    )
  }
  type(
    diff > 1 ? '你能砌出 ' + (total(couple[0]) - 1) + ' 塊？' : '最少和最多各要多少塊？',
    83,
    1607,
    61,
    800,
    navy,
    'left',
  )
  type('上面圖下方是正面　·　每格最多五層，積木不可懸空', 86, 1716, 32, 550, jade, 'left', 850)
  type('題碼　' + encode(t), 1350, 1716, 34, 700, navy, 'right', 463)
  download('三面砌圖-' + encode(t) + '-挑戰.png', await asBlob(c))
}
