import { $, $$, esc, icon, on, panel } from './dom.js'
import { resizeStack, resizeTarget } from '../../first-five/src/solid.js'
import { groundTexts } from './ground-words.js'

const language = () =>
  ($('dd365-bar')?.lang || document.documentElement.lang).startsWith('en') ? 'en' : 'zh-HK'
const sizeName = (n) => n + '×' + n

// Each preview is a top view with the front row at the bottom, exactly
// like the editable height table. No placement is inferred from the camera.
function tile(n, stack, current, blocked, t) {
  const cells = Array.from({ length: n * n }, (_, i) => {
    const k = (n - 1 - Math.floor(i / n)) * n + (i % n)
    return stack?.[k] ? '<i class="filled"></i>' : '<i></i>'
  })
  const caption = t.cells.replace('{n}', n * n)
  const label = [sizeName(n), caption, current ? t.chosen : '', blocked].filter(Boolean).join(' · ')
  return `<button type="button" data-w="groundSize" data-v="${n}" aria-label="${esc(label)}"
    aria-current="${current}" ${blocked ? 'disabled' : ''}>
    <span class="groundMap" aria-hidden="true" style="--side:${n}">${cells.join('')}</span>
    <strong>${sizeName(n)}</strong><small>${esc(caption)}</small></button>`
}

export function groundPicker(api, starter) {
  const row = document.createElement('div')
  row.className = 'groundLine'
  const category = $('#category')
  category.before(row)
  row.append(category)
  const trigger = document.createElement('button')
  trigger.type = 'button'
  trigger.className = 'groundButton'
  trigger.dataset.w = 'ground'
  trigger.setAttribute('aria-haspopup', 'dialog')
  trigger.innerHTML = icon('Grid3X3', 16) + '<span></span>' + icon('ChevronDown', 15)
  row.append(trigger)
  function update(s) {
    const lang = language()
    const t = groundTexts[lang]
    const n = s.target.n
    if (s.studio && category.textContent !== t.free) category.textContent = t.free
    if (trigger.lang === lang && trigger.dataset.n === String(n)) return
    trigger.lang = lang
    trigger.dataset.n = n
    trigger.title = t.title
    $('span', trigger).textContent = t.board + ' ' + sizeName(n)
  }
  trigger.onclick = () => {
    starter.pause()
    const s = api.read()
    const t = groundTexts[language()]
    let free = s.studio
    const mode = s.studio
      ? ''
      : `<div class="groundMode" role="group" aria-label="${esc(t.title)}">
      <button type="button" data-w="groundMode" data-v="keep">${esc(t.keep)}</button>
      <button type="button" data-w="groundMode" data-v="free">${esc(t.free)}</button></div>`
    const dialog = panel(
      t.title,
      `${mode}<p class="groundHelp" aria-live="polite"></p>
      <div class="groundChoices"></div>
      <p class="groundAnchor">${esc(t.anchor)}${starter.model ? ' ' + esc(t.cube) : ''}</p>
      <p class="groundWarning"></p>`,
      'groundPanel',
    )
    dialog.lang = language()
    const dismiss = $('[data-w=wDismiss]', dialog)
    dismiss.title = t.close
    dismiss.setAttribute('aria-label', t.close)
    function show() {
      for (const el of $$('[data-w=groundMode]', dialog))
        el.setAttribute('aria-pressed', String(free === (el.dataset.v === 'free')))
      $('.groundHelp', dialog).textContent = free ? t.draft + (s.studio ? '' : ' ' + t.copy) : t.target
      const warnings = new Set()
      $('.groundChoices', dialog).innerHTML = [2, 3, 4, 5]
        .map((n) => {
          const stack = resizeStack(s.h, n)
          const blocked =
            !free && (n < s.minGround || !resizeTarget(s.target, n)) ? t.required : !stack ? t.occupied : ''
          if (blocked) warnings.add(blocked)
          return tile(n, stack, n === s.target.n, blocked, t)
        })
        .join('')
      $('.groundWarning', dialog).textContent = [...warnings].join(' ')
    }
    show()
    on(
      {
        groundMode: (v) => {
          free = v === 'free'
          show()
        },
        groundSize: (v) => {
          const n = Number(v)
          if (n !== s.target.n || (free && !s.studio)) {
            starter.leave()
            if (!api.resizeGround(n, free)) return
          }
          dialog.close()
        },
      },
      dialog,
    )
  }
  return { update }
}
