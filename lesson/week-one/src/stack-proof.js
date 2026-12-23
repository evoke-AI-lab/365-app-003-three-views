import { total, views, solve } from '../../first-five/src/solid.js'
export const pos = (k, n) => String.fromCharCode(65 + (k % n)) + (Math.floor(k / n) + 1)
export const keyFor = (ray) => [ray.side, ray.x, ray.z].join('.')
export const fromKey = (k) => {
  const [side, x, z] = k.split('.')
  return { side, x: +x, z: +z }
}
// z starts at one for vertical views. For the top projection z means the numbered board row.
export function along(h, { side, x, z }) {
  const n = Math.sqrt(h.length),
    list = []
  if (side === 'top') {
    const k = x + n * (z - 1)
    for (let l = h[k]; l > 0; l--) list.push([k, l])
  } else {
    for (let j = 0; j < n; j++) {
      const k = side === 'front' ? x + n * j : n * x + (n - 1 - j)
      if (h[k] >= z) list.push([k, z])
    }
  }
  return list
}
export function dots(h, k) {
  const n = Math.sqrt(h.length),
    x = k % n,
    y = Math.floor(k / n),
    z = h[k]
  return [
    { side: 'front', x, z },
    { side: 'right', x: y, z },
    { side: 'top', x, z: y + 1 },
  ]
}
export function impact(h, k) {
  if (h[k] === 0) return []
  return dots(h, k).map((d) => {
    const line = along(h, d)
    return { ...d, line, changes: line.length === 1 }
  })
}
// Count height tables by exact number of pieces. State = achieved maxima mask and total,
// not an enumeration of all combinations. Inactive lines have no requirement.
export function distributions(t) {
  const solved = solve(t)
  if (!solved) return null
  const { n, front, right } = t,
    m = solved.maxStack
  const all = [...front, ...right].reduce((a, z, i) => (z ? a | (1 << i) : a), 0)
  const capacities = m.map((height, i) => {
    const x = i % n,
      y = Math.floor(i / n)
    const bit = (height === front[x] ? 1 << x : 0) | (height === right[y] ? 1 << (y + n) : 0)
    return height ? Array.from({ length: height }, (_, j) => [j + 1, j + 1 === height ? bit : 0]) : [[0, 0]]
  })
  const rest = [...m, 0]
  for (let i = m.length - 1; i >= 0; i--) rest[i] = rest[i + 1] | (m[i] ? capacities[i].at(-1)[1] : 0)
  let current = new Map([[0, 1n]])
  for (let i = 0; i < m.length; i++) {
    const next = new Map()
    for (const [k, v] of current) {
      const mask = k >> 7,
        x = k & 127
      for (const [height, bits] of capacities[i]) {
        const b = mask | bits
        if ((b | rest[i + 1]) !== all) continue
        const id = (b << 7) + (x + height)
        next.set(id, (next.get(id) ?? 0n) + v)
      }
    }
    current = next
  }
  const rows = Array.from(current, ([k, v]) => [k & 127, v]).sort(([a], [b]) => a - b)
  function samples(count, limit = 8) {
    const no = new Set(),
      found = [],
      stack = []
    const lo = Array(m.length + 1).fill(0),
      hi = lo.slice()
    for (let i = m.length - 1; i >= 0; i--) {
      lo[i] = lo[i + 1] + (m[i] ? 1 : 0)
      hi[i] = hi[i + 1] + m[i]
    }
    const visit = (i, mask, rem) => {
      if (rem < lo[i] || rem > hi[i] || (mask | rest[i]) !== all) return
      if (i === m.length) {
        found.push(stack.slice())
        return
      }
      const token = (i << 17) + (mask << 7) + rem
      if (no.has(token)) return
      const old = found.length
      for (const [h, bits] of capacities[i]) {
        stack[i] = h
        visit(i + 1, mask | bits, rem - h)
        if (found.length >= limit) return
      }
      if (found.length === old) no.add(token)
    }
    visit(0, 0, count)
    return found
  }
  const groups = [{ height: 1, front: total(t.top), right: total(t.top), minimum: total(t.top) }]
  for (let z = 2; z <= Math.max(...front); z++) {
    const a = front.filter((x) => x >= z).length,
      b = right.filter((x) => x >= z).length
    groups.push({ height: z, front: a, right: b, minimum: Math.max(a, b) })
  }
  return { rows, samples, groups, bound: groups.reduce((a, v) => a + v.minimum, 0), ...solved }
}
export function hasCell(t, { side, x, z }) {
  return side === 'top' ? !!t.top[x + (z - 1) * t.n] : t[side][x] >= z
}
export const names = { front: '正面', right: '右面', top: '上面' }
export const label = ({ side, x, z }) =>
  side === 'top'
    ? '上面 ' + String.fromCharCode(65 + x) + z
    : names[side] +
      ' ' +
      (side === 'front' ? String.fromCharCode(65 + x) + ' 列' : x + 1 + ' 排') +
      ' · 第 ' +
      z +
      ' 層'
