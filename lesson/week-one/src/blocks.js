import { $, $$, on, btn, icon, panel, reduced, dl, clamp } from './dom.js'
import { keyFor, fromKey, along, dots, impact, names, pos, label, hasCell } from './stack-proof.js'
import { proof, compareStacks } from './stack-teach.js'
import { twistStarter } from './twist.js'
import { questionBank } from './block-bank.js'
import { groundPicker } from './ground.js'
import { blockScene } from './block-model.js'
import { slide } from './graphics.js'
import { views, sides, total, decode, encode, satisfied } from '../../first-five/src/solid.js'
export function extend(lab) {
  const api = lab.stackingTable(),
    base = $('#solid'),
    stage = $('.blockstage')
  const tray = document.createElement('div')
  tray.className = 'modelHolder'
  tray.innerHTML = `<canvas class="realBlocks" tabindex="0" aria-label="立體積木，拖動旋轉，點選積木柱。用方向鍵選擇位置，加減鍵改變高度。"></canvas><canvas class="modelInk" aria-hidden="true"></canvas>`
  base.after(tray)
  const train = document.createElement('div')
  train.className = 'rayBar'
  $('#projections').after(train)
  const duel=document.createElement('div')
  duel.className='compareStacks'
  duel.innerHTML=btn('compareStacks','六塊和八塊的投影相同嗎？','Boxes','ghost')
  $('#projections').after(duel)
  const b = document.createElement('div')
  b.className = 'proofWrap'
  b.innerHTML = btn('proof', '為甚麼不能再少？', 'Lightbulb', 'ghost')
  $('#solutions').after(b)
  $('.board-tools .segments').insertAdjacentHTML('beforeend', btn('spread', '拆層', 'Layers3', 'ghost'))
  $('.board-tools .line').insertAdjacentHTML(
    'afterbegin',
    btn('cubepng', '儲存此視角', 'Camera', 'only ghost'),
  )
  const bar = document.createElement('div')
  bar.className = 'rayRead'
  stage.after(bar)
  const gl = $('.realBlocks'),
    over = $('.modelInk')
  let snap = api.read(),
    draftHash = location.hash,
    ray = null,
    angle = 34,
    tilt = 29,
    spacing = 0,
    expanded = false
  let raf = 0,
    moving = null,
    start = 0,
    prevKey = '',
    engine,
    live = false
  const starter = twistStarter(api, {
    paint: () => (live ? refresh() : api.draw(starter.model)),
    project: (x, y, z) => (live ? engine.project(x, y, z) : api.project(x, y, z)),
    spinView: (degrees) => {
      moving = null
      if (live) angle = (angle + degrees) % 360
      else api.spinView(degrees)
    },
    freezeView: () => {
      moving = null
      // A fast second swipe may arrive before the snap's final frame.
      if (live && raf) {
        cancelAnimationFrame(raf)
        render()
      }
    },
    resetView: () => {
      moving = ray = null
      expanded = false
      angle = 34
      tilt = 29
      spacing = start = 0
      if (!live) $('[data-do=origin]').click()
    },
    sync: () => sync(false),
  })
  const ground = groundPicker(api, starter)
  const questions = questionBank(api, starter, {
    look: (a, p) => live ? orbit(a,p) : api.lookAt(a,p),
    project: (x,y,z) => live ? engine.project(x,y,z) : api.project(x,y,z),
  })
  api.onView(questions.observe)
  api.study({
    settle: starter.settle,
    save() {
      return { version: 1, twists: starter.snapshot(), practice: questions.snapshot() }
    },
    prepare(data, lesson, row) {
      if (data !== undefined) api.check(data?.version === 1 && data.twists && data.practice)
      const size = row.studio ? 0 : lesson.cubeSize || (lesson.index === 0 ? 2 : 0)
      const restoreTwists = starter.prepareRestore(data?.twists, size, row)
      const restorePractice = questions.prepareRestore(data?.practice, size, row.studio ? -1 : lesson.index)
      return (suspended = false) => {
        restoreTwists(suspended)
        restorePractice(suspended)
        sync()
        if (suspended && data) {
          // Keep the restored attempts available to other questions while the
          // author edits. Resume the original panel only on an explicit return.
          const { active, linked } = data.twists
          const { selected, needsStart } = data.practice
          return {
            version: 1,
            twists: { ...starter.snapshot(), active, linked },
            practice: { ...questions.snapshot(), selected, needsStart },
          }
        }
      }
    },
  })
  try {
    engine = blockScene(gl, over, (ok) => {
      live = ok
      sync()
    })
    live = !!engine
  } catch {
    live = false
  }
  function render() {
    raf = 0
    if (!live || snap.matrix) return
    if (moving) {
      const f = reduced() ? 1 : clamp((performance.now() - moving.start) / 490, 0, 1),
        t = f * f * (3 - 2 * f)
      ;[angle, tilt, spacing] = moving.from.map((v, i) => v + (moving.to[i] - v) * t)
      if (f === 1) moving = null
    }
    const jump = start && !reduced() ? Math.max(0, 1 - (performance.now() - start) / 300) ** 2 : 0
    engine.paint({ ...snap, angle, tilt, spacing, ray, jump, twist: starter.model })
    if (starter.model) questions.observe(angle,tilt)
    if (jump || moving) refresh()
  }
  function refresh() {
    if (!raf) raf = requestAnimationFrame(render)
  }
  function orbit(a = 34, p = 29, s = 0) {
    const end = angle + (((((a - angle) % 360) + 540) % 360) - 180)
    moving = { from: [angle, tilt, spacing], to: [end, p, s], start: performance.now() }
    refresh()
  }
  function recall() {
    ray = null
    expanded = false
    orbit()
  }
  function selectRay(id, look = false) {
    const q = fromKey(id)
    if (ray && id === keyFor(ray) && !look) {
      recall()
      sync(false)
      return
    }
    ray = q
    const l = along(snap.h, q)
    if (l.length && !l.some(([k]) => k === snap.selection)) api.choose(l[0][0])
    if (snap.matrix && live) $('[data-do=space]').click()
    expanded = !look
    if (live)
      orbit(
        ...(look
          ? { front: [0, 0, 0], right: [90, 0, 0], top: [0, 89.995, 0] }[q.side]
          : q.side === 'front'
            ? [49, 26, 0.6]
            : q.side === 'right'
              ? [30, 24, 0.6]
              : [30, 18, 0.86]),
      )
    sync(false)
  }
  function cells(redraw) {
    const { h, selection: k, target } = snap
    const n = target.n,
      candidates = dots(h, k)
    const height = Math.max(1, ...h, ...target.front)
    const root = $('#projections')
    for (const [i, node] of $$('.projection', root).entries()) {
      const side = sides[i],
        top = side === 'top',
        H = top ? n : height
      node.dataset.facing = side
      const m = $('.miniGrid', node)
      if (redraw) {
        m.setAttribute('role', 'group')
        const title = $('b', node)
        title.setAttribute('role', 'button')
        title.setAttribute('tabindex', '0')
        title.dataset.w = 'face'
        title.dataset.v = side
        const name = snap.labels?.[side] || names[side]
        title.title = snap.labels ? snap.labels.enlarge.replace('{side}',name.toLowerCase()) : '放大' + name + '，再選一格'
        title.setAttribute('aria-label', title.title)
        title.innerHTML = name + icon('Maximize2', 13)
      }
      $$('i', node).forEach((d, j) => {
        const t = { side, x: j % n, z: H - Math.floor(j / n) },
          key = keyFor(t)
        const off = ray && key === keyFor(ray),
          mark = candidates.some((a) => keyFor(a) === key)
        if (redraw) {
          d.dataset.w = 'ray'
          d.dataset.v = key
          d.setAttribute('role', 'button')
          const targets = along(h, t).length
          d.title =
            label(t) +
            '，' +
            (hasCell(target, t) ? '目標有積木' : '目標空白') +
            '，現時沿線 ' +
            targets +
            ' 塊'
          d.setAttribute('aria-label', d.title)
        }
        d.tabIndex =
          off || (!ray && (mark || (!candidates[i].z && j === 0))) || (ray && ray.side !== side && j === 0)
            ? 0
            : -1
        d.setAttribute('aria-pressed', String(!!off))
        d.classList.toggle('inspect', !!off)
        d.classList.toggle('tracked', !ray && mark && !!h[k])
      })
    }
  }
  function sync(reset = true) {
    const old = snap
    snap = api.read()
    // Several fragment changes can queue before the first one is handled.
    // The draft belongs to the address where editing began.
    if (snap.studio && !old.studio) draftHash = location.hash
    stage.dataset.exercise=snap.index>=0&&!snap.studio&&!snap.resized?'B'+String(snap.index+1).padStart(2,'0'):'B01'
    duel.hidden=snap.studio||snap.index!==0||snap.target.n!==2
    const { h, selection: k, target, matrix, studio } = snap,
      n = target.n
    const key = [snap.index, studio, n, studio ? '' : encode(target)].join(',')
    if (key !== prevKey)
      b.innerHTML = btn(
        'proof',
        snap.objective === 'max' ? '為甚麼不能再多？' : '為甚麼不能再少？',
        'Lightbulb',
        'ghost',
      )
    if (prevKey && key !== prevKey) recall()
    if (!old.matrix && matrix) recall()
    if (ray && ray.side !== 'top' && ray.z > Math.max(1, ...h, ...target.front)) recall()
    if (old.h.length === h.length && h[k] === old.h[k] + 1 && old.selection === k) start = performance.now()
    prevKey = key
    tray.hidden = !live || matrix
    base.dataset.mode = live ? 'gl' : 'soft'
    base.tabIndex = live ? -1 : 0
    $('.playbox').classList.toggle('matrixMode', matrix)
    $('.playbox').classList.toggle('inspectMode', !!ray)
    for (const q of ['spread', 'cubepng']) $('[data-w=' + q + ']').hidden = !live || matrix
    $('[data-w=spread]').setAttribute('aria-pressed', String(expanded))
    b.hidden = studio
    cells(reset)
    if (!studio && snap.index === 0) {
      const qty = total(h),
        ok = satisfied(h, target)
      $('#task').textContent = !ok
        ? '先砌出符合三幅投影圖的立體。'
        : qty === 8
          ? '移除一塊，三幅圖都不變嗎？'
          : qty === 7
            ? '還能移除哪一塊？'
            : '保持三幅圖不變，五塊夠嗎？'
      if (!ok && qty < 6 && qty > 0) $('#result').textContent = '看看哪個方向少了一格。'
    }
    const fromCube = starter.update(snap)
    questions.update(snap)
    ground.update(snap)
    if (!starter.model && tilt < 0) {
      tilt = 29
      if (moving) moving.from[1] = tilt
    }
    if (!live) api.draw(starter.model)
    const cube = pos(k, n)
    const picked = pos(k, n) + ' · ' + h[k] + ' 層'
    const sel = h[k] ? cube + ' 最上方的積木投影在三個圓圈內。' : '選一格投影，看看哪些積木在同一直線上。'
    bar.hidden = !ray
    train.hidden = false
    if (ray) {
      const l = along(h, ray)
      const unique = ray.side === 'top'
      const keys = l.map(([k, j]) => pos(k, n) + (unique ? ' 第 ' + j + ' 層' : ''))
      const alt =
        l.length > 1
          ? unique
            ? '移開最上方的一塊，下方仍有積木。'
            : '移開前方的一塊，這一格仍有積木。'
          : l.length === 1
            ? '只有一塊積木擋住這一格。'
            : hasCell(target, ray)
              ? '目標圖有積木，目前這一格仍空着。'
              : '這一格應該留空。'
      const order = !l.length ? '空' : unique ? pos(l[0][0], n) + ' 共 ' + l.length + ' 層' : keys.join(' → ')
      train.innerHTML = `<b>${label(ray)}</b><span>${order}</span><p>${alt}</p>`
      bar.innerHTML = `<div><b>${label(ray)}</b><small>${order}</small></div><div class="wline">${live ? btn('rayAlign', '沿線看', 'ScanEye', 'ghost') : ''}${btn('clearRay', '退出透視', 'X', 'only ghost')}</div>`
      if (!live) train.innerHTML += btn('clearRay', '返回', 'X', 'ghost')
    } else if (fromCube) train.textContent = fromCube
    else train.innerHTML = `<span>${sel}點選方格追蹤。</span>`
    if (live && !matrix) refresh()
  }
  on({
    proof: () => proof(snap),
    compareStacks:()=>{starter.pause();compareStacks(snap.target)},
    spread: () => {
      starter.leave()
      expanded = !expanded
      if (ray) ray = null
      orbit(expanded ? 34 : angle, expanded ? 34 : Math.max(tilt, 17), expanded ? 1 : 0)
      sync(false)
    },
    ray: (v) => selectRay(v),
    clearRay: () => {
      recall()
      sync(false)
    },
    rayAlign: () => selectRay(keyFor(ray), true),
    face: (s) => {
      const { h, target } = snap,
        n = target.n,
        mat = $('.projection[data-facing=' + s + '] .miniGrid')
      const d = panel(
        names[s] + '　·　選格追蹤',
        `<div class="bigProj"><div class="bigView" style="--n:${n};--h:${mat.children.length / n}">${$$(
          'i',
          mat,
        )
          .map(
            (el) =>
              `<button data-w="magnify" data-v="${el.dataset.v}" class="${el.className}" aria-label="${el.title}" title="${el.title}"></button>`,
          )
          .join(
            '',
          )}</div><p>${s === 'top' ? '下方是正面。' : s === 'front' ? '由左到右，每列由底數起。' : '由左到右，代表由前至後。'}</p></div><div class="legend"><span>吻合</span><span>欠缺</span><span>多出</span></div>`,
        'projectBox',
        live ? btn('alignFull', '轉到' + names[s] + '望', 'Eye', 'fill') : '',
      )
      on(
        {
          magnify: (v) => {
            d.close()
            ray = null
            selectRay(v)
          },
          alignFull: () => {
            d.close()
            align(s)
          },
        },
        d,
      )
    },
    cubepng: () => photo(),
  })
  function align(s) {
    if (!live) return
    if (snap.matrix) $('[data-do=space]').click()
    ray = null
    expanded = false
    orbit(...{ front: [0, 0, 0], right: [90, 0, 0], top: [0, 89.995, 0] }[s])
    sync(false)
  }
  async function photo() {
    render()
    const { h, selection, target } = snap
    const blob = await slide([gl, over], {
      title: ray ? label(ray) : '三面砌圖　' + target.n + ' × ' + target.n,
      tag: '共 ' + total(h) + ' 塊',
      caption: starter.model
        ? gl.getAttribute('aria-label').split('。')[0]
        : ray
          ? train.innerText.replace(/\s+/g, ' ')
          : '已選位置 ' +
            pos(selection, target.n) +
            '，高 ' +
            h[selection] +
            ' 層。' +
            (expanded ? '拆層圖，空隙只用作展示。' : ''),
      note: '由底疊起，每格最多五塊。',
      background: '#e1eff3',
    })
    dl('三面砌圖-' + total(h) + '塊.png', blob)
  }
  $('#projections').onkeydown = (e) => {
    const el = e.target.closest('[data-w]')
    if (!el) return
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      el.click()
      return
    }
    if (el.dataset.w !== 'ray' || !e.key.startsWith('Arrow')) return
    const arr = $$('i', el.parentElement),
      n = snap.target.n,
      i = arr.indexOf(el)
    const diff = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -n, ArrowDown: n }[e.key]
    const next = arr[i + diff]
    if (next) {
      e.preventDefault()
      next.focus()
    }
  }
  let drag = null
  gl.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    gl.setPointerCapture(e.pointerId)
    moving = null
    drag = { x: e.clientX, y: e.clientY, angle, tilt, slip: false }
    gl.style.cursor = 'grabbing'
  }
  gl.onpointermove = (e) => {
    if (!drag || !e.isPrimary) return
    const x = e.clientX - drag.x,
      y = e.clientY - drag.y
    if (!drag.slip && Math.hypot(x, y) < 5) return
    drag.slip = true
    angle = drag.angle - (x / gl.clientWidth) * 194
    tilt = clamp(drag.tilt + (y / gl.clientHeight) * 105, starter.model ? -89.995 : 0, 89.995)
    refresh()
  }
  gl.onpointercancel = gl.onlostpointercapture = () => {
    gl.style.cursor = 'grab'
    drag = null
  }
  gl.onpointerup = (e) => {
    if (!e.isPrimary || !drag) return
    if (!drag.slip) {
      const r = gl.getBoundingClientRect(),
        idx = engine.hit((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
      if (idx !== undefined) api.choose(idx)
      else if (ray) {
        recall()
        sync(false)
      }
    }
    gl.style.cursor = 'grab'
    drag = null
  }
  gl.onkeydown = (e) => {
    if (e.key.toLowerCase() === 'r') {
      e.preventDefault()
      orbit(angle + 90, tilt, spacing)
      return
    }
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', '+', '-', '=', 'Backspace'].includes(e.key))
      return
    base.dispatchEvent(new KeyboardEvent('keydown', { key: e.key, cancelable: true }))
    e.preventDefault()
  }
  document.addEventListener('click', (e) => {
    const act = e.target.closest('[data-do]')?.dataset.do
    if (act === 'restart') {
      starter.restart()
      questions.restart()
    }
    if (act === 'origin' || act === 'restart') {
      recall()
      sync(false)
    }
  })
  new MutationObserver(() => sync()).observe($('#projections'), { childList: true })
  new ResizeObserver(refresh).observe(stage)
  let deciding = false
  async function launch(event) {
    if (event?.newURL && event.newURL !== location.href) return
    const code = location.hash.slice(1).toUpperCase()
    const numbered = /^B(0[1-9]|1\d|2[0-4])$/.test(code)
    if (!numbered && !decode(code)) return
    // Keep the classroom prompt and the board on the same question. A hash
    // change arrives before the author can decide whether to discard a draft.
    // Rewind just the fragment, then follow the link once on confirmation.
    if (event?.oldURL && api.read().studio) {
      event.stopImmediatePropagation()
      const destination = location.href
      const previous = new URL(destination)
      previous.hash = draftHash
      if (previous.href === destination) return
      history.replaceState(history.state, '', previous.href)
      if (deciding) return
      deciding = true
      try {
        if (await api.leaveDraft()) location.replace(destination)
      } finally {
        deciding = false
      }
      return
    }
    if (numbered) api.open(Number(code.slice(1)) - 1)
    else api.code(code)
  }
  launch()
  sync()
  addEventListener('hashchange', launch, true)
  return {
    getCode: () =>
      snap.studio
        ? ''
        : snap.index === -1 || snap.resized
          ? encode(snap.target)
          : 'B' + String(snap.index + 1).padStart(2, '0'),
  }
}
