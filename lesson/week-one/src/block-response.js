import { $, $$, esc, icon, on } from './dom.js'
import { twistTexts } from './twist-words.js'
import { checkPractice, inspectPractice } from './block-practice.js'
import { sides } from '../../first-five/src/solid.js'

export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key])
const binary = {
  star: ['yes', 'no'],
  colours: ['different', 'same'],
  moved: ['yes', 'no'],
  changed: ['different', 'same'],
}
const unitOptions = ['cm', 'cm²', 'cm³']
const paint = (el, text) => {
  if (el.textContent !== text) el.textContent = text
}

function selectBox(t, values, name, choices, caption, label) {
  return `<select data-field="${name}" aria-label="${esc(label)}">
    <option value="">${esc(name.endsWith('Unit') ? t.unit : t.choose)}</option>
    ${choices.map((key) => `<option value="${key}" ${values[name] === key ? 'selected' : ''}>${esc(caption[key] || key)}</option>`).join('')}</select>`
}

function fields(q, t, values, lang) {
  const rows = q.fields.map((name) => {
    if (name.endsWith('Unit') || sides.includes(name)) return ''
    const label = t.labels[name]
    let control
    if (binary[name]) {
      control = `<div role="group" class="pqBinary" data-field="${name}" aria-label="${esc(label)}">
        ${binary[name].map((key) => `<button type="button" data-w="pqChoice" data-v="${key}" aria-pressed="${values[name] === key}">${esc(t.options[key])}</button>`).join('')}</div>`
    } else if (['first', 'second', 'reason'].includes(name)) {
      const labels = name === 'reason' ? t.options : twistTexts[lang].sides
      const keys = name === 'reason' ? ['one', 'column', 'every'] : Object.keys(labels)
      control = selectBox(t, values, name, keys, labels, label)
    } else {
      const unitKey = name + 'Unit'
      const unit = q.fields.includes(unitKey)
        ? selectBox(t, values, unitKey, unitOptions, {}, label + ' · ' + t.unit)
        : '<span>' + esc(name === 'volume' ? 'cm³' : name === 'turns' ? t.times : t.cubes) + '</span>'
      control = `<div class="pqNumber"><input type="text" inputmode="numeric" autocomplete="off"
        data-field="${name}" aria-label="${esc(label)}" value="${esc(values[name])}" maxlength="10" placeholder="…" />${unit}</div>`
    }
    return `<div class="pqEntry" data-entry="${name}"><span>${esc(label)}</span>${control}</div>`
  })
  return rows.join('')
}

function drawGrid(t, values) {
  const sketch = (
    side,
  ) => `<div><b>${esc(t.labels[side])}</b><div role="group" class="pqDrawGrid" data-field="${side}" aria-label="${esc(t.labels[side])}">
    ${Array.from(
      { length: 4 },
      (
        _,
        i,
      ) => `<button type="button" aria-label="${esc(t.labels[side] + ' · ' + fill(t.tile, { row: 1 + Math.floor(i / 2), column: (i % 2) + 1 }))}"
      data-w="pqDraw" data-v="${i}" aria-pressed="${values[side]?.[i] === '1'}"></button>`,
    ).join('')}</div></div>`
  return `<div class="pqSketch"><strong>${esc(t.drawing)}</strong><div>${sides.map(sketch).join('')}</div></div>`
}

// The two recorded height tables face the same way as the board. Store
// copies, so removing a cube while looking for build 2 cannot edit build 1.
function proofRow(q, t, proofs) {
  const full = (p) => p.every((z) => z === Math.sqrt(p.length))
  const pair =
    q.kind === 'diagonals'
      ? [
          [t.proof1, proofs[0]],
          [t.proof2, proofs[1]],
        ]
      : [
          [t.shortMin, proofs.find((p) => !full(p))],
          [t.shortMax, proofs.find(full)],
        ]
  return pair
    .map(([label, p]) => {
      const n = p && Math.sqrt(p.length)
      const map = p && p.map((_, i) => p[(n - 1 - Math.floor(i / n)) * n + (i % n)])
      return `<div data-recorded="${!!p}">${icon(p ? 'CircleCheck' : 'Circle', 17)}<b>${esc(label)}</b>
      ${p ? `<span class="pqMiniPlan" style="--size:${n}">${map.map((v) => `<i>${v}</i>`).join('')}</span>` : ''}</div>`
    })
    .join('')
}

// This panel deliberately stays mounted while the lesson redraws its 3D
// scene. Typing, keyboard focus and positions in the form survive each edit.
export function responsePanel({ form, live, settle, action, next, changed }) {
  let q,
    t,
    current,
    lang,
    feedback = null,
    prior = null,
    last = false,
    front = false
  const drawProofs = () => {
    if ($('.pqProofs', form)) $('.pqProofs', form).innerHTML = proofRow(q, t, current.proofs)
  }
  function showMessage(result) {
    feedback = result
    const success = result?.status === 'correct'
    const message = $('.pqFeedback', form)
    const field = result?.field
    const warn = result?.status === 'answer' || !!result?.marked
    for (const input of $$('[data-field]', form)) {
      const invalid = warn && input.dataset.field === field
      input.toggleAttribute('data-fix', invalid)
      if (invalid) {
        input.setAttribute('aria-invalid', 'true')
        input.setAttribute('aria-describedby', 'pqFeedback')
      } else {
        input.removeAttribute('aria-invalid')
        input.removeAttribute('aria-describedby')
      }
    }
    form.dataset.state = result?.status || 'ready'
    const check = $('[data-w=pqCheck]', form)
    const help = $('[data-w=pqHint]', form)
    check.hidden = help.hidden = success
    paint($('span', check), current.checked ? t.retry : t.check)
    paint(
      $('span', help),
      result && !result.further && !['checkNow', 'blank', 'whole'].includes(result.hint) ? t.more : t.help,
    )
    const go = $('[data-w=pqNext]', form)
    go.hidden = !success
    const solution = $('.pqReason', form)
    solution.hidden = !(current.done || current.misses >= 2)
    if (solution.hidden) solution.open = false
    message.hidden = !result
    if (!result) {
      message.replaceChildren()
      return
    }
    const header = success
      ? t.pass
      : result.status === 'progress'
        ? t.partial
        : result.status === 'hint'
          ? t.help
          : warn
            ? t.fix
            : t.keep
    const label = field && (t.labels[field] || t.labels[field.replace(/Unit$/, '')] + ' · ' + t.unit)
    const hint = success
      ? t.success[q.kind]
      : result.further
        ? t.further[result.further]
        : fill(t.hints[result.hint], result.params)
    message.innerHTML = `<b>${icon(success || result.status === 'progress' ? 'CircleCheck' : 'Lightbulb', 17)}${esc(header)}${label ? ' · ' + esc(label) : ''}</b><p>${esc(hint)}</p>
      ${result.cell !== undefined ? `<button type="button" data-w="pqLocate">${icon('LocateFixed', 16)}${esc(fill(t.actions.locate, result.params))}</button>` : ''}`
    if (success && (document.activeElement === check || document.activeElement === document.body))
      go.focus({ preventScroll: true })
  }

  function update() {
    if (!q || form.hidden) return
    const s = live()
    const snap = inspectPractice(q, s, current.proofs)
    const moves = s.moves?.length || 0
    const stamp = [s.h.join(''), !!s.cube, moves, s.seenBack].join('/')
    if (prior !== null && prior !== stamp && feedback) showMessage(null)
    prior = stamp
    const step = $('.pqStep', form)
    const ready = !!snap.expected
    const label = ready
      ? {
          spin: t.backSeen,
          path: t.pathSeen,
          stickers: t.tested,
          measure: t.measure,
          steps: t.ready,
          bridge: t.ready,
        }[q.kind] || t.matched
      : t.guide[snap.hint] || t.guide[q.kind] || t.model
    if (step.dataset.ready !== String(ready)) {
      step.dataset.ready = String(ready)
      $('i', step).innerHTML = icon(ready ? 'CircleCheck' : 'Box', 18)
    }
    paint($('span', step), label)
    const doIt = $('button', step)
    const act = s.playing
      ? 'pause'
      : ready && q.kind === 'measure'
        ? front
          ? 'home'
          : 'front'
        : snap.action === 'locate'
          ? ''
          : snap.action
    doIt.hidden = !act
    if (act) {
      doIt.dataset.v = act
      paint(doIt, t.actions[act])
    }
    if (s.cube) {
      paint($('#target-title'), t.viewTitle)
      paint($('#matches'), moves ? fill(t.turns, { n: moves }) : t.noTurn)
    }
  }

  function submit(help = false) {
    if (!q || !settle()) return
    const s = live()
    let result = checkPractice(q, s, current.values, current.proofs)
    if (help) {
      if (result.status === 'correct' || result.status === 'progress') {
        result = { hint: 'checkNow', params: {} }
      } else if (result.hint === 'blank') {
        const key = result.field
        result.hint = key.endsWith('Unit')
          ? key === 'areaUnit'
            ? 'squareUnit'
            : 'cubeUnit'
          : key === 'volume' && q.kind === 'steps'
            ? 'stairVolume'
            : key === 'volume' && q.kind === 'bridge'
              ? 'bridgeVolume'
              : key
      }
      result.marked = feedback?.status === 'answer' || feedback?.marked
      if (result.hint !== 'checkNow' && result.hint === feedback?.hint && !feedback.further) {
        const key =
          {
            scale: 'stairVolume',
            topOnly: 'bridgeVolume',
            remaining: 'removed',
            needMax: 'max',
            raise: 'max',
            smallUnit: 'small',
          }[result.hint] || result.hint
        result.further = t.further[key] ? key : q.kind
      }
      result.status = 'hint'
    } else {
      changed()
      current.checked = true
      current.proofs = result.proofs
      if (result.status === 'correct') {
        current.done = true
      } else if (result.status === 'answer' && !['blank', 'whole'].includes(result.hint)) current.misses++
      drawProofs()
    }
    update()
    showMessage(result)
    $('.pqButtons', form).scrollIntoView({ block: 'nearest' })
  }

  function edit(key, value) {
    if (current.values[key] !== value) changed()
    current.values[key] = value
    if (feedback) showMessage(null)
  }

  on(
    {
      pqCheck: () => submit(),
      pqHint: () => submit(true),
      pqNext: () => next(last),
      twistPractice: (act) => {
        if (act === 'front' || act === 'home') front = act === 'front'
        action(act)
        update()
      },
      pqLocate: () => action('locate', feedback?.cell),
      pqChoice: (v, b) => {
        const group = b.parentElement
        for (const btn of $$('button', group)) btn.setAttribute('aria-pressed', String(btn === b))
        edit(group.dataset.field, v)
      },
      pqDraw: (v, b) => {
        const group = b.parentElement
        b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))
        edit(
          group.dataset.field,
          $$('button', group)
            .map((el) => Number(el.getAttribute('aria-pressed') === 'true'))
            .join(''),
        )
      },
      pqReturn: () => action('return'),
    },
    form,
  )
  form.addEventListener('input', (e) => {
    if (e.target.matches('input,select')) edit(e.target.dataset.field, e.target.value)
  })
  form.addEventListener('change', (e) => {
    if (e.target.matches('select') && current.values[e.target.dataset.field] !== e.target.value)
      edit(e.target.dataset.field, e.target.value)
  })
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    submit()
  })
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && e.target.matches('input')) {
      e.preventDefault()
      submit()
    }
  })

  return {
    mount(task, words, session, locale, reason, isLast) {
      const previous = q === task || (q && current === session)
      const lastFeedback = previous ? feedback : null
      q = task
      t = words
      current = session
      last = isLast
      lang = locale
      front = previous && front
      prior = null
      const two = ['diagonals', 'bounds'].includes(q.kind)
      form.hidden = false
      form.lang = locale
      form.setAttribute('aria-label', t.answer)
      form.innerHTML = `<div class="pqStep"><i></i><span></span><button type="button" data-w="twistPractice"></button></div>
        <div class="pqTitle"><strong>${esc(t.answer)}</strong><button type="button" data-w="pqReturn">${icon('ArrowUp', 15)}${esc(t.return)}</button></div>
        ${two ? `<div class="pqRecords"><div class="pqProofs"></div><small>${esc(t.two)}</small></div>` : ''}
        ${q.kind === 'steps' ? drawGrid(t, current.values) : ''}
        <div class="pqFields">${fields(q, t, current.values, lang)}</div>
        <div id="pqFeedback" class="pqFeedback" role="status" aria-live="polite" aria-atomic="true" hidden></div>
        <div class="pqButtons">
          <button type="button" data-w="pqHint">${icon('Lightbulb', 17)}<span>${esc(t.help)}</span></button>
          <button type="button" data-w="pqCheck">${icon('Check', 18)}<span>${esc(t.check)}</span></button>
          <button type="button" data-w="pqNext" hidden>${esc(last ? t.finish : t.next)}${icon('ArrowRight', 18)}</button>
        </div>${reason}`
      drawProofs()
      update()
      // Recheck the restored model so a changed board never inherits a
      // successful verdict from a previous attempt.
      const result = !previous && current.done && checkPractice(q, live(), current.values, current.proofs)
      showMessage(result?.status === 'correct' ? result : lastFeedback)
    },
    update,
    reset() {
      front = false
      showMessage(null)
      update()
    },
    hide() {
      q = current = prior = feedback = null
      form.hidden = true
      form.replaceChildren()
    },
  }
}
