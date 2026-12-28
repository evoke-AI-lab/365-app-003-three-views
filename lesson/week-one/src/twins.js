import { $, $$, btn, clamp, icon, on, panel, reduced } from './dom.js'
import { model } from '../../first-five/src/isometric.js'
import { sides, views, same, grid, total } from '../../first-five/src/solid.js'
import { names, pos, label, along, fromKey, keyFor } from './stack-proof.js'
import { blockScene } from './block-model.js'

const poses = { free: [-29, 31], front: [0, 0], right: [90, 0], top: [0, 89.999] }
const labels = ['甲', '乙']
function table(a, n, other) {
  return `<div class="pairMatrix" style="--n:${n}">${Array.from({ length: n }, (_, y) =>
    Array.from({ length: n }, (_, x) => {
      const k = (n - 1 - y) * n + x
      return `<b aria-label="${pos(k, n)}，${a[k]} 層" data-mark="${a[k] > other[k] ? 'over' : a[k] === other[k] ? 'same' : 'under'}">${a[k] || '·'}</b>`
    }).join(''),
  ).join('')}</div>`
}
// Compare projection cells produced by two independently solved stacks. A shared silhouette
// doesn't imply matching support. The two lists give actual occupied positions in eye order.
function vary(pair) {
  const [a, b] = pair.map(views)
  const cols = []
  for (const side of sides) {
    if (!same(a[side], b[side])) throw Error('投影不相同')
    const m = grid(a, side, Math.max(...a.front))
    const cells = m
      .flat()
      .map((v, i) => {
        if (!v) return '<i></i>'
        const ray = { side, x: i % a.n, z: m.length - Math.floor(i / a.n) },
          k = keyFor(ray)
        const str = pair.map((h) => along(h, ray).map(([p, j]) => p + '_' + j))
        const change = !same(...str)
        return `<i data-at="${k}" class="full${change ? ' subtle' : ''}"></i>`
      })
      .join('')
    cols.push(
      `<button type="button" data-w="faceBoth" data-v="${side}" aria-label="${names[side]}，兩幅投影相同，對齊視角"><span class="pairShadow" style="--n:${a.n};--m:${m.length}">${cells}</span><span>${names[side]} ${icon('Check', 16)}</span></button>`,
    )
  }
  return cols.join('')
}
export function twins(D, count) {
  const first = D.samples(D.min, 2)
  const a = first[0],
    b = D.samples(D.max, 1)[0]
  const even = D.rows.find(([n, k]) => n === count && k > 1n) ?? D.rows.find(([, k]) => k > 1n)
  const fixed = even && D.samples(even[0], 2)
  if (same(a, b) && !fixed) return
  const choices = []
  if (!same(a, b)) choices.push([[a, b], '最少和最多'])
  if (fixed) choices.push([fixed, '同樣 ' + even[0] + ' 塊'])
  const mix = count !== D.min && count !== D.max && D.samples(count, 1)[0]
  if (mix) choices.push([[a, mix], D.min + ' 和 ' + count + ' 塊'])
  let pair,
    n,
    angle = poses.free[0],
    tilt = poses.free[1],
    which = 'free',
    trace = null,
    raf = 0,
    anim = null,
    engine,
    ok = false
  let drag = null,
    ro
  const d = panel(
    '兩種砌法，三面相同嗎？',
    `
 ${choices.length > 1 ? ' <div class="pairTabs">' + choices.map(([, txt], i) => btn('choosePair', txt, '', 'ghost', i)).join('') + '</div>' : ''}
 <div class="pairStages">${labels
   .map(
     (s, i) => `<section><div class="pairHead"><b>${s}</b><strong></strong></div>
 <div class="pairStage"><canvas class="compareStack" tabindex="0" aria-label="模型${s}。拖動或用方向鍵同步旋轉兩個模型"></canvas>${!i ? '<canvas class="pairEngine" aria-hidden="true"></canvas>' : ''}</div>
 <div class="pairBase"></div></section>`,
   )
   .join('')}</div>
 <div class="pairStatus" aria-live="polite"></div>
 <div class="pairViews"></div>
 <div class="pairEnd">${btn('faceBoth', '立體', 'Boxes', '', 'free')}${btn('traceBoth', '追同一格', 'ScanLine')}${$('dd365-bar')?btn('pairRecord','放入我的回答','Pencil','fill'):''}</div>`,
    'twinLab',
    '',
    () => {
      ro?.disconnect()
      cancelAnimationFrame(raf)
      engine?.dispose()
    },
  )
  const stages = $$('.compareStack', d),
    source = $('.pairEngine', d),
    ink = document.createElement('canvas')
  const announce = $('.pairStatus', d)
  try {
    engine = blockScene(source, ink, (isOK) => {
      ok = isOK
      refresh()
    })
    ok = !!engine
  } catch {
    ok = false
  }
  const pressed = (k, v) => {
    for (const b of $$('[data-w=' + k + ']', d)) b.setAttribute('aria-pressed', String(b.dataset.v === String(v)))
  }
  function rows() {
    for (const [i, box] of $$('.pairStages section', d).entries()) {
      $('.pairHead strong', box).textContent = total(pair[i]) + ' 塊'
      const coords = trace && along(pair[i], trace)
      const tag = trace
        ? trace.side === 'top'
          ? pos(coords[0][0], n) + ' 有 ' + coords.length + ' 層'
          : coords.map(([k]) => pos(k, n)).join(' → ')
        : '高度表'
      $('.pairBase', box).innerHTML = `${table(pair[i], n, pair[1 - i])}<span>${tag}</span>`
    }
    announce.innerHTML = trace
      ? `<b>${label(trace)}</b>　兩邊都能遮擋，位置有何不同？`
      : which === 'free'
        ? '<i></i> 金色代表另一邊沒有的積木。拖動可同步旋轉。'
        : `<b>${names[which]}的輪廓相同</b>　只看是否有積木，不考慮顏色和深度。`
    for (const cell of $$('[data-at]', d))
      cell.classList.toggle('lit', !!trace && cell.dataset.at === keyFor(trace))
    $('[data-w=traceBoth] span', d).textContent = trace ? '追下一格' : '追同一格'
    pressed('faceBoth', which)
  }
  function render(now) {
    raf = 0
    if (!d.open) return
    if (anim) {
      const r = reduced() ? 1 : clamp((now - anim.t) / 530, 0, 1),
        f = r * r * (3 - 2 * r)
      angle = anim.a + (anim.end - anim.a) * f
      tilt = anim.p + (anim.up - anim.p) * f
      if (r === 1) anim = null
    }
    const max = Math.max(...pair[0], ...pair[1])
    for (const [i, c] of stages.entries()) {
      const h = pair[i],
        twin = pair[1 - i],
        w = c.clientWidth,
        u = c.clientHeight
      if (!w || !u) continue
      if (ok) {
        engine.paint({ h, twin, selection: -1, angle, tilt, spacing: 0, max, ray: trace })
        if (c.width !== source.width) c.width = source.width
        if (c.height !== source.height) c.height = source.height
        const g = c.getContext('2d')
        g.clearRect(0, 0, c.width, c.height)
        g.drawImage(source, 0, 0)
        if (trace) g.drawImage(ink, 0, 0, c.width, c.height)
      } else {
        c.width = w * 2
        c.height = u * 2
        model(c, h, {
          markers: false,
          level: max,
          angle,
          tilt,
          twin: trace ? null : twin,
          glowCells: trace ? along(h, trace) : null,
        })
      }
    }
    if (anim) refresh()
  }
  function refresh() {
    if (!raf && d.open) raf = requestAnimationFrame(render)
  }
  function aim([a, p]) {
    anim = {
      t: performance.now(),
      a: angle,
      p: tilt,
      end: angle + ((((a - angle) % 360) + 540) % 360) - 180,
      up: p,
    }
    refresh()
  }
  function face(v) {
    which = v
    trace = null
    rows()
    aim(poses[v])
  }
  function choose(i) {
    pair = choices[i][0]
    n = Math.sqrt(pair[0].length)
    $('.pairViews', d).innerHTML = vary(pair)
    pressed('choosePair', i)
    face('free')
  }
  function traceOne() {
    const vary = $$('.pairViews .subtle', d).map((e) => e.dataset.at)
    const order = [
      ...vary.filter((k) => k.startsWith(which + '.')),
      ...vary.filter((k) => !k.startsWith(which + '.')),
    ]
    const ids = trace ? vary : order
    const key = ids[trace ? (ids.indexOf(keyFor(trace)) + 1) % ids.length : 0]
    if (!key) return
    trace = fromKey(key)
    which = 'trace'
    rows()
    aim({ front: [47, 25], right: [33, 31], top: [29, 18] }[trace.side])
  }
  function spin(a, p) {
    angle = a
    tilt = clamp(p, 0, 89.999)
    anim = null
    if (!trace && which !== 'free') {
      which = 'free'
      rows()
    }
    refresh()
  }
  on({ choosePair: choose, faceBoth: face, traceBoth: traceOne, pairRecord:()=>{
    const code=$('.blockstage')?.dataset.exercise||'B01'
    const observations=pair.map((stack,i)=>{
      const through=trace?along(stack,trace).map(([k])=>pos(k,n)):[]
      return labels[i]+'有 '+total(stack)+' 塊'+(through.length?'，'+label(trace)+' 的視線穿過 '+through.length+' 塊':'')
    })
    d.close()
    window.dispatchEvent(new CustomEvent('dd365:add-evidence',{detail:{code,text:observations.join('。')+'。'}}))
  } }, d)
  for (const c of stages) {
    c.onpointerdown = (e) => {
      if (!e.isPrimary) return
      c.setPointerCapture(e.pointerId)
      drag = [e.clientX, e.clientY, angle, tilt]
      anim = null
    }
    c.onpointermove = (e) => {
      if (drag && e.isPrimary)
        spin(drag[2] + (drag[0] - e.clientX) * 0.56, drag[3] + (e.clientY - drag[1]) * 0.46)
    }
    c.onpointercancel = c.onlostpointercapture = c.onpointerup = () => (drag = null)
    c.onkeydown = (e) => {
      const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key]
      if (!step) return
      e.preventDefault()
      spin(angle + step[0], tilt + step[1])
    }
  }
  choose(0)
  ro = new ResizeObserver(refresh)
  ro.observe(stages[0])
}
