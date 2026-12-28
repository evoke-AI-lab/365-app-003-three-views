// Only committed moves and the exercise answers go into the student's work file.
// Camera animation, timers and DOM content are never deserialised.
import { createCube, rotate } from './twist-model.js'
import { inspectPractice } from './block-practice.js'
import { same, total, validStack } from '../../first-five/src/solid.js'

export const emptyAttempt = q => ({
  values: q.kind === 'steps' ? { front:'0000', right:'0000', top:'0000' } : {},
  proofs: [], checked:false, misses:0, done:false,
})

export const newGame = n => ({ cube:createCube(n), past:[], future:[], plan:[], pick:'' })
// Earlier files allowed 100,000 moves on each side. Limit the combined
// history so undo and redo can never make an accepted file unreadable.
export const turnLimit = 200_000
const faces = ['front','right','top','left','back','bottom']
// 3 axes × 3 layers × 2 directions × 2 origins fit in one base-36 digit.
const compact = moves => moves.map(m =>
  (12*m.axis + 4*m.layer + 2*Number(m.dir === 1) + Number(!!m.auto)).toString(36)
).join('')
export function saveTurns(game) {
  return { past:compact(game.past), future:compact(game.future), pick:game.pick }
}
export function readTurns(data, n, check) {
  const game = newGame(n)
  check(data && (data.pick === '' || faces.includes(data.pick)))
  check(typeof data.past === 'string' && typeof data.future === 'string' &&
    data.past.length + data.future.length <= turnLimit)
  game.pick = data.pick
  for (const key of ['past','future']) {
    const moves = data[key]
    check(!/[^0-9a-z]/.test(moves))
    for (const token of moves) {
      const code = parseInt(token, 36)
      const move = { axis:Math.floor(code/12), layer:Math.floor(code/4)%3, dir:code & 2 ? 1 : -1 }
      if (code & 1) move.auto = true
      check(move.layer < n)
      game[key].push(move)
      if (key === 'past') game.cube = rotate(game.cube,move)
    }
  }
  return game
}
const options = {
  first:faces, second:faces, star:['yes','no'], moved:['yes','no'],
  colours:['same','different'], changed:['same','different'], reason:['one','column','every'],
}
export function readPractice(data, questions, check) {
  check(data && Array.isArray(data.attempts) && data.attempts.length === questions.length)
  const { selected, seenBack, needsStart } = data
  check(selected === null || (Number.isInteger(selected) && selected >= 0 && selected < questions.length))
  check(typeof seenBack === 'boolean' && typeof needsStart === 'boolean')
  const attempts = data.attempts.map((attempt,i) => {
    const q = questions[i], result = emptyAttempt(q)
    check(attempt && typeof attempt === 'object')
    const { values, proofs, checked, misses, done } = attempt
    check(typeof checked === 'boolean' && typeof done === 'boolean' && Number.isSafeInteger(misses) && misses >= 0)
    check(!done || checked)
    check(values && typeof values === 'object' && !Array.isArray(values))
    for (const [field,v] of Object.entries(values)) {
      check(q.fields.includes(field) && typeof v === 'string' && v.length <= 10 && !/[\u0000-\u0008\u000a-\u001f]/.test(v))
      if (['top','right','front'].includes(field)) check(/^[01]{4}$/.test(v))
      if (v && options[field]) check(options[field].includes(v))
      if (v && field.endsWith('Unit')) check(['cm','cm²','cm³'].includes(v))
      result.values[field] = v
    }
    const size = q.kind === 'diagonals' ? 2 : q.kind === 'bounds' ? 3 : 0
    check(Array.isArray(proofs) && proofs.length <= (size ? 2 : 0))
    for (const h of proofs) {
      check(validStack(h, size))
      check(!result.proofs.some(p => q.kind === 'bounds' ? total(p) === total(h) : same(p, h)))
      const proof = inspectPractice(q,{h}).proof
      check(proof && same(proof,h))
      result.proofs.push(h)
    }
    if (size && done) check(result.proofs.length === 2)
    return { ...result, checked, misses, done }
  })
  return { attempts, selected, seenBack, needsStart }
}
