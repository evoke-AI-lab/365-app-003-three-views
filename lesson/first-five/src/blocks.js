import {
  frame,
  $,
  $$,
  btn,
  ic,
  onActions,
  tips,
  dialog,
  say,
  touch,
  confirmAction,
  ledger,
  shortcuts,
  saveWork,
  openWork,
  ensure,
  printHTML,
  worksheetHead,
  worksheetName,
  clamp,
  canvas,
} from './ui.js'
import {
  views,
  total,
  same,
  satisfied,
  validStack,
  resizeStack,
  resizeTarget,
  levels,
  decode,
  encode,
  sides,
  words,
  solve,
  grid,
  LIMIT,
} from './solid.js'
import { model, spin } from './isometric.js'
import { challengeCard } from './blocks-card.js'
// icons: Layers3 Box Rotate3D Grid2X2 LibraryBig Lightbulb ArrowUpRight Trophy GalleryHorizontalEnd Dices Link2 Move3d
const instructions = [
  [
    '點一條柱，再加減',
    '黃色代表選取的位置。先在底板或「高度表」選擇一格，再按加號或減號。每格從底層堆疊，最多五層。',
  ],
  [
    '拖動模型轉一轉',
    '正面、右面和上面以底板標示為準，方向不會隨鏡頭改變。上面圖的下方是正面。右面圖從左至右代表從前到後。',
  ],
  ['核對目標', '綠色代表吻合，黃色虛線格表示欠缺積木，斜紋格表示積木過多。轉動模型不會改變答案。'],
  [
    '逐題保存',
    '只要不關閉或重新載入頁面，換題時進度會保留。分別用最少和最多的積木砌出答案，即可獲得獎盃。離開前請在右上角選單另存進度，以便繼續練習。',
  ],
  ['試第二種砌法', '三面吻合時，系統會記下砌法，最多保留最近 60 種。你可以並排比較，也可以用自己砌出的形狀出題。'],
]
frame({
  tools: btn('levels', '選題', 'LibraryBig', 'collapse') + btn('creator', '出題', 'Plus', 'primary collapse'),
  instructions: tips(instructions),
  more:
    btn('save', '儲存本次練習', 'FileDown') +
    btn('load', '繼續上次練習', 'FolderOpen') +
    btn('code', '輸入題碼', 'Link2') +
    '<div class="rule"></div>' +
    btn('student', '列印學生挑戰紙', 'Printer') +
    btn('answer', '列印教師解答', 'Printer') +
    btn('clear', '清空底板', 'Trash2', 'danger'),
  body: `<div class="frame">
 <div class="spread blockhead"><div><p class="eyebrow" id="category"></p><h2 id="task"></h2></div>
 <div class="line">${btn('prev', '上一題', 'ChevronLeft', 'sq')}${btn('next', '下一題', 'ChevronRight', 'sq')}</div></div>
 <div class="workspace"><article class="panel playbox">
 <div class="spread board-tools"><div class="segments">${btn('space', '立體', 'Box')}${btn('matrix', '高度表', 'Grid2X2')}</div><div class="line">${btn('origin', '重設視角', 'Rotate3D', 'sq flat')}${btn('restart', '重新開始', 'RotateCcw', 'sq flat')}</div></div>
 <div class="blockstage"><canvas id="solid" tabindex="0" aria-label="立體積木。方向鍵選擇位置，加減鍵調整高度，按 R 旋轉。"></canvas><div id="matrix" hidden></div>
 <p id="gesture" aria-live="polite"></p></div>
 <div class="board-bottom"><div class="line"><div class="blocktotal"><b id="count"></b> 塊</div><div class="line">
 ${btn('undo', '復原', 'Undo2', 'sq flat')}${btn('redo', '重做', 'Redo2', 'sq flat')}</div></div><div class="line">
 ${btn('less', '移除一塊', 'Minus', 'huge')}${btn('more', '加一塊', 'Plus', 'huge')}</div></div></article>
 <aside class="panel target"><div class="spread"><h3 id="target-title">三面目標</h3><span class="pill" id="matches" aria-live="polite"></span></div>
 <div id="projections"></div><div class="legend"><span>吻合</span><span>欠缺</span><span>多出</span></div>
 <div id="result" aria-live="polite"></div>
 <div id="solutions" class="line"></div></aside></div>
 <div class="spread blockfoot"><button type="button" data-do="code" id="share"></button><span>${ic('Layers3', 16)} 只能從底層疊起，每格最多 5 塊。</span></div></div>`,
})
let active,
  record,
  answer,
  target,
  selection,
  studio = false,
  matrix = false,
  history = [],
  lastGame = null
const view = { angle: 32, tilt: 33 },
  canvas3 = $('#solid')
let hit, raf, twist = null, turnHistory = null, extendPuzzles = null, observeView = null
const H = () => record.value,
  N = () => target.n
function begin(l, h = l.initial, found = []) {
  active = l
  target = resizeTarget(l.target, Math.sqrt(h.length))
  answer = solve(target)
  record = ledger(h)
  history = found.slice()
  selection =
    l.index === 0
      ? 1
      : Math.max(
          0,
          h.findIndex((x, i) => !x && target.top[i]),
        )
  studio = false
  matrix = false
  lastGame = null
  view.angle = 32
  view.tilt = 33
  render()
}
function fromCode(t) {
  return {
    index: -1,
    name: '自訂挑戰',
    task: '按照三個目標視圖，用最少的積木砌出答案。',
    target: t,
    initial: t.top.map(() => 0),
  }
}
const status = (el, v) => {
  const a = $('[data-do="' + el + '"]')
  a.setAttribute('aria-pressed', String(!!v))
}
const disable = (el, v) => {
  $('[data-do="' + el + '"]').disabled = !!v
}
function draw() {
  if (canvas3.dataset.mode === 'gl') return
  const w = Math.round(canvas3.clientWidth * Math.min(2, window.devicePixelRatio || 1)),
    h = Math.round(canvas3.clientHeight * Math.min(2, window.devicePixelRatio || 1))
  if (!w || !h || matrix) return
  if (w !== canvas3.width || h !== canvas3.height) {
    canvas3.width = w
    canvas3.height = h
  }
  hit = model(canvas3, H(), {
    ...view,
    picked: selection,
    twist,
    level: studio ? Math.max(2, ...H()) : Math.max(...target.front),
  })
  if (twist) observeView?.(view.angle, view.tilt)
}
function refresh() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(draw)
}
new ResizeObserver(refresh).observe(canvas3)
spin(canvas3, view, refresh, (p) => {
  const i = hit?.(p.x, p.y)
  if (i !== undefined) {
    selection = i
    render()
  }
})
function projection(v, t, k, index) {
  const goal = t[k],
    real = v[k],
    done = same(goal, real)
  const h = Math.max(...v.front, ...t.front, 1),
    g = grid(t, k, h),
    a = grid(v, k, h)
  const describe = (arr) =>
    k === 'top'
      ? Array.from({ length: t.n }, (_, r) =>
          arr
            .slice(r * t.n, (r + 1) * t.n)
            .map((x) => (x ? '有' : '空'))
            .join(''),
        ).join('、')
      : arr.join('、')
  const order =
    k === 'top' ? '由近至遠，每行由左至右' : k === 'front' ? '由左至右各列高度' : '由近至遠各列高度'
  const caption =
    words[index] +
    (done ? '吻合' : '未吻合') +
    '。' +
    order +
    '。目標 ' +
    describe(goal) +
    (done ? '' : '。目前 ' + describe(real))
  const row = (y, j) =>
    y
      .map((value, i) => `<i class="${value ? (a[j][i] ? 'yes' : 'missing') : a[j][i] ? 'over' : ''}"></i>`)
      .join('')
  return `<div class="projection ${done ? 'correct' : ''}"><b>${words[index]}</b><div class="miniGrid" role="img" aria-label="${caption}" style="--n:${t.n};--h:${g.length}">${g.map(row).join('')}</div><span>${done ? ic('Check', 18) : ic('Minus', 18)}</span></div>`
}
function fittedCursor(n) {
  const x = Math.min(selection % N(), n - 1)
  const y = Math.min(Math.floor(selection / N()), n - 1)
  return y * n + x
}
// A board size change is one edit in the same history as adding a block.
// Restore the projections, solved examples and cursor on undo/redo too.
function fitBoard(n) {
  if (n === N()) return
  selection = fittedCursor(n)
  target = studio ? views(Array(n * n).fill(1)) : resizeTarget(active.target, n)
  answer = studio ? null : solve(target)
  history = history.map((h) => resizeStack(h, n))
}
function render() {
  const arr = H(),
    v = views(arr),
    n = v.n
  fitBoard(n)
  const t = studio ? v : target
  const matches = sides.filter((k) => same(v[k], t[k])).length
  const ok = matches === 3 && !studio,
    count = total(arr)
  if (ok && !history.some((q) => same(q, arr))) {
    history = [...history.slice(-59), arr.slice()]
  }
  $('#category').textContent = studio
    ? '自由創作　/　' + n + ' × ' + n
    : (active.index >= 0 ? '挑戰 ' + String(active.index + 1).padStart(2, '0') + ' / 24　·　' : '') +
      active.name
  $('#task').textContent = studio ? '用積木砌出一個立體，再請同學挑戰。' : active.task
  $('#count').textContent = count
  for (const key of ['prev', 'next']) $('[data-do=' + key + ']').hidden = studio
  disable('prev', active.index < 1)
  disable('next', active.index >= levels.length - 1)
  disable('less', arr[selection] === 0)
  disable('more', arr[selection] === LIMIT)
  disable('undo', !record.back)
  disable('redo', !record.forward)
  $('#solid').hidden = matrix
  $('#matrix').hidden = !matrix
  status('space', !matrix)
  status('matrix', matrix)
  $('[data-do=origin]').hidden = matrix
  const col = String.fromCharCode(65 + (selection % n)),
    row = 1 + Math.floor(selection / n)
  $('#gesture').innerHTML =
    `<b>${col}${row}　${arr[selection]} 層</b> <span>${matrix ? '先選方格，再選高度' : '點選方格 · 拖動旋轉'}</span>`
  if (matrix) {
    const hasFocus = document.activeElement?.dataset.do
    $('#matrix').innerHTML = `<div class="matrix-grid" style="--n:${n}">${Array.from({ length: n }, (_, j) =>
      arr
        .slice(n * (n - 1 - j), n * (n - j))
        .map((z, f) => {
          const k = n * (n - j - 1) + f
          return `<button aria-label="${String.fromCharCode(f + 65)}${n - j} 高 ${z}" data-do="choose" data-pos="${k}" class="${k === selection ? 'selected' : z ? 'stacked' : ''}">${z || '·'}</button>`
        })
        .join(''),
    ).join(
      '',
    )}</div><small>正面</small><div class="line">${[0, 1, 2, 3, 4, 5].map((z) => btn('height', z, '', '', `data-z="${z}" aria-pressed="${z === arr[selection]}"`)).join('')}</div>`
    if (hasFocus === 'choose') $('[data-pos="' + selection + '"]').focus({ preventScroll: true })
    if (hasFocus === 'height') $('[data-z="' + arr[selection] + '"]').focus({ preventScroll: true })
  } else refresh()
  $('#target-title').textContent = studio ? '同學看到的圖' : '三面目標'
  $('#projections').innerHTML = sides.map((k, i) => projection(v, t, k, i)).join('')
  $('#matches').textContent = studio ? '預覽' : matches + ' / 3 吻合'
  $('#matches').classList.toggle('caution', matches !== 3)
  const result = studio
    ? '分享的題碼只包含三個目標視圖，不會透露砌法。'
    : ok && active.objective === 'max'
      ? count === answer.max
        ? '三面都吻合！最多可用 ' + count + ' 塊積木，你做到了。'
        : '三面都吻合。哪些柱還可以加高而不改變三個視圖？'
    : ok
      ? count === answer.min
        ? answer.min === answer.max
          ? '積木數量正確，三面都吻合！'
          : '你用了最少的積木！'
        : history.length > 1
          ? '又找到一種砌法！試用更少的積木。'
          : '三面都吻合！試試減少一塊積木。'
      : '請再看' + words.filter((x, i) => !same(v[sides[i]], t[sides[i]])).join('、') + '。'
  $('#result').textContent = result
  $('#solutions').innerHTML = studio
    ? btn('abandon', '返回') +
      btn('publish', '完成出題', 'ArrowRight', 'primary fill', count === 0 ? 'disabled' : '')
    : btn(
        'compare',
        (history.length === 1 ? '查看砌法及匯出' : '比較砌法') +
          (history.length > 1 ? ' · ' + history.length : ''),
        'GalleryHorizontalEnd',
        'fill',
        !history.length ? 'disabled' : '',
      ) + btn('hint', '提示', 'Lightbulb', '')
  $('#share').innerHTML = studio ? ic('Pencil') + ' 出題中' : ic('Link2', 17) + ' 題碼　' + encode(t)
  $('#share').disabled = studio
  if (view.labels && !studio) {
    const t = view.labels
    const describe = (pattern, k) =>
      pattern
        .replace('{cell}', String.fromCharCode(65 + (k % n)) + (Math.floor(k / n) + 1))
        .replace('{height}', arr[k])
    $('#target-title').textContent = t.target
    $('#matches').textContent = matches + ' / 3 ' + t.matches
    $('#gesture b').textContent = describe(t.height, selection)
    $('#gesture span').textContent = matrix ? t.set : t.turn
    if (matrix) {
      $('#matrix small').textContent = t.front
      for (const button of $$('#matrix [data-pos]'))
        button.setAttribute('aria-label', describe(t.stack, +button.dataset.pos))
    }
    $('#share').lastChild.textContent = ' ' + t.code + '　' + encode(target)
  }
}
function change(h) {
  if (record.set(h)) render()
}
function adjust(z) {
  const h = H().slice()
  h[selection] = clamp(z, 0, LIMIT)
  change(h)
}
function step(redo) {
  if (turnHistory) return turnHistory(redo)
  if (record.step(redo)) render()
}

const progress = new Map()
const dataFor = (l, grid, hist, cursor, studio = false, t = l.target) => ({
  index: studio ? -1 : l.index,
  code: encode(t),
  grid,
  history: hist,
  studio,
  cursor,
})
function snapshot() {
  return dataFor(active, H(), history, selection, studio, studio && total(H()) ? views(H()) : target)
}
function save() {
  const now = snapshot()
  if (!studio && active.index >= 0) progress.set(active.index, now)
  saveWork({
    ...now,
    progress: [...progress.values()],
    previous: lastGame
      ? dataFor(lastGame.active, lastGame.record.value, lastGame.history, lastGame.selection, false, lastGame.target)
      : null,
  })
}
function validateRow(x) {
  const t = decode(x.code)
  ensure(
    t &&
      validStack(x.grid, t.n) &&
      Number.isInteger(x.cursor) &&
      x.cursor >= 0 &&
      x.cursor < x.grid.length &&
      typeof x.studio === 'boolean',
  )
  ensure(
    Array.isArray(x.history) &&
      x.history.length <= 60 &&
      x.history.every((h) => validStack(h, t.n) && satisfied(h, t)),
  )
  if (x.index !== undefined) {
    ensure(Number.isInteger(x.index) && x.index >= -1 && x.index < levels.length)
    if (x.index >= 0) {
      const original = levels[x.index].target
      ensure(!x.studio && t.n >= original.n && encode(resizeTarget(original, t.n)) === encode(t))
    }
  }
  const l =
    x.index === -1 || x.studio
      ? fromCode(t)
      : levels[x.index] || levels.find((l) => encode(l.target) === encode(t)) || fromCode(t)
  return { l, t }
}
function read(x) {
  const { l } = validateRow(x)
  const rows = x.progress ?? []
  ensure(Array.isArray(rows) && rows.length <= levels.length)
  const cache = new Map()
  for (const row of rows) {
    const { l } = validateRow(row)
    ensure(l.index >= 0 && !cache.has(l.index))
    cache.set(l.index, row)
  }
  let previous = null
  if (x.previous) {
    const { l: old, t } = validateRow(x.previous)
    ensure(x.studio && !x.previous.studio)
    previous = {
      active: old,
      target: t,
      answer: solve(t),
      selection: x.previous.cursor,
      history: x.previous.history,
      matrix: false,
      dirty: false,
      record: ledger(x.previous.grid),
    }
  }
  progress.clear()
  for (const [i, r] of cache) progress.set(i, r)
  begin(l, x.grid, x.history)
  studio = x.studio
  lastGame = previous
  selection = x.cursor
  render()
}
function badge(l) {
  const current = active.index === l.index && !studio ? snapshot() : progress.get(l.index)
  if (!current) return ''
  const answers = current.history
  if (answers.length) {
    const goal = solve(l.target)
    const has = (v) => answers.some((a) => total(a) === v)
    if (has(goal.min) && has(goal.max))
      return (
        '<span role="img" class="medal" title="已找出最少和最多積木的砌法" aria-label="已找出最少和最多積木的砌法">' +
        ic('Trophy', 17) +
        '</span>'
      )
    if (answers.some((a) => !same(a, l.initial)))
      return '<span role="img" title="三面吻合" aria-label="三面吻合">' + ic('CheckCheck', 17) + '</span>'
  }
  return ''
}
function puzzleList() {
  const d = dialog(
    '選擇挑戰',
    ['2 × 2　最初六題', '3 × 3　看清前後', '4 × 4　上下限', '5 × 5　進階']
      .map(
        (s, i) =>
          `<h3>${s}</h3><div class="puzzles">${levels
            .filter((l) => l.target.n === i + 2)
            .map(
              (l) =>
                `<button data-select="${l.index}" class="${active.index === l.index ? 'active' : ''}"><b>${String(l.index + 1).padStart(2, '0')}</b>${l.name}${badge(l)}</button>`,
            )
            .join('')}</div>`,
      )
      .join(''),
    { cls: 'large', foot: btn('code', '輸入題碼', 'Link2') + btn('close', '完成') },
  )
  extendPuzzles?.(d)
  d.onclick = async (e) => {
    const b = e.target.closest('[data-select]')
    if (b) {
      d.close()
      await jump(levels[Number(b.dataset.select)])
    }
    if (e.target.closest('[data-do=code]')) d.close()
  }
}
async function jump(l) {
  if (!l) return
  if (
    studio &&
    !(await confirmAction('離開出題模式？', '目前的出題草稿將會遺失。原來的挑戰進度會保留。', '繼續'))
  )
    return
  if (!studio && active.index >= 0) progress.set(active.index, snapshot())
  const saved = l.index >= 0 ? progress.get(l.index) : null
  if (saved) {
    begin(l, saved.grid, saved.history)
    selection = saved.cursor
    render()
  } else begin(l)
}
async function creator() {
  if (studio && !(await confirmAction('重新選擇底板？', '重新選擇尺寸會重設目前的底板。', '繼續'))) return
  const d = dialog(
    '為同學出題',
    `<p>選擇底板大小，或從目前的砌法開始。</p><div class="wrap" style="margin-top:16px">${[2, 3, 4, 5].map((n) => `<button data-grid="${n}">${n} × ${n}</button>`).join('')}<button class="wide primary" data-grid="0">使用目前的砌法</button></div>`,
    { cls: 'narrow' },
  )
  d.addEventListener('click', (e) => {
    const elem = e.target.closest('[data-grid]')
    if (!elem) return
    const n = +elem.dataset.grid || N()
    const h = +elem.dataset.grid ? Array(n * n).fill(0) : H().slice()
    d.close()
    startDraft(h, 0)
  })
}
function startDraft(h, cursor) {
  if (!studio) {
    if (active.index >= 0) progress.set(active.index, snapshot())
    lastGame = { active, record, target, answer, selection, history, matrix, dirty: isEdited() }
  }
  target = views(h.map(() => 1))
  record = ledger(h)
  history = []
  studio = true
  selection = cursor
  render()
  touch()
}
const minGround = () => (studio || (active.index === -1 && !active.cubeSize) ? 2 : active.target.n)
function resizeGround(n, free = false) {
  const h = resizeStack(H(), n)
  if (!h) return false
  if (free && !studio) {
    startDraft(h, fittedCursor(n))
    return true
  }
  if (n < minGround() || (!studio && !resizeTarget(target, n))) return false
  change(h)
  return true
}
function abandon() {
  if (lastGame) {
    const g = lastGame
    ;({ active, record, answer, target, selection, history, matrix } = g)
    lastGame = null
    studio = false
    touch(g.dirty)
    render()
  } else {
    begin(levels[0])
    touch(false)
  }
}
function publish() {
  if (!total(H())) return
  const h = H().slice(),
    t = views(h)
  begin(fromCode(t), h)
  touch()
  codeBox(true)
}
function codeBox(out = false) {
  const code = encode(studio && total(H()) ? views(H()) : target)
  const d = dialog(
    out ? '題碼已經準備好' : '分享或輸入題碼',
    `<div class="stack"><p>同學開啟「三面砌圖」並輸入題碼，即可從空白底板開始。題碼只包含目標，不會傳送工作檔。</p><div class="line"><input class="fill" aria-label="題碼" id="puzzle-code" maxlength="32" value="${code}">${btn('clip', '複製題碼', 'Copy', 'sq')}</div><p id="feedback" role="status"></p></div>`,
    { foot: btn('close', '返回') + btn('solve', '由空白開始', 'Play', 'primary') },
  )
  const c = $('#puzzle-code', d),
    p = $('#feedback', d)
  c.addEventListener('input', () => { p.textContent = '' })
  $('[data-do=clip]', d).onclick = async () => {
    c.select()
    try {
      await navigator.clipboard.writeText(c.value)
      p.textContent = '已複製題碼。'
    } catch {
      p.textContent = '已選取，請手動複製。'
    }
  }
  $('[data-do=solve]', d).onclick = async () => {
    const t = decode(c.value)
    if (!t) {
      p.textContent = '題碼無效，或者三面互相矛盾。'
      return
    }
    d.close()
    await jump(fromCode(t))
  }
}
import { isDirty as isEdited } from './ui.js'
function thumb(h, size = 430) {
  const c = canvas(size, size * 0.75)
  model(c, h, { markers: false, level: Math.max(...target.front) })
  return c.toDataURL()
}
function compare() {
  if (!history.length) return
  const pair = history.length > 1
  const d = dialog(
    pair ? '並排比較砌法' : '我的砌法',
    `<p>${pair ? '留意每根柱的高度。兩種砌法的三視圖都符合相同的目標。' : answer.count === '1' ? '今題只有一個合法砌法。' : '試着改變柱高。找到第二種砌法後，便可並排比較。'}</p><div class="comparison ${pair ? '' : 'single'}">${(pair ? [0, 1] : [0]).map((i) => `<div><select aria-label="選擇砌法 ${i + 1}">${history.map((h, z) => `<option value="${z}">砌法 ${z + 1}　·　${total(h)} 塊</option>`).join('')}</select><img alt="立體比較"><div></div><button class="wide">使用這種砌法</button></div>`).join('')}</div> `,
    { cls: pair ? 'large' : '', foot: btn('close', '返回') + btn('card', '下載挑戰圖', 'Image', 'primary') },
  )
  onActions(
    {
      card: () =>
        challengeCard(
          $$('.comparison select', d).map((sel) => history[+sel.value]),
          target,
        ),
    },
    d,
  )
  $$('.comparison>div', d).forEach((el, i) => {
    const sel = $('select', el)
    if (i === 1) sel.value = String(history.length - 1)
    const show = () => {
      const h = history[Number(sel.value)]
      $('img', el).src = thumb(h)
      $('div', el).innerHTML = numberGrid(h)
      if (pair)
        $$('select', d).forEach((s) =>
          Array.from(s.options).forEach(
            (o) => (o.disabled = o.value === $$('select', d).find((q) => q !== s).value),
          ),
        )
      else sel.disabled = true
    }
    sel.onchange = show
    show()
    $('button', el).onclick = () => {
      const h = history[Number(sel.value)]
      d.close()
      change(h)
    }
  })
}
function numberGrid(h) {
  const n = N()
  return `<table class="numbers">${Array.from(
    { length: n },
    (_, j) =>
      `<tr>${h
        .slice((n - 1 - j) * n, (n - j) * n)
        .map((k) => `<td>${k || '·'}</td>`)
        .join('')}</tr>`,
  ).join('')}<caption>正面</caption></table>`
}
function hint() {
  const v = views(H())
  let hint = '選一根有兩層或以上的柱，看看同一行和同一列是否還有其他柱達到相同高度。'
  if (!same(v.top, target.top)) hint = '先看上面圖。黃色虛線格至少要放一塊積木，斜紋格要留空。'
  else if (!same(v.front, target.front)) hint = '正面圖的每一列只能看見最高的柱。試把該列的最高點與目標對齊。'
  else if (!same(v.right, target.right)) hint = '右面圖的左邊是前排，右邊是後排。請留意每排最高的柱。'
  else if (answer.count === '1') hint = '你找到了本題唯一的砌法！試解釋為甚麼每根柱都不能再加高或降低。'
  else if (active.objective === 'max')
    hint = total(H()) === answer.max
      ? '每根柱都已達到上限。試指出限制每根柱高度的是正面圖、右面圖，還是兩者。'
      : '對照正面圖和右面圖，每根柱最多只能達到兩者中較低的高度。找一根還可以加高的柱。'
  else if (total(H()) === answer.min)
    hint = '你已用了最少的積木！從上面看，還有哪些位置可以加高而不改變正面圖和右面圖？'
  dialog(
    '方向提示',
    `<p>${hint}</p><details class="explain"><summary>揭曉積木數量範圍和砌法總數</summary><p>最少 ${answer.min} 塊，最多 ${answer.max} 塊。共有 ${BigInt(answer.count).toLocaleString('en')} 種符合三個目標視圖的砌法。不同位置分開計算。</p></details>`,
  )
}
function printPuzzle(teacher) {
  if (studio) {
    if (!total(H())) {
      say('請先砌一個形狀。')
      return
    }
    target = views(H())
    answer = solve(target)
  }
  const unique = answer.count === '1'
  const p = teacher
    ? `<div class="comparison ${unique ? 'single' : ''}">${(unique ? ['min'] : ['min', 'max']).map((k, i) => `<div><h3>${unique ? '唯一砌法' : i ? '最多' : '最少'} ${answer[k]} 塊</h3><img alt="積木砌法" src="${thumb(answer[k + 'Stack'], 680)}">${numberGrid(answer[k + 'Stack'])}</div>`).join('')}</div><h3 class="why">${unique ? '為甚麼沒有第二種砌法？' : '為甚麼這兩個答案都成立？'}</h3><p>${!studio && active.index === 0 ? '上面四格全部有積木，所以底層最少要四塊。正面兩列都高兩層，最少要多兩塊。把兩塊積木放在對角位置，右面兩排便同時達到所需高度。四條柱最多各有兩塊，所以最多八塊。' : '從高度表下方向正面看。逐列找出最高的一格，再從右面逐排檢查。每個非空格至少有一塊積木，高度不能超過正面圖和右面圖所示上限中較低的一個。'}</p><p class="paperNote">共有 ${BigInt(answer.count).toLocaleString('en')} 種合法砌法。${!studio && active.index === 0 ? '再問學生，七塊積木可以怎樣砌？' : '表內「·」表示空格。不同位置分開計。'}</p>`
    : `<div class="comparison">${[1, 2].map((i) => `<div><h3>記錄 ${i}　共 ______ 塊</h3>${numberGrid(Array(N() ** 2).fill('　'))}</div>`).join('')}</div><h3 class="why">最少和最多各要用多少塊積木？如果只有一種砌法，請解釋原因。</h3><div class="writeLines"></div><div class="writeLines"></div><div class="writeLines"></div>`
  printHTML(`<section class="blockprint">${worksheetHead('數學　/　學生練習', teacher)}<div class="lessonTitle"><h2>${studio ? '自訂挑戰' : active.name}</h2>${teacher ? '' : worksheetName}</div><small>題碼　${encode(target)}</small>
 <p>在 ${N()} × ${N()} 的底板上疊積木，不可懸空，每格最多五層。按三面圖砌出立體，在表內寫下每格的高度。上面圖及高度表的下方代表正面。</p><div class="papergoal">${sides.map((s, i) => projection(target, target, s, i)).join('')}</div>${p}</section>`)
}
onActions({
  levels: puzzleList,
  prev: () => jump(levels[active.index - 1]),
  next: () => jump(levels[active.cubeSize ? 1 : active.index + 1]),
  creator,
  abandon,
  publish,
  share: () => codeBox(),
  code: () => codeBox(),
  space: () => {
    matrix = false
    render()
  },
  matrix: () => {
    matrix = true
    render()
  },
  less: () => adjust(H()[selection] - 1),
  more: () => adjust(H()[selection] + 1),
  choose: (el) => {
    selection = +el.dataset.pos
    render()
  },
  height: (el) => adjust(+el.dataset.z),
  undo: () => step(false),
  redo: () => step(true),
  origin: () => {
    view.angle = 32
    view.tilt = 33
    refresh()
  },
  restart: () => change(studio ? H().map(() => 0) : resizeStack(active.initial, N())),
  clear: () => change(H().map(() => 0)),
  hint,
  compare,
  save,
  load: () => openWork(read),
  student: () => printPuzzle(false),
  answer: () => printPuzzle(true),
})
canvas3.addEventListener('keydown', (e) => {
  const n = N()
  const map = {
    ArrowLeft: selection % n === 0 ? 0 : -1,
    ArrowRight: selection % n === n - 1 ? 0 : 1,
    ArrowUp: selection + n >= n * n ? 0 : n,
    ArrowDown: selection < n ? 0 : -n,
  }
  if (Object.hasOwn(map, e.key)) {
    selection = clamp(selection + map[e.key], 0, n * n - 1)
    render()
  } else if (e.key === 'r' || e.key === 'R') {
    view.angle += 90
    refresh()
  } else if (e.key === '+' || e.key === '=') adjust(H()[selection] + 1)
  else if (e.key === '-' || e.key === 'Backspace') adjust(H()[selection] - 1)
  else return
  e.preventDefault()
})
shortcuts({ save, undo: step })
begin(levels[0])

// Week 01 uses the same puzzle, ledger, validated imports and print version as the original.
export function stackingTable() {
  // The larger cube is an extension of B01. Keep its stack separate from
  // numbered challenges, including any challenge with the same three views.
  let baseCube
  return {
    read: () => ({
      labels: view.labels,
      h: H().slice(), target: studio ? views(H()) : target, history: history.slice(),
      minGround: minGround(), resized: !studio && N() !== active.target.n,
      objective: studio ? undefined : active.objective,
      cubeSize: studio ? 0 : active.index === 0 ? 2 : active.cubeSize || 0,
      selection, matrix, studio, index: active.index, max: studio ? Math.max(2, ...H()) : Math.max(...target.front),
    }),
    choose(i) {
      if (!Number.isInteger(i) || i < 0 || i >= H().length) return
      selection = i
      render()
    },
    open: i => jump(levels[i]),
    resizeGround,
    onPuzzles(handler) {
      extendPuzzles = handler
    },
    code: code => { const target = decode(code); if (target) return jump(fromCode(target)) },
    switchCube(n, name, task) {
      if (studio || matrix || N() !== active.target.n || !H().every(v => v === N())) return
      if (n === 3 && active.index === 0) {
        progress.set(0, snapshot())
        baseCube = { active, record, answer, target, selection, history }
        const h = Array(9).fill(3)
        begin({ ...fromCode(views(h)), name, task, cubeSize: 3, initial: h }, h)
      } else if (n === 2 && active.cubeSize === 3 && baseCube) {
        ;({ active, record, answer, target, selection, history } = baseCube)
        baseCube = null
        view.angle = 32
        view.tilt = 33
        render()
      }
    },
    draw(pose = null) {
      twist = pose
      view.free = !!pose
      if (!twist && (view.tilt < 15 || view.tilt > 80)) view.tilt = 33
      draw()
    },
    project: (x, y, z) => hit?.project(x, y, z),
    onView(handler) {
      observeView = handler
    },
    setBoardLabels(labels) {
      if (view.labels === labels) return
      view.labels = labels
      render()
    },
    lookAt(angle, tilt) {
      Object.assign(view, { angle, tilt })
      refresh()
    },
    spinView(degrees) {
      view.angle = (view.angle + degrees) % 360
    },
    useTurnHistory(handler) {
      turnHistory = handler
    },
  }
}
