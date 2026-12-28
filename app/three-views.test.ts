import { describe, expect, it } from 'vitest'
import { dd365Lessons, primaryQuestions } from '@/lib/i18n'

const check = (valid: unknown) => {
  if (!valid) throw new Error('Invalid work')
}
const load = async (file: string) => {
  const path = '../lesson/' + file
  return import(path)
}
const lesson = dd365Lessons.main
const board = (grid: number[], index = -1) => ({
  index, code: 'B2-12-12-7', grid, history: [], cursor: 2, studio: false,
})

describe('Day 005 · keep each pupil attempt intact', () => {
  it('keeps distinct builds of the same code across level changes, save and reopen', async () => {
    const { createProgress, fromCode, readProgress } = await load('first-five/src/block-progress.js')
    const { levels, decode } = await load('first-five/src/solid.js')
    const book = createProgress()
    const finished = [0, 1, 1, 2]
    const a = { ...board(finished), matrix: true, history: [finished], edits: { past: [[0, 1, 1, 0]], future: [[1, 1, 1, 2]] } }
    const b = board([1, 1, 1, 1])
    const first = fromCode(decode(a.code))
    const second = fromCode(decode(b.code))
    book.remember(first, a)
    book.remember(second, b)
    book.remember(levels[1], board([1, 1, 1, 2], 1))
    const file = JSON.parse(JSON.stringify({ ...book.get(levels[1]), ...book.files(levels[1]) }))
    const { book: reopened } = readProgress(file, check)
    const rows = reopened.attempts()
    expect(rows).toHaveLength(2)
    expect(rows[0][1].grid).toEqual(b.grid)
    expect(rows[1][1]).toMatchObject(a)
    expect(reopened.get(levels[1]).grid).toEqual([1, 1, 1, 2])
    expect(reopened.files(rows[0][0]).customs).toHaveLength(1)
  })

  it('matches a revisited link to the latest attempt, including a resized board', async () => {
    const { createProgress, fromCode, matchingAttempt } = await load('first-five/src/block-progress.js')
    const { decode, encode, resizeTarget, resizeStack } = await load('first-five/src/solid.js')
    const book = createProgress()
    const row = board([0, 1, 1, 2])
    const target = decode(row.code)
    const older = fromCode(target)
    const latest = fromCode(target)
    const expanded = { ...row, code: encode(resizeTarget(target, 5)), grid: resizeStack(row.grid, 5) }
    book.remember(older, row)
    book.remember(latest, expanded)
    expect(matchingAttempt(book.attempts(), row.code)?.[0]).toBe(latest)
    expect(matchingAttempt(book.attempts(), ' ' + expanded.code.toLowerCase() + ' ')?.[0]).toBe(latest)
    expect(matchingAttempt(book.attempts(), 'B2-22-22-F')).toBeUndefined()
    expect(book.attempts()).toHaveLength(2)
  })

  it('can return from a saved authoring draft to an enlarged custom attempt', async () => {
    const { readProgress } = await load('first-five/src/block-progress.js')
    const { resizeStack, resizeTarget, decode, encode } = await load('first-five/src/solid.js')
    const prior = board([0, 1, 1, 2])
    const enlarged = resizeStack(prior.grid, 5)
    enlarged[24] = 5
    const previous = {
      ...prior, grid: enlarged, cursor: 24, code: encode(resizeTarget(decode(prior.code), 5)),
      original: prior.code, edits: { past: [prior.grid], future: [] },
    }
    const saved = { ...prior, studio: true, previous }
    const data = readProgress(saved, check)
    expect(data.book.get(data.previous.l)).toMatchObject(previous)
    expect(data.previous.l.target.n).toBe(2)
    expect(data.book.files(data.previous.l).customs).toBeUndefined()
  })

  it('rejects a broken progress row or undo history before replacing earlier work', async () => {
    const { readProgress } = await load('first-five/src/block-progress.js')
    const old = board([0, 1, 1, 2], 1)
    expect(readProgress(old, check).current.row.grid).toEqual(old.grid)
    for (const part of [
      { progress: [null] }, { progress: [old, old] }, { customs: [old] }, { milestones: [[1, 1, 1, 1]] },
      { edits: { past: [null], future: [] } }, { edits: { past: Array(61).fill(old.grid), future: [] } },
    ]) expect(() => readProgress({ ...old, ...part }, check)).toThrow('Invalid work')
  })

  it('keeps a valid witness of each extreme even if the comparison list has moved on', async () => {
    const { readProgress } = await load('first-five/src/block-progress.js')
    const { levels, encode } = await load('first-five/src/solid.js')
    const city = levels[19]
    const grid = Array(16).fill(3)
    const minimum = grid.map((z, i) => i % 5 ? 1 : z)
    const recent = [grid.map((z, i) => i === 1 ? 2 : z)]
    const row = { ...board(recent[0], 19), code: encode(city.target), history: recent, milestones: [minimum, grid] }
    const loaded = readProgress(row, check).current.row
    expect(loaded.history).toEqual(recent)
    expect(loaded.milestones).toEqual([minimum, grid])
    for (const milestones of [recent, [grid, grid]]) {
      expect(() => readProgress({ ...row, milestones }, check)).toThrow('Invalid work')
    }
  })

  for (const n of [2, 3]) it('replays moves, prediction and redo on the ' + n + ' × ' + n + ' cube', async () => {
    const { readTurns, saveTurns, newGame } = await load('week-one/src/study-progress.js')
    const { shortcut, rotate } = await load('week-one/src/twist-model.js')
    const game = newGame(n)
    game.pick = 'right'
    for (let axis = 0; axis < 3; axis++) for (let layer = 0; layer < n; layer++) {
      for (const dir of [-1, 1]) {
        const move = { axis, layer, dir, ...(dir > 0 ? { auto: true } : {}) }
        game.past.push(move)
        game.cube = rotate(game.cube, move)
      }
    }
    game.past.push(shortcut(n, 'f'))
    game.cube = rotate(game.cube, game.past.at(-1))
    game.future = [shortcut(n, 'f', true)]
    const packed = saveTurns(game)
    expect(readTurns(packed, n, check)).toEqual(game)
    expect(() => readTurns({ ...packed, past: '?' }, n, check)).toThrow('Invalid work')
    if (n === 2) expect(() => readTurns({ ...packed, past: '8' }, n, check)).toThrow('Invalid work')
  })

  it('keeps an accepted turn history readable after redo moves a turn across the old limit', async () => {
    const { readTurns, saveTurns, turnLimit } = await load('week-one/src/study-progress.js')
    const before = { past: '0'.repeat(100_000), future: '2', pick: 'front' }
    const game = readTurns(before, 2, check)
    game.past.push(game.future.pop())
    const restored = readTurns(saveTurns(game), 2, check)
    expect(saveTurns(restored)).toEqual({ past: before.past + '2', future: '', pick: 'front' })
    expect(turnLimit).toBeGreaterThanOrEqual(200_000)
    expect(() => readTurns({ ...before, past: '0'.repeat(turnLimit) }, 2, check)).toThrow('Invalid work')
  })

  it('round trips partial inputs, checked answers and the two distinct diagonal builds', async () => {
    const { readPractice, emptyAttempt } = await load('week-one/src/study-progress.js')
    const questions = primaryQuestions.en.questions
    const attempts = questions.map((q) => emptyAttempt(q))
    Object.assign(attempts[0], { values: { star: 'yes', colours: 'same' }, checked: true, done: true })
    attempts[5].values = { volume: '4.5' }
    attempts[6].proofs = [[1, 2, 2, 1], [2, 1, 1, 2]]
    const state = { attempts, selected: 5, seenBack: true, needsStart: false }
    expect(readPractice(state, questions, check)).toEqual(state)
    attempts[6].proofs[1] = attempts[6].proofs[0]
    expect(() => readPractice(state, questions, check)).toThrow('Invalid work')
  })

  it('uses different mathematical prompts and asks for the maximum in B15', () => {
    const items = Object.values(lesson.choices)
    expect(new Set(items.map(x => x.ask.en)).size).toBe(23)
    expect(lesson.choices.B15.ask.en).toMatch(/greatest number|maximum|most cubes/i)
    expect(lesson.choices.B15.ask['zh-HK']).toContain('最多')
    expect(lesson.choices.B24.ask.en).toMatch(/two different/i)
  })

  it('keeps personal work separate from the lesson plan and retired teacher list', async () => {
    const model = await load('room/model.mjs')
    const { emptyAttempt, readPractice } = await load('week-one/src/study-progress.js')
    const questions = primaryQuestions.en.questions
    const attempts = questions.map(q => emptyAttempt(q))
    attempts[0].values = { star: 'yes' }
    const saved = { attempts, selected: 0, seenBack: false, needsStart: false }
    const plan = model.lessonAt(lesson, 'B15')
    expect(plan.code).toBe('B15')
    expect(plan.ask).toEqual(lesson.choices.B15.ask)
    expect(lesson.code).toBe('B01')
    expect(model.prepTime('?tour=1')).toBe(0)
    expect(model.prepTime('?prepare=10')).toBe(10)
    expect(readPractice(saved, questions, check)).toEqual(saved)
    expect(() => readPractice({ format: 'DD365-Response' }, questions, check)).toThrow('Invalid work')
    for (const key of ['card', 'readCard', 'mergeCards']) expect(model).not.toHaveProperty(key)
  })
})
