// Board axes are +x right, +y up, +z towards the front. A physical piece
// retains its six local faces. Only its centre and local axes change.
const identity = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const times = (v, k) => v.map((x) => x * k)
const axisVector = (basis, id) => times(basis[Math.abs(id) - 1], Math.sign(id))
// Each row is a face's outward normal, its right edge, and its downward edge.
// The order is BoxGeometry's material order. Axis numbers here start at 1.
const planes = [
  [1, -3, -2],
  [-1, 3, -2],
  [2, 1, 3],
  [-2, 1, -3],
  [3, 1, -2],
  [-3, -1, -2],
]
const names = ['right', 'left', 'top', 'bottom', 'front', 'back']
const normals = planes.map(([id]) => axisVector(identity, id))
const exterior = ['blue', 'green', 'yellow', 'white', 'orange', 'red']

export function createCube(n) {
  if (n !== 2 && n !== 3) throw new RangeError('Cube size must be 2 or 3')
  const half = (n - 1) / 2
  return {
    n,
    pieces: Array.from({ length: n ** 3 }, (_, i) => {
      const k = Math.floor(i / n),
        j = i % n
      const center = [(k % n) - half, j - half, half - Math.floor(k / n)]
      const stickers = normals.map((normal, f) => (dot(normal, center) === half ? exterior[f] : ''))
      if (k === 0 && j === n - 1) stickers[4] = 'star'
      return { center, basis: identity, stickers }
    }),
  }
}

// The position and all three basis vectors use the same rigid rotation.
function transform(cube, move, c, s) {
  const { axis, layer } = move,
    a = (axis + 1) % 3,
    b = (axis + 2) % 3
  const spin = (v) => {
    const result = v.slice()
    result[a] = c * v[a] - s * v[b] || 0
    result[b] = s * v[a] + c * v[b] || 0
    return result
  }
  const level = layer - (cube.n - 1) / 2
  return cube.pieces.map((piece) =>
    piece.center[axis] === level
      ? { center: spin(piece.center), basis: piece.basis.map(spin), stickers: piece.stickers }
      : piece,
  )
}

// Commit exactly a quarter turn. Never feed a rounded animation angle into
// the next move, even after many mixed turns of a middle slice.
export function rotate(cube, move) {
  if (
    !Number.isInteger(move.axis) ||
    move.axis < 0 ||
    move.axis > 2 ||
    !Number.isInteger(move.layer) ||
    move.layer < 0 ||
    move.layer >= cube.n ||
    Math.abs(move.dir) !== 1
  )
    throw new RangeError('Invalid cube turn')
  return { n: cube.n, pieces: transform(cube, move, 0, move.dir) }
}

// Deal a shuffled round of all the layers, then a second round in opposite
// directions. Alternating axes keeps the next move from undoing the last.
export function planTurns(n, previousAxis = -1, random = Math.random) {
  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[list[i], list[j]] = [list[j], list[i]]
    }
    return list
  }
  const axes = [0, 1, 2]
  const queues = axes.map((axis) => {
    const first = shuffle(
      Array.from({ length: n }, (_, layer) => ({ axis, layer, dir: random() < 0.5 ? -1 : 1 })),
    )
    return first.concat(shuffle(first.map((move) => ({ ...move, dir: -move.dir }))))
  })
  const result = []
  for (let i = 0; i < 2 * n; i++) {
    const order = shuffle(axes.slice())
    if (order[0] === previousAxis) [order[0], order[1]] = [order[1], order[0]]
    for (const axis of order) result.push(queues[axis][i])
    previousAxis = order.at(-1)
  }
  return result
}

export function pose(cube, move = null, degrees = 0) {
  const a = (degrees * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a)
  const pieces = move ? transform(cube, move, c, s) : cube.pieces
  // Give the rotating corners clearance over the stationary plate.
  const lift = move && move.axis !== 1 ? Math.max(0, (cube.n * (Math.abs(c) + Math.abs(s) - 1)) / 2) : 0
  return { n: cube.n, pieces, lift, texture, axis: move?.axis ?? 1, drawFaces }
}

export function inspect(cube) {
  const { n, pieces } = cube,
    half = (n - 1) / 2
  const views = Object.fromEntries(names.map((name) => [name, Array(n * n)]))
  let star
  for (const { center, basis, stickers } of pieces) {
    for (const [local, id] of stickers.entries()) {
      if (!id) continue
      const normal = axisVector(basis, planes[local][0])
      const f = normals.findIndex((v) => dot(normal, v) === 1)
      const face = names[f]
      const right = axisVector(identity, planes[f][1]),
        down = axisVector(identity, planes[f][2])
      const index = (dot(center, down) + half) * n + dot(center, right) + half
      views[face][index] = id
      if (id === 'star') {
        const up = axisVector(basis, -planes[local][2])
        star = {
          face,
          index,
          k: center[0] + half + (half - center[2]) * n,
          j: center[1] + half,
          rotation: Math.round((Math.atan2(dot(up, right), -dot(up, down)) * 180) / Math.PI),
        }
      }
    }
  }
  const solved = Object.values(views).every(
    (row) => new Set(row.map((x) => (x === 'star' ? 'orange' : x))).size === 1,
  )
  return { views, star, solved }
}

// Invert the renderer's orthographic projection at the visible face. This
// also covers narrow seams where the ray would otherwise miss both pieces.
export function pickSticker(n, project, x, y) {
  const origin = project(0, n / 2, 0)
  if (!origin) return null
  const axes = identity.map(([a, b, c]) => {
    const [sx, sy] = project(a, b + n / 2, c)
    return [sx - origin[0], sy - origin[1]]
  })
  const unit = Math.sqrt(axes.reduce((sum, [x, y]) => sum + x * x + y * y, 0) / 2)
  if (unit < 1) return null
  const det = (a, b) => a[0] * b[1] - b[0] * a[1]
  for (const normal of [0, 1, 2]) {
    const a = (normal + 1) % 3,
      b = (normal + 2) % 3
    const area = det(axes[a], axes[b])
    if (Math.abs(area) < unit * unit * 0.0001) continue
    const sign = -Math.sign(area)
    const offset = [
      x - origin[0] - (axes[normal][0] * sign * n) / 2,
      y - origin[1] - (axes[normal][1] * sign * n) / 2,
    ]
    const at = [0, 0, 0]
    at[normal] = (sign * n) / 2
    at[a] = det(offset, axes[b]) / area
    at[b] = det(axes[a], offset) / area
    if (Math.abs(at[a]) > n / 2 + 1e-6 || Math.abs(at[b]) > n / 2 + 1e-6) continue
    const layers = at.map((q) => Math.max(0, Math.min(n - 1, Math.floor(q + n / 2))))
    const direction = (axis, along, polarity) => {
      const len = Math.hypot(...axes[along])
      return { axis, layer: layers[axis], unit: times(axes[along], polarity / len) }
    }
    // Reuse these projected axes for the on-sticker drag guide. Its outline
    // stays aligned with the face even when looking up from below the cube.
    const centre = layers.map((x) => x - (n - 1) / 2)
    centre[normal] += sign * 0.487
    const [cx, cy] = project(centre[0], centre[1] + n / 2, centre[2])
    const guide = [...times(axes[a], 0.01), ...times(axes[b], 0.01), cx, cy]
    return { normal, sign, at, unit, n, guide, choices: [direction(a, b, -sign), direction(b, a, sign)] }
  }
  return null
}

// A swipe moves along one of the sticker's two tangents. The other tangent
// is the rotation axis. Lock that slice for the rest of this pointer drag.
export function dragChoice(hit, dx, dy, locked = null) {
  const distance = ({ unit }) => dx * unit[0] + dy * unit[1]
  const [a, b] = hit.choices
  const choice = locked ?? (Math.abs(distance(a)) >= Math.abs(distance(b)) ? a : b)
  const degrees = (90 * distance(choice)) / Math.max(42, hit.unit * hit.n * 0.58)
  return { ...choice, degrees: Math.max(-90, Math.min(90, degrees)) }
}

// Clockwise as seen from outside. Middle slices follow L, D and F.
export function shortcut(n, key, inverse = false) {
  const last = n - 1
  const move = {
    L: [0, 0, 1],
    R: [0, last, -1],
    D: [1, 0, 1],
    U: [1, last, -1],
    B: [2, 0, 1],
    F: [2, last, -1],
    ...(n === 3 ? { M: [0, 1, 1], E: [1, 1, 1], S: [2, 1, -1] } : {}),
  }[key.toUpperCase()]
  if (!move) return null
  const [axis, layer, dir] = move
  return { axis, layer, dir: inverse ? -dir : dir }
}

// The non-WebGL renderer projects the very same oriented pieces. Slabs
// perpendicular to the rotation axis never interpenetrate. Paint the far
// slab first, then use depth within a slab to order its aligned pieces.
function drawFaces(project, eye, paint) {
  const { pieces, axis, n, lift } = this
  const sorted = pieces
    .slice()
    .sort((a, b) => (a.center[axis] - b.center[axis]) * eye[axis] || dot(a.center, eye) - dot(b.center, eye))
  for (const { center, basis, stickers } of sorted) {
    for (let i = 0; i < 6; i++) {
      const [out, r, d] = planes[i]
      const normal = axisVector(basis, out)
      if (dot(normal, eye) < 1e-5) continue
      const right = axisVector(basis, r),
        down = axisVector(basis, d)
      const point = (u, v) => {
        const [x, y, z] = center.map((c, k) => c + 0.487 * (normal[k] + u * right[k] + v * down[k]))
        return project(x, y + n / 2 + lift, z)
      }
      paint([point(-1, -1), point(1, -1), point(1, 1), point(-1, 1)], texture(stickers[i]), normal)
    }
  }
}

export const colours = {
  orange: '#ff742e',
  star: '#ff742e',
  blue: '#2785e8',
  green: '#0dbc85',
  yellow: '#ffcf32',
  white: '#fff8e9',
  red: '#ed4552',
}
const textures = new Map()
// Both renderers use the same rounded sticker, printed directly on each piece.
function texture(id) {
  if (textures.has(id)) return textures.get(id)
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = '#142735'
  g.fillRect(0, 0, 256, 256)
  if (id) {
    g.beginPath()
    g.roundRect(13, 13, 230, 230, 31)
    g.fillStyle = colours[id]
    g.fill()
    const sheen = g.createLinearGradient(28, 0, 80, 246)
    sheen.addColorStop(0, '#ffffff36')
    sheen.addColorStop(0.55, '#ffffff00')
    sheen.addColorStop(1, '#3a281019')
    g.fillStyle = sheen
    g.fill()
    g.strokeStyle = '#ffffff55'
    g.lineWidth = 2
    g.stroke()
  }
  if (id === 'star') {
    g.beginPath()
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5,
        r = i % 2 ? 44 : 89
      g.lineTo(128 + Math.sin(a) * r, 132 - Math.cos(a) * r)
    }
    g.closePath()
    g.lineJoin = 'round'
    g.lineWidth = 17
    g.strokeStyle = '#fffdf4'
    g.stroke()
    g.fillStyle = '#12394b'
    g.fill()
  }
  textures.set(id, c)
  return c
}
