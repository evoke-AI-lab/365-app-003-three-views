import {
  grid,
  levels,
  parseStack,
  resizeStack,
  same,
  sides,
  solve,
  total,
  views,
} from '../../first-five/src/solid.js'
import { createCube, inspect, rotate } from './twist-model.js'
import { pos } from './stack-proof.js'

// Only inspect a committed quarter turn. Animated poses are never answers.
const home = { 2: createCube(2), 3: createCube(3) }
const edges = (cube) => cube.pieces.filter((p) => p.stickers.filter(Boolean).length === 2).length
const yes = (value) => (value ? 'yes' : 'no')
const changed = (value) => (value ? 'different' : 'same')
const issue = (hint, action = '', params = {}) => ({ hint, action, params })
export const backVisible = (angle, tilt) => Math.cos((angle * Math.PI) / 180) < -0.42 && Math.abs(tilt) < 76

function inspectCube(q, { cube, moves = [], seenBack }) {
  if (!cube || cube.n !== q.size) return issue('restore', 'restore')
  const start = home[q.size],
    first = moves[0]
  switch (q.kind) {
    case 'spin': {
      if (first) return issue('spinOnly', 'undo')
      if (!seenBack) return issue('back', 'back')
      const initial = inspect(start),
        now = inspect(cube)
      return {
        expected: {
          star: yes(now.star.face === initial.star.face),
          colours: changed(sides.some((s) => !same(initial.views[s], now.views[s]))),
        },
      }
    }
    case 'path': {
      const wrong = moves.find((m) => m.axis !== 1 || m.layer !== 1 || m.dir !== 1)
      if (wrong) return issue(wrong.axis === 1 && wrong.layer === 1 ? 'direction' : 'wrongLayer', 'undo')
      if (moves.length < 2) return issue(first ? 'topTwice' : 'topOnce', 'right')
      const one = rotate(start, first),
        two = rotate(one, moves[1])
      const faces = [inspect(one).star.face, inspect(two).star.face]
      return { expected: { first: faces[0], second: faces[1], turns: 360 / 90 } }
    }
    case 'stickers': {
      if (!first) return issue('middle', 'middle')
      if (first.axis !== 1 || first.layer !== 1 || first.auto) return issue('wrongMiddle', 'restore')
      if (!moves.some((m) => m.auto)) return issue('auto', 'auto')
      const before = inspect(start).star,
        after = inspect(rotate(start, first)).star
      return {
        expected: {
          moved: yes(before.face !== after.face || before.index !== after.index),
          pieces: edges(cube),
          changed: changed(edges(start) !== edges(cube)),
        },
      }
    }
    case 'measure': {
      const volume = q.side ** 3
      return {
        expected: {
          area: q.side ** 2,
          areaUnit: 'cm²',
          volume,
          volumeUnit: 'cm³',
          small: volume / cube.pieces.length,
          smallUnit: 'cm³',
        },
      }
    }
  }
}

const bounds = new Map()
function limits(q) {
  if (!bounds.has(q.level)) bounds.set(q.level, solve(levels[q.level - 1].target))
  return bounds.get(q.level)
}

// Use the original footprint for equality. A1 stays at the front left even
// if the student has enlarged the ground, and E5 cannot be silently cropped.
export function inspectPractice(q, live, proofs = []) {
  if (q.size && q.kind !== 'diagonals') return inspectCube(q, live)
  if (q.kind === 'diagonals' && live.cube) return issue('shadows', 'shadows')
  const { h } = live
  const target = levels[q.level - 1].target,
    n = target.n
  if (!h || h.length < n * n) return issue('restore', 'restore')
  const width = Math.sqrt(h.length)
  const actual = resizeStack(h, n)
  function at(key, index) {
    const cell = (index % n) + Math.floor(index / n) * width
    return { ...issue(key, 'locate', { cell: pos(cell, width), height: h[cell] }), cell }
  }
  if (!actual) {
    const cell = h.findIndex((v, i) => v && (i % width >= n || Math.floor(i / width) >= n))
    return { ...issue('outside', 'locate', { cell: pos(cell, width) }), cell }
  }
  const v = views(actual),
    count = total(actual)
  const { min, max, maxStack } = limits(q)
  const given = q.plan ? parseStack(q.plan.join('/')) : q.kind === 'steps' ? maxStack : null
  if (given) {
    const i = given.findIndex((z, k) => actual[k] !== z)
    if (i >= 0) return at(!given[i] ? 'outside' : actual[i] > given[i] ? 'high' : 'low', i)
    if (q.kind === 'bridge') return { expected: { volume: count, hidden: count - total(v.top) } }
    const drawing = (s) => grid(v, s, n).flat().join('')
    return {
      expected: {
        front: drawing('front'),
        right: drawing('right'),
        top: drawing('top'),
        volume: count * q.side ** 3,
      },
    }
  }

  // A matching total alone cannot show that every required row and column
  // is covered. Point to a cell which can help both views where possible.
  const empty = actual.indexOf(0)
  if (empty >= 0) return at('empty', empty)
  const over = actual.findIndex((z, k) => z > maxStack[k])
  if (over >= 0) return at('tooTall', over)
  const x = v.front.findIndex((z, i) => z < target.front[i])
  const y = v.right.findIndex((z, i) => z < target.right[i])
  if (x >= 0 || y >= 0) {
    const k =
      x >= 0 && y >= 0
        ? y * n + x
        : actual.findIndex((z, k) =>
            x >= 0
              ? k % n === x && v.right[Math.floor(k / n)] === n
              : Math.floor(k / n) === y && v.front[k % n] === n,
          )
    const result = at(x >= 0 ? 'column' : 'row', k)
    result.params.line = x >= 0 ? String.fromCharCode(65 + x) : y + 1
    result.params.n = n
    return result
  }
  if (q.kind === 'diagonals') {
    if (count !== min) {
      const index = actual.findIndex((z, i) => z === 2 && actual[i ^ 1] === 2 && actual[i ^ 2] === 2)
      return at('takeOne', index)
    }
    return { expected: { removed: max - min }, proof: actual }
  }
  if (count !== min && count !== max) {
    if (proofs.some((p) => total(p) === min))
      return at(
        'raise',
        actual.findIndex((z) => z < n),
      )
    const middle = actual.indexOf(2)
    if (middle >= 0) return at('middleHeight', middle)
    return issue('spreadTall')
  }
  return { expected: { min, max, reason: 'column' }, proof: actual }
}

// Map full-width digits without flattening the superscripts in cm² and cm³.
const normalize = (value) =>
  String(value ?? '')
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0))
    .trim()
function diagnose(q, field, v) {
  if (field.endsWith('Unit')) return field === 'areaUnit' ? 'squareUnit' : 'cubeUnit'
  if (field === 'pieces' && v === 8) return 'corners'
  if (field === 'volume') {
    if (q.kind === 'steps') return v === 6 ? 'scale' : 'stairVolume'
    if (q.kind === 'bridge') return v === 7 ? 'topOnly' : 'bridgeVolume'
  }
  if (field === 'removed' && v === 6) return 'remaining'
  return field
}

// Proofs are explicitly checked builds in this exercise, not every shape
// traversed on the way there or an old solution in the challenge ledger.
export function checkPractice(q, live, values = {}, proofs = []) {
  const snapshot = inspectPractice(q, live, proofs)
  if (!snapshot.expected) return { status: 'model', proofs, ...snapshot }
  const { proof, expected } = snapshot
  const diagonals = q.kind === 'diagonals'
  if (proof && proofs.length < 2) {
    const repeated = proofs.some((p) => (diagonals ? same(p, proof) : total(p) === total(proof)))
    if (!repeated) proofs = [...proofs, proof.slice()]
    if (proofs.length < 2) {
      const hint = diagonals
        ? repeated
          ? 'repeatDiagonal'
          : 'otherDiagonal'
        : total(proof) === expected.min
          ? 'needMax'
          : 'needMin'
      return { status: repeated ? 'model' : 'progress', proofs, hint, params: {} }
    }
  }
  for (const field of q.fields) {
    const value = normalize(values[field]),
      answer = expected[field]
    const number = typeof answer === 'number'
    const invalid = number && !/^\d+$/.test(value)
    if (invalid || (number ? Number(value) : value) !== answer) {
      const hint = !value ? 'blank' : invalid ? 'whole' : diagnose(q, field, Number(value))
      return { status: 'answer', proofs, hint, field, params: {} }
    }
  }
  return { status: 'correct', proofs, hint: '', params: {} }
}
