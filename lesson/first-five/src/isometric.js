import { clamp, point } from './ui.js'
const rad = Math.PI / 180
let grain
function speckle(context) {
  if (!grain) {
    grain = document.createElement('canvas')
    grain.width = grain.height = 170
    const c = grain.getContext('2d')
    let seed = 1812
    function rand() {
      seed = (1664525 * seed + 1013904223) >>> 0
      return seed / 4294967296
    }
    for (let i = 0; i < 1900; i++) {
      c.fillStyle = rand() < 0.5 ? 'rgba(255,255,210,.09)' : 'rgba(1,51,56,.065)'
      c.fillRect(rand() * 170, rand() * 170, 0.6 + rand(), 0.7 + rand())
    }
  }
  return context.createPattern(grain, 'repeat')
}
function path(c, points, r) {
  c.beginPath()
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  c.moveTo(...mid(points.at(-1), points[0]))
  points.forEach(([x, y], i) => {
    const a = points[(i - 1 + points.length) % points.length],
      b = points[(i + 1) % points.length]
    const to = (p) => {
      const k = clamp(r / (Math.hypot(p[0] - x, p[1] - y) || 1), 0, 0.36)
      return [x + (p[0] - x) * k, y + (p[1] - y) * k]
    }
    c.lineTo(...to(a))
    c.quadraticCurveTo(x, y, ...to(b))
  })
  c.closePath()
}
function contains(poly, x, y) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    let [a, b] = poly[i],
      [u, v] = poly[j]
    if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) inside = !inside
  }
  return inside
}
const clay = [
  ['#4bdcc6', '#18b5ac'],
  ['#12b8ac', '#008d86'],
  ['#0c9694', '#036b72'],
]
const sun = [
  ['#ffe789', '#ffc13d'],
  ['#ffcd45', '#f39817'],
  ['#ffb51f', '#db7610'],
]
export function model(
  cnv,
  heights,
  {
    picked = -1,
    angle = 32,
    tilt = 33,
    level = 2,
    markers = true,
    action = '−',
    zoom = 1,
    twin = null,
    glowCells = null,
    twist = null,
    labels = null,
  } = {},
) {
  const c = cnv.getContext('2d')
  const W = cnv.width,
    H = cnv.height,
    n = Math.sqrt(heights.length),
    hits = []
  c.clearRect(0, 0, W, H)
  let a = angle * rad,
    b = tilt * rad
  const co = Math.cos(a),
    si = Math.sin(a),
    ry = Math.sin(b),
    rz = Math.cos(b)
  const extent = (twist ? Math.SQRT2 : Math.abs(co) + Math.abs(si)) * n
  const top = Math.max(level, ...heights)
  const span = extent * Math.abs(ry) + top * rz + (markers ? 0.96 : 0.35)
  const u =
    Math.min(
      W / Math.max(extent + 0.86, twist ? n * Math.sqrt(3) + 0.12 : 0),
      H / Math.max(span, twist ? n * Math.SQRT2 + 0.48 : 0),
    ) * zoom
  const proj = (x, y, z = 0) => [
    W / 2 + ((x - n / 2) * co + (y - n / 2) * si) * u,
    H * 0.49 + (((x - n / 2) * si - (y - n / 2) * co) * ry + (top / 2 + (twist?.lift || 0) - z) * rz) * u,
  ]
  const r = u * 0.11
  const project = (x, y, z) => proj(x + n / 2, n / 2 - z, y)
  const cells = heights
    .map((z, i) => ({ z, i, x: i % n, y: Math.floor(i / n) }))
    .sort((a, b) => (a.x - b.x) * si - (a.y - b.y) * co)

  if (!twist || tilt >= 0) {
    // Contact shadow and the non-rotating reference axes of the construction plate.
    const bottom = [
      proj(-0.07, -0.07),
      proj(n + 0.07, -0.07),
      proj(n + 0.07, n + 0.07),
      proj(-0.07, n + 0.07),
    ]
    c.save()
    c.shadowOffsetY = 0.09 * u
    c.shadowColor = '#0324393d'
    c.shadowBlur = u * 0.28
    path(
      c,
      bottom.map(([x, y]) => [x, y + 0.068 * u]),
      r,
    )
    c.fillStyle = '#89b6ad'
    c.fill()
    c.restore()
    path(c, bottom, r)
    c.fillStyle = '#f3fffd'
    c.fill()
    for (const { x, y, z, i } of cells) {
      const poly = [proj(x, y), proj(x + 1, y), proj(x + 1, y + 1), proj(x, y + 1)]
      path(c, poly, u * 0.07)
      c.fillStyle = !twist && i === picked ? '#ffe29b' : '#e0eee9'
      c.fill()
      c.lineWidth = Math.max(1, u * 0.01)
      c.strokeStyle = '#9fbfb5'
      c.stroke()
      hits.push({ i, poly })
      if (!z && markers) {
        const [mx, my] = proj(x + 0.5, y + 0.5)
        c.beginPath()
        c.moveTo(mx - 0.093 * u, my)
        c.lineTo(mx + 0.093 * u, my)
        c.moveTo(mx, my - 0.08 * u)
        c.lineTo(mx, my + 0.08 * u)
        c.strokeStyle = i === picked ? '#875111' : '#679893'
        c.lineCap = 'round'
        c.lineWidth = 0.026 * u
        c.stroke()
      }
    }
  }
  if (twist) {
    twist.drawFaces(project, [si * rz, ry, co * rz], (poly, tile, [nx, ny, nz]) => {
      const [[x0, y0], [x1, y1], , [x3, y3]] = poly
      c.save()
      path(c, poly, r * 0.82)
      c.clip()
      c.transform(x1 - x0, y1 - y0, x3 - x0, y3 - y0, x0, y0)
      c.drawImage(tile, 0, 0, 1, 1)
      const shade = clamp(0.085 + 0.045 * nx - 0.092 * ny - 0.061 * nz, 0, 0.19)
      c.fillStyle = 'rgba(3,28,55,' + shade + ')'
      c.fillRect(0, 0, 1, 1)
      c.restore()
    })
  } else {
    const grainPattern = speckle(c)
    for (const { x, y, z, i } of cells) {
      for (let l = 0; l < z; l++) {
        const active =
            (picked === i && l === z - 1) ||
            (twin && l >= twin[i]) ||
            glowCells?.some(([k, j]) => i === k && j === l + 1),
          pal = active ? sun : clay
        const lft = x + 0.015,
          rgt = x + 0.985,
          bot = y + 0.015,
          end = y + 0.985,
          high = l + 0.994,
          low = l + 0.008
        const P = (dx, dy, dz) => proj(dx ? rgt : lft, dy ? end : bot, dz ? high : low)
        const topFace = [P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)]
        const ix = +(si > 0),
          iy = +(co < 0)
        const p1 = [P(0, iy, 1), P(1, iy, 1), P(1, iy, 0), P(0, iy, 0)],
          p2 = [P(ix, 0, 1), P(ix, 1, 1), P(ix, 1, 0), P(ix, 0, 0)]
        const hull = [
          P(1 - ix, iy, 1),
          P(1 - ix, 1 - iy, 1),
          P(ix, 1 - iy, 1),
          P(ix, 1 - iy, 0),
          P(ix, iy, 0),
          P(1 - ix, iy, 0),
        ]
        path(c, hull, r)
        c.fillStyle = pal[1][1]
        c.fill()
        const faces = Math.sign(si * co) >= 0 ? [p1, p2] : [p2, p1]
        for (const [poly, k] of [
          [faces[0], 1],
          [faces[1], 2],
          [topFace, 0],
        ]) {
          const xx = poly.map((p) => p[0]),
            yy = poly.map((p) => p[1])
          const grad = c.createLinearGradient(
            Math.min(...xx),
            Math.min(...yy),
            Math.max(...xx),
            Math.max(...yy),
          )
          grad.addColorStop(0, pal[k][0])
          grad.addColorStop(0.93, pal[k][1])
          grad.addColorStop(1, pal[k][0])
          path(c, poly, r * 0.82)
          c.fillStyle = grad
          c.fill()
          c.lineWidth = Math.max(1, u * 0.012)
          c.strokeStyle = k === 0 ? '#e6fffc63' : '#073a4327'
          c.stroke()
          c.fillStyle = grainPattern
          c.fill()
          if (k === 0 && l < z - 1) {
            c.fillStyle = '#031e3936'
            c.fill()
          }
          hits.push({ i, poly })
        }
        if (active && markers) {
          const [nx, ny] = proj(x + 0.5, y + 0.5, high)
          c.save()
          c.translate(nx, ny)
          c.scale(1, Math.max(0.6, ry))
          c.beginPath()
          c.arc(0, 0, u * 0.17, 0, Math.PI * 2)
          c.fillStyle = '#734306c9'
          c.fill()
          c.fillStyle = '#fffdf0'
          c.lineWidth = 0.034 * u
          c.strokeStyle = '#fff'
          c.beginPath()
          c.moveTo(-0.083 * u, 0)
          c.lineTo(0.083 * u, 0)
          if (action === '+') {
            c.moveTo(0, -0.087 * u)
            c.lineTo(0, 0.087 * u)
          }
          c.stroke()
          c.restore()
        }
      }
    }
  }
  if (markers && (!twist || tilt >= 10)) {
    const back = twist && co < 0,
      left = twist && si < 0
    for (const [x, y, t, rot] of [
      [
        n / 2,
        back ? n + 0.36 : -0.36,
        twist ? twist.labels[back ? 'back' : 'front'] : labels?.front || '正面',
        Math.atan2(si * ry, co),
      ],
      [
        left ? -0.36 : n + 0.36,
        n / 2,
        twist ? twist.labels[left ? 'left' : 'right'] : labels?.right || '右面',
        Math.atan2(-co * ry, si),
      ],
    ]) {
      const [sx, sy] = proj(x, y)
      if (sy < proj(n / 2, n / 2)[1] - 0.12 * u) continue
      c.save()
      c.translate(sx, sy)
      c.rotate(Math.cos(rot) < 0 ? rot + Math.PI : rot)
      c.fillStyle = '#416d6a'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.font = '650 ' + clamp(u * 0.166, W * 0.023, W * 0.034) + 'px sans-serif'
      c.fillText(t, 0, 0)
      c.restore()
    }
  }
  const pick = (x, y) => hits.findLast((h) => contains(h.poly, x, y))?.i
  pick.project = (x, y, z) => {
    const [sx, sy] = project(x, y, z)
    return [(sx * cnv.clientWidth) / W, (sy * cnv.clientHeight) / H]
  }
  return pick
}
export function spin(el, state, render, choose) {
  let grip = null
  function release(e) {
    if (!grip || grip.id !== e.pointerId) return
    const { drag } = grip
    grip = null
    if (e.type === 'pointerup' && !drag) choose(point(e, el))
    el.classList.remove('turning')
  }
  el.onpointerdown = (e) => {
    if (grip || e.button !== 0) return
    el.setPointerCapture(e.pointerId)
    grip = { x: e.clientX, y: e.clientY, id: e.pointerId, a: state.angle, b: state.tilt }
  }
  el.onpointermove = (e) => {
    if (e.pointerId !== grip?.id) return
    const x = e.clientX - grip.x,
      y = e.clientY - grip.y
    if (!grip.drag && Math.hypot(x, y) < 6) return
    grip.drag = true
    el.classList.add('turning')
    state.angle = (grip.a - x * 0.56) % 360
    state.tilt = clamp(grip.b + y * 0.35, state.free ? -89.995 : 15, state.free ? 89.995 : 80)
    render()
  }
  el.onpointercancel = el.onpointerup = el.onlostpointercapture = release
}
