import { decode, encode, levels, resizeTarget, satisfied, solve, total, validStack, views } from './solid.js'

// Built-in levels have stable numbers. A custom target can have multiple
// independent attempts, even when the code and block count are identical.
export function createProgress() {
  const progress = new Map()
  const customs = new Map()
  let largeCube = null
  return {
    get largeCube() {
      return largeCube
    },
    attempts() {
      return [...customs].reverse()
    },
    get(l) {
      if (l.index >= 0) return progress.get(l.index)
      return l.cubeSize ? largeCube?.row : customs.get(l)
    },
    remember(l, row) {
      if (l.index >= 0) progress.set(l.index, row)
      else if (l.cubeSize) largeCube = { l, row }
      else {
        customs.delete(l)
        customs.set(l, row)
      }
    },
    // The active custom board is already saved at the top level, or as
    // 'previous' while authoring. Keep that original layout for older files.
    files(open) {
      const others = [...customs].filter(([l]) => l !== open).map(([, row]) => row)
      return {
        progress: [...progress.values()],
        ...(others.length ? { customs: others } : {}),
        ...(largeCube && !open?.cubeSize ? { larger: largeCube.row } : {}),
      }
    },
  }
}

// The tray is ordered by last use. A resized attempt can be reached from
// either the original question link or the code now shown on its board.
export function matchingAttempt(attempts, code) {
  const key = code.trim().toUpperCase()
  return attempts.find(([l, row]) => row.code === key || encode(l.target) === key)
}

export function fromCode(t) {
  return {
    index: -1,
    name: '自訂挑戰',
    task: '按照三個目標視圖，用最少的積木砌出答案。',
    target: t,
    initial: t.top.map(() => 0),
  }
}

export const isCustom = l => l.index < 0 && !l.cubeSize
export function cubeLesson(name = '扭計骰　·　3 × 3 × 3', task = '觀察三個投影。') {
  const initial = Array(9).fill(3)
  return { ...fromCode(views(initial)), name, task, cubeSize: 3, initial }
}
export function pack(l, book, found, cursor, t, table, earned, draft = false) {
  const row = { index: draft ? -1 : l.index, code: encode(t), grid: book.value, history: found, studio: draft, cursor }
  if (earned.length) row.milestones = earned
  if (table) row.matrix = true
  if (!draft && l.cubeSize === 3) row.cubeSize = 3
  if (!draft && l.index < 0 && encode(l.target) !== row.code) row.original = encode(l.target)
  if (book.back || book.forward) row.edits = book.edits
  return row
}

function validateRow(x, ensure) {
  ensure(x && typeof x === 'object' && !Array.isArray(x) && typeof x.code === 'string' && x.code.length <= 32)
  const t = decode(x.code)
  ensure(
    t && validStack(x.grid, t.n) &&
    Number.isInteger(x.cursor) && x.cursor >= 0 && x.cursor < x.grid.length &&
    typeof x.studio === 'boolean' && (x.matrix === undefined || typeof x.matrix === 'boolean')
  )
  const validSolution = h => validStack(h, t.n) && satisfied(h, t)
  ensure(Array.isArray(x.history) && x.history.length <= 60 && x.history.every(validSolution))
  if (x.milestones !== undefined) {
    ensure(!x.studio && Array.isArray(x.milestones) && x.milestones.length <= 2 && x.milestones.every(validSolution))
    if (x.milestones.length) {
      const { min, max } = solve(t)
      const available = new Set([min, max])
      ensure(x.milestones.every(h => available.delete(total(h))))
    }
  }
  if (x.index !== undefined)
    ensure(Number.isInteger(x.index) && x.index >= -1 && x.index < levels.length)
  if (x.original !== undefined)
    ensure(x.index === -1 && !x.studio && typeof x.original === 'string' && x.original.length <= 32)
  const original = x.original === undefined ? t : decode(x.original)
  ensure(original)
  if (x.cubeSize !== undefined) ensure(x.cubeSize === 3 && !x.studio && x.index === -1)
  const l = x.cubeSize ? cubeLesson() : x.index === -1 || x.studio
    ? fromCode(original)
    : levels[x.index] || levels.find(l => encode(l.target) === encode(t)) || fromCode(t)
  if (x.index >= 0) ensure(!x.studio)
  if (!isCustom(l)) ensure(t.n >= l.target.n)
  const resized = resizeTarget(l.target, t.n)
  ensure(resized && encode(resized) === encode(t))
  if (x.edits !== undefined) {
    const valid = h => {
      if (!Array.isArray(h)) return false
      const n = Math.sqrt(h.length)
      return Number.isInteger(n) && n >= 2 && n <= 5 && validStack(h,n) &&
        (x.studio || ((isCustom(l) || n >= l.target.n) && !!resizeTarget(l.target,n)))
    }
    const edits = x.edits
    ensure(edits && Array.isArray(edits.past) && Array.isArray(edits.future) &&
      edits.past.length + edits.future.length <= 60 && edits.past.every(valid) && edits.future.every(valid))
  }
  // Rebuild a plain record. Never propagate unrecognised fields or nested files on the next save.
  const row = {
    index: x.studio ? -1 : l.index, code: encode(t), grid: x.grid, history: x.history,
    studio: x.studio, cursor: x.cursor, matrix: !!x.matrix, milestones: x.milestones || [],
    ...(x.edits && { edits: { past: x.edits.past, future: x.edits.future } }),
    ...(x.original && { original: encode(l.target) }), ...(x.cubeSize && { cubeSize: 3 }),
  }
  if (x.studio) delete row.milestones
  return { l, t, row }
}

// Build and validate a replacement in isolation. A corrupt entry anywhere
// must leave the existing pupil's work, undo history and answers untouched.
export function readProgress(x, ensure) {
  const current = validateRow(x, ensure)
  const { progress: rows = [], customs: attempts = [] } = x
  ensure(Array.isArray(rows) && rows.length <= levels.length && Array.isArray(attempts))
  const book = createProgress()
  for (const data of rows) {
    ensure(data && typeof data === 'object', '關卡進度有誤，請選取完整的作品檔。')
    const { l, row } = validateRow(data, ensure)
    ensure(l.index >= 0 && !book.get(l))
    book.remember(l, row)
  }
  for (const data of attempts) {
    const { l, row } = validateRow(data, ensure)
    ensure(isCustom(l) && !row.studio)
    book.remember(l, row)
  }
  if (x.larger !== undefined) {
    const { l, row } = validateRow(x.larger, ensure)
    ensure(l.cubeSize === 3 && !current.l.cubeSize)
    book.remember(l, row)
  }
  const previous = x.previous == null ? null : validateRow(x.previous, ensure)
  if (previous) {
    ensure(x.studio && !previous.row.studio && !(previous.l.cubeSize && book.largeCube))
    book.remember(previous.l, previous.row)
  }
  return { book, current, previous }
}
