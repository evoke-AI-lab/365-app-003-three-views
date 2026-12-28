import { $, $$, esc, icon, on } from './dom.js'
import { primaryQuestions } from './block-questions.js'
import { responsePanel, fill } from './block-response.js'
import { backVisible } from './block-practice.js'
import { emptyAttempt, readPractice } from './study-progress.js'

const language = () =>
  ($('dd365-bar')?.lang || document.documentElement.lang).startsWith('en') ? 'en' : 'zh-HK'
const number = (n) => String(n).padStart(2, '0')
const link = (url, caption) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(caption)}${icon('ArrowUpRight', 14)}</a>`
const board = (t, q) =>
  q.size ? [q.size, q.size, q.size].join('×') : t.board.replace('{n}', number(q.level))

function prompt(t, q) {
  const plan = q.plan
    ? `<table class="pqMap" aria-label="${esc(t.heights)}"><caption>${esc(t.front)}</caption>
    <tbody>${q.plan.map((row) => '<tr>' + [...row].map((v) => '<td>' + v + '</td>').join('') + '</tr>').join('')}</tbody></table>`
    : ''
  return `<div class="pqPrompt">${plan}<p tabindex="-1">${esc(q.ask)}</p></div>`
}

function reasoning(t, q, label) {
  const refs = q.refs.map((id) => t.sources.find((s) => s.id === id))
  return `<details class="pqReason"><summary>${esc(label)}</summary>
    <p>${esc(q.why)}</p><small>${esc(t.more)}</small>
    ${refs.map((s) => link(s.url, s.name)).join('')}</details>`
}

function exerciseList(t, sessions) {
  return `<p class="pqNote">${esc(t.intro)}</p><small class="pqProgress">${esc(fill(t.coach.progress, { done: sessions.filter((v) => v.done).length }))}</small>
    ${t.questions
      .map(
        (q, i) => `<details class="pqItem">
      <summary><b>${number(i + 1)}</b><strong>${esc(q.title)}</strong><small>${sessions[i].done ? '<span class="pqPassed">' + icon('CircleCheck', 16) + esc(t.coach.done) + '</span>' : esc(q.grade)}</small>${icon('ChevronDown', 16)}</summary>
      <div>${prompt(t, q)}
      <div class="pqGo"><button type="button" data-w="pqTry" data-v="${i}">${esc(t.jump)} · ${esc(board(t, q))}${icon('ArrowRight', 16)}</button><small>${esc(t.restored)}</small></div>
      ${reasoning(t, q, t.solution)}</div>
    </details>`,
      )
      .join('')}`
}

function sourceList(t) {
  const related = (id) =>
    t.questions
      .map((q, i) =>
        q.refs.includes(id)
          ? `<button type="button" data-w="pqTry" data-v="${i}">${icon('BookOpen', 15)}${esc(t.coach.related)} ${number(i + 1)}<span>· ${esc(q.title)}</span></button>`
          : '',
      )
      .join('')
  return `<p class="pqNote">${esc(t.sourceNote)}</p>
    ${t.sources
      .map(
        (s) => `<article class="pqSource">
      ${link(s.url, s.name)}<p>${esc(s.summary)}</p>
      <details class="pqReason"><summary>${esc(t.answer)}</summary><p>${esc(s.answer)}</p>
      ${s.extra ? link(s.extra.url, s.extra.name) : ''}
      </details>
      <div class="pqRelated">${related(s.id)}</div>
      ${s.code ? `<button type="button" data-w="pqModel" data-v="${esc(s.code)}">${esc(t.model)}</button>` : ''}
    </article>`,
      )
      .join('')}
    <article class="pqSource">${link(t.urls.edb, t.course)}<p>${esc(t.note)}</p></article>`
}

export function questionBank(api, starter, camera) {
  const frame = $('.frame')
  const questions = primaryQuestions.en.questions
  let sessions = questions.map(emptyAttempt)
  const heading = document.createElement('h2')
  heading.hidden = true
  heading.className = 'primaryHeading'
  $('#task').after(heading)
  const library = document.createElement('button')
  library.type = 'button'
  library.className = 'pqLibrary'
  library.dataset.w = 'pqLibrary'
  library.setAttribute('aria-haspopup', 'dialog')
  $('.groundLine').append(library)
  const pages = document.createElement('nav')
  pages.className = 'pqPages'
  pages.hidden = true
  $('.blockhead').append(pages)
  const cue = document.createElement('section')
  cue.className = 'primaryCue'
  cue.hidden = true
  $('.blockhead').after(cue)
  const form = document.createElement('form')
  form.className = 'pqPractice'
  form.hidden = true
  form.autocomplete = 'off'
  $('.target').append(form)
  const ruler = document.createElement('div')
  ruler.hidden = true
  ruler.className = 'pqRuler'
  ruler.setAttribute('aria-hidden', 'true')
  $('.blockstage').append(ruler)
  let selected = null
  let needsStart = false
  let preparing = false
  let seenBack = false
  let reopen = false
  const task = () => primaryQuestions[language()].questions[selected]
  // Only change the underlying board's labels while a question is open.
  // The ordinary challenges resume in their original language on exit.
  function labelBoard(lang) {
    const words = primaryQuestions[lang || 'zh-HK'].coach.board
    frame.toggleAttribute('data-dd365-follow-language', !!lang)
    for (const [key, label] of Object.entries(words.buttons)) {
      const button = $('[data-do="' + key + '"],[data-w="' + key + '"]', frame)
      const caption = $('span', button)
      if (caption) caption.textContent = label
      if (button.title) button.title = label
      button.setAttribute('aria-label', label)
    }
    $$('.target .legend span', frame).forEach((el, i) => {
      el.textContent = words.legend[i]
    })
    $('.blocktotal', frame).lastChild.textContent = ' ' + words.cubes
    $('.blockfoot > span', frame).lastChild.textContent = ' ' + words.base
    api.setBoardLabels(lang === 'en' ? words : undefined)
  }
  function labelLibrary() {
    const lang = language()
    const t = primaryQuestions[lang]
    const position =
      selected === null ? '' : ' · ' + number(selected + 1) + ' / ' + number(t.questions.length)
    if (library.lang === lang && library.dataset.at === position) return
    library.lang = lang
    library.dataset.at = position
    library.innerHTML = icon('BookOpen', 16) + '<span>' + esc(t.heading + position) + '</span>'
    library.setAttribute('aria-label', t.heading + position)
    pages.hidden = selected === null
    if (selected === null) return
    pages.lang = lang
    pages.setAttribute('aria-label', t.heading)
    pages.innerHTML = [-1, 1]
      .map((delta, i) => {
        const next = selected + delta
        const label = i ? t.coach.next : t.coach.prev
        return `<button type="button" data-w="pqPage" data-v="${next}" class="sq" aria-label="${esc(label)}" title="${esc(label)}" ${t.questions[next] ? '' : 'disabled'}>${icon(i ? 'ChevronRight' : 'ChevronLeft')}</button>`
      })
      .join('')
  }
  function openList() {
    reopen = true
    $('[data-do=levels]').click()
  }
  library.onclick = openList
  on({ pqPage: (v) => start(+v) }, pages)
  function live() {
    const s = api.read()
    const h = task()?.kind === 'diagonals' && s.cubeSize !== 2 ? [] : s.h
    return { h, seenBack, ...starter.activity }
  }
  function goToModel() {
    const focus =
      $('#matrix:not([hidden]) .selected') ||
      ($('#solid').dataset.mode === 'gl' ? $('.realBlocks') : $('#solid'))
    focus?.focus({ preventScroll: true })
    $('.playbox').scrollIntoView({ block: 'nearest' })
  }
  function action(act, cell) {
    if (act === 'locate' && Number.isInteger(cell)) api.choose(cell)
    if (act === 'restore') $('[data-do=restart]').click()
    if (act === 'undo') $('[data-w=twistTurn]').click()
    if (act === 'back') camera.look(180, 24)
    if (act === 'front') camera.look(0, 0)
    if (act === 'home') $('[data-do=origin]').click()
    if (act === 'right' || act === 'middle') starter.demonstrate()
    if (act === 'auto') $('[data-w=twistAuto]').click()
    if (act === 'pause') starter.pause()
    if (act === 'shadows') starter.leave(true)
    if (['locate', 'return', 'shadows'].includes(act) || matchMedia('(max-width:760px)').matches) goToModel()
  }
  const panel = responsePanel({
    form,
    live,
    settle: starter.settle,
    changed: api.changed,
    action,
    next: (last) => (last ? openList() : start(selected + 1)),
  })
  starter.onActivity(() => {
    if (!preparing && selected !== null) panel.update()
  })
  function observe(angle, tilt) {
    if (selected === null || preparing) return
    if (selected === 0 && !seenBack && !starter.moves && backVisible(angle, tilt)) {
      seenBack = true
      api.changed()
      panel.update()
    }
    if (selected !== 3) return
    ruler.hidden =
      !starter.model ||
      Math.cos((angle * Math.PI) / 180) < 0.55 ||
      Math.abs(tilt) > 60 ||
      !!$('.blockstage[data-turning]')
    if (ruler.hidden) return
    const z = tilt > 0 ? -1 : 1
    const [x, y] = camera.project(-1, 2, z)
    const [u, v] = camera.project(1, 2, z)
    ruler.style.width = Math.hypot(u - x, v - y) + 'px'
    ruler.style.transform = `translate(${x}px,${y}px) rotate(${Math.atan2(v - y, u - x)}rad) translateY(-100%)`
  }

  function prepareCube(size, reset = false) {
    // In the canvas fallback, restoring the view immediately repaints the old
    // size before switching to the requested one. Keep the question through
    // that intermediate frame.
    preparing = true
    try {
      starter.prepare(size)
      if (reset) starter.restart()
    } finally {
      preparing = false
    }
  }

  function clear() {
    selected = null
    labelLibrary()
    needsStart = false
    delete frame.dataset.primary
    ruler.hidden = true
    panel.hide()
    labelBoard(null)
    heading.hidden = true
    $('#task').hidden = false
    starter.setTip('', true)
    cue.hidden = true
    cue.replaceChildren()
  }

  function pin() {
    const t = primaryQuestions[language()]
    const q = t.questions[selected]
    labelLibrary()
    frame.dataset.primary = q.kind
    labelBoard(language())
    heading.textContent = q.title
    heading.lang = language()
    heading.hidden = false
    $('#task').hidden = true
    if (q.kind === 'measure') ruler.textContent = q.side + ' cm'
    starter.setTip(q.tip)
    cue.lang = language()
    cue.setAttribute('aria-label', t.heading)
    cue.hidden = false
    cue.innerHTML = `<span>${number(selected + 1)}</span><div>${prompt(t, q)}
      ${needsStart ? '<small>' + esc(t.reset) + '</small>' : ''}
      <button type="button" data-w="pqJump">${esc(t.coach.jump)}${icon('ArrowRight', 15)}</button></div>
      <button type="button" data-w="pqHide" aria-label="${esc(t.close)}" title="${esc(t.close)}">${icon('X', 17)}</button>`
    panel.mount(
      q,
      t.coach,
      sessions[selected],
      language(),
      reasoning(t, q, t.solution),
      selected === t.questions.length - 1,
    )
  }
  on(
    {
      pqHide: () => {
        clear()
        goToModel()
      },
      pqJump: () => {
        form.scrollIntoView({ block: 'nearest' })
        $('button:not([hidden]), input, select', form)?.focus({ preventScroll: true })
      },
    },
    cue,
  )

  async function start(i) {
    const q = primaryQuestions[language()].questions[i]
    if (!q) return
    starter.settle()
    const state = api.read()
    if (state.studio || (state.index !== q.level - 1 && !(q.size && state.cubeSize))) {
      await api.open(q.level - 1)
      if (api.read().studio) return // The author declined to leave a draft.
    }
    if (selected !== null) clear()
    if (api.read().matrix) $('[data-do=space]').click()
    if (q.size && !(q.kind === 'diagonals' && api.read().cubeSize === 2 && api.read().resized))
      prepareCube(q.size)
    if (q.size && starter.model) $('[data-do=origin]').click()
    selected = i
    needsStart = !!q.size && !starter.model && (q.kind !== 'diagonals' || api.read().cubeSize !== 2)
    pin()
    $('p', cue).focus({ preventScroll: true })
    $('.blockhead').scrollIntoView({ block: 'nearest' })
  }

  api.onPuzzles((dialog) => {
    const sheet = $('.sheet', dialog)
    const t = primaryQuestions[language()]
    const bank = document.createElement('details')
    bank.lang = language()
    bank.className = 'primaryBank'
    bank.innerHTML = `<summary>${icon('BookOpen', 20)}<strong>${esc(t.heading)}</strong>
      <small>${esc(t.short)}</small>${icon('ChevronDown', 18)}</summary>
      <div class="pqTabs" role="group" aria-label="${esc(t.heading)}">
        <button type="button" data-w="pqTab" data-v="tasks">${esc(t.practice)} · ${t.questions.length}</button>
        <button type="button" data-w="pqTab" data-v="sources">${esc(t.sourceTab)}</button>
      </div>
      <div data-list="tasks">${exerciseList(t, sessions)}</div>
      <div data-list="sources">${sourceList(t)}</div>`
    sheet.prepend(bank)
    bank.open = reopen
    reopen = false
    function select(group) {
      for (const btn of bank.querySelectorAll('[data-w=pqTab]'))
        btn.setAttribute('aria-pressed', String(btn.dataset.v === group))
      for (const list of bank.querySelectorAll('[data-list]')) list.hidden = list.dataset.list !== group
      sheet.scrollTop = 0
    }
    select('tasks')
    on(
      {
        pqTab: select,
        pqTry: (i) => {
          dialog.close()
          return start(+i)
        },
        pqModel: (code) => {
          dialog.close()
          return api.code(code)
        },
      },
      bank,
    )
  })
  return {
    observe,
    snapshot() {
      return { attempts: sessions, selected, seenBack, needsStart }
    },
    prepareRestore(data, size, index) {
      const next = data ? readPractice(data, questions, api.check) : null
      if (next?.selected != null) {
        const q = questions[next.selected]
        api.check(q.size ? !!size && (q.size === size || next.needsStart) : q.level - 1 === index)
      }
      return (suspended = false) => {
        if (selected !== null) clear()
        sessions = next?.attempts || questions.map(emptyAttempt)
        selected = suspended ? null : next?.selected ?? null
        needsStart = !suspended && !!next?.needsStart
        seenBack = !!next?.seenBack
        if (selected !== null) pin()
        else labelLibrary()
      }
    },
    update(s) {
      labelLibrary()
      if (selected === null || preparing) return
      const q = primaryQuestions[language()].questions[selected]
      const onTarget =
        q.kind === 'diagonals'
          ? s.cubeSize === 2 || (needsStart && s.cubeSize && !starter.model)
          : q.size
            ? (s.cubeSize === q.size && s.target.n === q.size) || (needsStart && s.cubeSize && !starter.model)
            : s.index === q.level - 1
      if (s.studio || !onTarget) clear()
      else {
        if (!starter.model) ruler.hidden = true
        if (cue.lang !== language()) pin()
        else panel.update()
      }
    },
    restart() {
      if (selected === null) return
      const q = primaryQuestions[language()].questions[selected]
      if (selected === 0) seenBack = false
      panel.reset()
      if (!q.size || (q.kind === 'diagonals' && !needsStart)) return
      if (api.read().matrix) $('[data-do=space]').click()
      if (!starter.model) prepareCube(q.size, true)
      if (needsStart) {
        needsStart = false
        pin()
      }
    },
  }
}
