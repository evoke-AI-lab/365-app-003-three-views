// icons: Shuffle Orbit Play Pause
import { $, $$, icon, on, reduced, clamp } from './dom.js'
import {
  colours,
  rotate,
  pose,
  inspect,
  pickSticker,
  dragChoice,
  shortcut,
  planTurns,
} from './twist-model.js'
import { twistTexts } from './twist-words.js'
import { newGame, readTurns, saveTurns, turnLimit } from './study-progress.js'
import { pos } from './stack-proof.js'

const format = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key])
const sizeName = (n) => [n, n, n].join('×')
const full = (s) =>
  s.cubeSize && s.target.n === s.cubeSize && !s.matrix && !s.studio && s.h.every((v) => v === s.cubeSize)

// Both sizes use the lesson's existing canvas, camera and three view grids.
// Layer turns never edit the stack ledger. Only hiding the colours connects
// the star's current column to the block-removal exercise.
export function twistStarter(api, { paint, project, freezeView, spinView, resetView, sync }) {
  const frame = $('.frame'),
    stage = $('.blockstage')
  const canvasLabels = $$('#solid,.realBlocks').map((el) => [el, el.getAttribute('aria-label')])
  stage.insertAdjacentHTML(
    'beforeend',
    '<div class="twistCue" hidden aria-hidden="true"><svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="13"/><path d="M43 17l7-6 7 6 M43 83l7 6 7-6 M17 43l-6 7 6 7 M83 43l6 7-6 7"/></svg></div>',
  )
  const cue = $('.twistCue', stage)
  function guide(hit) {
    cue.hidden = !hit
    if (hit) cue.style.transform = 'matrix(' + hit.guide.join(',') + ') translate(-50%, -50%)'
  }
  stage.addEventListener('pointerleave', () => guide(null))
  new ResizeObserver(() => guide(null)).observe(stage)
  const sizes = document.createElement('div')
  sizes.className = 'twistSizes segments'
  sizes.setAttribute('role', 'group')
  sizes.innerHTML = [2, 3]
    .map((n) => '<button type="button" data-w="twistSize" data-v="' + n + '">' + sizeName(n) + '</button>')
    .join('')
  $('.board-tools').prepend(sizes)
  const motion = document.createElement('div')
  motion.className = 'twistMotion'
  motion.setAttribute('role', 'group')
  motion.innerHTML =
    '<button type="button" data-w="twistStep"></button><button type="button" data-w="twistAuto"></button><button type="button" data-w="twistSpin"></button>'
  sizes.after(motion)
  const stepButton = $('[data-w=twistStep]', motion),
    autoButton = $('[data-w=twistAuto]', motion),
    spinButton = $('[data-w=twistSpin]', motion)
  const actions = document.createElement('div')
  actions.className = 'twistActions'
  actions.innerHTML =
    '<button type="button" data-w="twistTurn"></button><button type="button" data-w="twistRedo">' +
    icon('Redo') +
    '</button><button type="button" data-w="twistView"></button>'
  $('.board-bottom').append(actions)
  const turn = $('[data-w=twistTurn]'),
    redo = $('[data-w=twistRedo]'),
    view = $('[data-w=twistView]')
  const replay = document.createElement('button')
  replay.type = 'button'
  replay.dataset.w = 'twistOpen'
  replay.innerHTML = '<i aria-hidden="true"></i><span></span>'
  $('.blockhead .line').before(replay)
  const language = () =>
    ($('dd365-bar')?.lang || document.documentElement.lang).startsWith('en') ? 'en' : 'zh-HK'
  const words = () => twistTexts[language()]

  const games = { 2: newGame(2), 3: newGame(3) }
  let active = true,
    n = 2,
    questionTip = '',
    onActivity = null,
    linked = null
  const modelPose = (move = null, degrees = 0) => ({
    ...pose(games[n].cube, move, degrees),
    labels: words().sides,
  })
  let current = modelPose(),
    drag = null,
    pending = null,
    animation = 0
  let automatic = false,
    spinning = false,
    nextTimer = 0,
    spinFrame = 0,
    spinTimer = 0,
    lastSpin = 0

  // Automatic turns use the exact same commit, photo, undo and projection
  // paths as hand turns. The camera is independent and never edits a piece.
  function nextMove(action) {
    const game = games[n]
    if (!game.plan.length) game.plan = planTurns(n, game.past.at(-1)?.axis)
    settle(game.plan.shift(), 0, action)
  }
  function toggleAuto() {
    if (!active || drag) return
    clearTimeout(nextTimer)
    if (automatic) {
      automatic = false
      if (pending) finish()
      else show()
      return
    }
    finish()
    automatic = true
    show()
    nextMove('auto')
  }
  function spinTick(now) {
    if (!spinning) return
    // With reduced motion, offer a series of still views instead of a
    // continuously moving camera. A full revolution takes four steps.
    if (reduced()) {
      spinView(90)
      paint()
      spinTimer = setTimeout(() => {
        lastSpin = performance.now()
        spinTick(lastSpin)
      }, 1900)
      return
    }
    const elapsed = clamp(now - lastSpin, 0, 80)
    lastSpin = now
    spinView(elapsed * 0.0225)
    if (!pending) paint()
    spinFrame = requestAnimationFrame(spinTick)
  }
  function stopSpin() {
    spinning = false
    cancelAnimationFrame(spinFrame)
    clearTimeout(spinTimer)
  }
  function toggleSpin() {
    if (!active || drag) return
    if (spinning) stopSpin()
    else {
      guide(null)
      freezeView()
      spinning = true
      lastSpin = performance.now()
      spinTick(lastSpin)
    }
    show()
  }
  function pause(align = true) {
    if (!automatic && !spinning) return
    automatic = false
    clearTimeout(nextTimer)
    stopSpin()
    if (!align) return
    if (pending) finish()
    else show()
  }
  function motionTools(t) {
    motion.lang = language()
    motion.setAttribute('aria-label', t.motion)
    stepButton.innerHTML = icon('Shuffle', 16) + '<span>' + t.step + '</span>'
    stepButton.title = t.stepHint
    for (const [button, playing, name, symbol, hint] of [
      [autoButton, automatic, t.auto, 'Play', t.autoHint],
      [spinButton, spinning, t.spin, 'Orbit', t.spinHint],
    ]) {
      button.innerHTML = icon(playing ? 'Pause' : symbol, 16) + '<span>' + name[Number(playing)] + '</span>'
      button.setAttribute('aria-pressed', String(playing))
      button.title = playing ? name[1] : hint
    }
  }
  const layerName = (move) => words().layers[move.axis][move.layer === n - 1 ? 2 : move.layer]

  function position(move, degrees) {
    current = modelPose(move, degrees)
    paint()
    if (!move) return
    $('#gesture b').textContent = layerName(move) + ' · ' + Math.round(Math.abs(degrees)) + '°'
  }
  function cancel() {
    guide(null)
    cancelAnimationFrame(animation)
    animation = 0
    pending = null
    const grip = drag
    drag = null
    if (grip?.canvas.hasPointerCapture(grip.id)) grip.canvas.releasePointerCapture(grip.id)
    stage.removeAttribute('data-turning')
    stage.removeAttribute('aria-busy')
  }
  function finish() {
    if (!pending) return
    const { move, action } = pending,
      game = games[n]
    cancel()
    if (move) {
      game.cube = rotate(game.cube, move)
      if (action !== 'auto' && action !== 'step') game.plan = []
      if (action === 'undo') game.future.push(game.past.pop())
      else {
        if (action === 'redo') game.future.pop()
        else game.future = []
        game.past.push(action === 'auto' ? { ...move, auto: true } : move)
      }
      if (!game.past.length) game.pick = ''
      if (game.past.length >= turnLimit) automatic = false
      api.changed()
    }
    current = modelPose()
    show()
    paint()
    if (automatic) {
      // Leave the completed three views still long enough to compare them.
      nextTimer = setTimeout(
        () => {
          if (automatic) nextMove('auto')
        },
        reduced() ? 1850 : 1150,
      )
    }
  }
  // The drag is continuous. Releasing either snaps back or completes an
  // exact quarter turn. A subsequent press can finish a pending snap early.
  function settle(move, from = 0, action = 'turn') {
    guide(null)
    // Use the normal snap-back path for a drag at the history limit.
    // Undo stays available and frees room for a different turn.
    if (action !== 'undo' && games[n].past.length >= turnLimit) {
      automatic = false
      move = null
    }
    const to = move ? move.dir * 90 : 0
    const slice = move || drag?.choice
    drag = null
    pending = { move, action }
    const distance = Math.abs(to - from)
    if (reduced() || distance < 0.5 || !slice) return finish()
    const playback = ['demo', 'step', 'auto'].includes(action)
    const duration = playback ? 720 : 100 + distance * 1.9
    let start
    stage.dataset.turning = ''
    stage.setAttribute('aria-busy', 'true')
    const tick = (now) => {
      start ??= now
      const f = clamp((now - start) / duration, 0, 1)
      if (f >= 1) return finish()
      const eased = playback ? f * f * (3 - 2 * f) : 1 - (1 - f) ** 3
      position(slice, from + (to - from) * eased)
      animation = requestAnimationFrame(tick)
    }
    animation = requestAnimationFrame(tick)
  }
  function command(action) {
    if (!active || drag) return
    pause()
    finish()
    const game = games[n]
    if (action === 'step') return nextMove('step')
    if (action === 'toggle') action = game.past.length ? 'undo' : 'demo'
    // The second row from the bottom is the top of the 2×2 and the middle
    // of the 3×3. The two predictions therefore have different answers.
    if (action === 'demo') settle({ axis: 1, layer: 1, dir: 1 }, 0, action)
    else if (action === 'undo') {
      const move = game.past.at(-1)
      if (move) settle({ ...move, dir: -move.dir }, 0, action)
    } else if (action === 'redo') {
      const move = game.future.at(-1)
      if (move) settle(move, 0, action)
    } else settle(action)
  }
  const isBoard = (el) => el.matches('#solid,.realBlocks')
  function stickerAt(e) {
    const r = e.target.getBoundingClientRect()
    return pickSticker(n, project, e.clientX - r.left, e.clientY - r.top)
  }
  stage.addEventListener(
    'pointerdown',
    (e) => {
      if (!active || !isBoard(e.target) || e.button !== 0) return
      if (!e.isPrimary || drag) {
        e.stopPropagation()
        return
      }
      pause()
      finish()
      freezeView()
      const hit = stickerAt(e)
      guide(hit)
      if (!hit) return // The background belongs to the existing orbit controls.
      e.stopPropagation()
      e.target.setPointerCapture(e.pointerId)
      drag = { id: e.pointerId, canvas: e.target, hit, x: e.clientX, y: e.clientY, choice: null }
    },
    true,
  )
  function follow(e) {
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (!drag.choice && Math.hypot(dx, dy) < (e.pointerType === 'touch' ? 8 : 5)) return
    const choice = dragChoice(drag.hit, dx, dy, drag.choice)
    if (!drag.choice) guide(null)
    stage.dataset.turning = ''
    drag.choice = choice
    position(choice, choice.degrees)
  }
  stage.addEventListener(
    'pointermove',
    (e) => {
      if (
        active &&
        !spinning &&
        !automatic &&
        !drag &&
        !pending &&
        !e.buttons &&
        e.pointerType !== 'touch' &&
        isBoard(e.target)
      ) {
        guide(stickerAt(e))
      }
      if (e.pointerId !== drag?.id) return
      e.stopPropagation()
      follow(e)
    },
    true,
  )
  function release(e) {
    if (e.pointerId !== drag?.id) return
    e.stopPropagation()
    if (e.type === 'pointerup') follow(e)
    const { axis, layer, degrees = 0 } = drag.choice || {}
    const commit = e.type === 'pointerup' && Math.abs(degrees) >= 25
    settle(commit ? { axis, layer, dir: Math.sign(degrees) } : null, degrees)
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
    stage.addEventListener(event, release, true)
  function abortDrag() {
    if (!drag) return
    cancel()
    current = modelPose()
    show()
    paint()
  }
  window.addEventListener('blur', () => {
    abortDrag()
    pause()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause()
  })
  window.addEventListener('pagehide', () => pause())
  // Events in the classroom toolbar are retargeted by its shadow root.
  // Stop on open, including keyboard-initiated projections.
  window.addEventListener('dd365:panel-open', () => {
    if (active) {
      pause()
      finish()
    }
  })
  document.addEventListener(
    'keydown',
    (e) => {
      if (active && (automatic || spinning) && e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        pause()
      }
    },
    true,
  )
  document.addEventListener(
    'click',
    (e) => {
      if (!active || (!automatic && !spinning)) return
      const control = e.target.closest('button')
      if (control && !control.matches('[data-w^=twist]')) pause()
    },
    true,
  )
  stage.addEventListener(
    'keydown',
    (e) => {
      if (!active || !isBoard(e.target)) return
      const mod = e.ctrlKey || e.metaKey
      let action
      if (mod && e.key.toLowerCase() === 'z') action = e.shiftKey ? 'redo' : 'undo'
      else if (mod || e.altKey) return
      else if (e.key === 'Enter' || e.key === ' ') action = 'toggle'
      else if (e.key === 'Escape' && drag) abortDrag()
      else action = shortcut(n, e.key, e.shiftKey)
      if (!action && !['Backspace', '+', '-', '=', 'Escape'].includes(e.key) && !e.key.startsWith('Arrow'))
        return
      e.preventDefault()
      e.stopPropagation()
      if (action && !e.repeat) command(action)
    },
    true,
  )

  function show() {
    guide(null)
    const t = words(),
      game = games[n],
      { views, star, solved } = inspect(game.cube)
    const turned = game.past.length > 0,
      phase = Number(turned)
    const playing = automatic || spinning
    current.labels = t.sides
    motionTools(t)
    const face = t.sides[star.face].toLowerCase()
    const hidden = !['front', 'right', 'top'].includes(star.face)
    const first = game.past[0]
    const predicted =
      game.past.length === 1 &&
      game.pick &&
      (n === 3 ? first.layer === 1 : first.axis === 1 && first.layer === 1 && first.dir === 1)
    frame.dataset.twist = turned ? 'turned' : 'ready'
    frame.dataset.cubeSize = n
    actions.lang = sizes.lang = language()
    sizes.setAttribute('aria-label', t.size)
    for (const el of $$('button', sizes)) el.setAttribute('aria-pressed', String(+el.dataset.v === n))
    $('#category').textContent = t.heading
    $('#task').textContent = turned ? format(t.after, { face }) : n === 3 ? t.middleTitle : t.title
    $('#target-title').textContent = t.panels[phase]
    const grip = automatic
      ? icon('Shuffle', 16) + (turned ? layerName(game.past.at(-1)) + ' · 90°' : t.auto[0])
      : spinning
        ? icon('Orbit', 16) + t.spin[0]
        : icon('Move', 16) + t.gesture
    $('#gesture').setAttribute('aria-live', playing ? 'off' : 'polite')
    $('#gesture').innerHTML = '<b>' + grip + '</b><span>' + (playing ? t.takeOver : t.orbit) + '</span>'
    const model = format(t.model, { size: sizeName(n), face }) + (n === 3 ? ' ' + t.middle : '')
    for (const [el] of canvasLabels) el.setAttribute('aria-label', model)
    turn.innerHTML = icon(turned ? 'RotateCcw' : 'ArrowRight') + '<span>' + t.turn[phase] + '</span>'
    turn.title = turned ? t.undo : n === 3 ? t.middleDemo : t.demo
    redo.hidden = !game.future.length
    // Route the classroom toolbar and its keyboard shortcuts to the same
    // undo stack as the controls immediately below the coloured cube.
    api.useTurnHistory((forward) => command(forward ? 'redo' : 'undo'))
    $('[data-do=undo]').disabled = !turned
    $('[data-do=redo]').disabled = redo.hidden
    redo.setAttribute('aria-label', t.redo)
    redo.title = t.redo
    view.innerHTML = icon('Eye') + t.view
    $('#result').textContent = automatic
      ? spinning
        ? t.bothHint
        : t.autoHint
      : spinning
        ? t.spinHint
        : questionTip ||
          (!turned
            ? n === 3
              ? t.bigger
              : t.instruction
            : hidden
              ? format(t.hidden, { face })
              : solved
                ? t.solved
                : n === 3 && game.past.length === 1 && first.layer === 1
                  ? t.middleMoved
                  : format(t.moved, { pieces: n * n }))
    const fullHistory = game.past.length >= turnLimit
    autoButton.disabled = stepButton.disabled = fullHistory
    if (fullHistory) $('#result').textContent = format(t.moves, { moves: game.past.length + ' / ' + turnLimit }) + ' · ' + t.undo
    $('#matches').textContent = turned
      ? predicted
        ? game.pick === star.face
          ? t.correct
          : t.picked + t.sides[game.pick]
        : format(game.past.length === 1 ? t.oneTurn : t.moves, { moves: game.past.length })
      : game.pick
        ? t.picked + t.sides[game.pick]
        : t.prediction
    for (const row of $$('#projections .projection')) {
      const side = row.dataset.facing,
        title = $('b', row)
      title.textContent = t.sides[side]
      title.setAttribute('aria-hidden', 'true')
      title.tabIndex = -1
      $('.miniGrid', row).setAttribute('aria-hidden', 'true')
      $$('i', row).forEach((cell, i) => {
        const sticker = views[side][i]
        cell.tabIndex = -1
        cell.dataset.sticker = sticker
        cell.style.setProperty('--sticker', colours[sticker])
        cell.style.setProperty('--star-angle', star.rotation + 'deg')
      })
      let button = $('button', row)
      if (!button) {
        button = document.createElement('button')
        button.type = 'button'
        button.dataset.w = 'twistPick'
        button.dataset.v = side
        button.innerHTML = icon('Check', 17)
        row.append(button)
      }
      button.disabled = turned
      button.setAttribute('aria-label', t.sides[side])
      button.setAttribute('aria-pressed', String(turned ? side === star.face : game.pick === side))
    }
    onActivity?.()
  }
  function stop() {
    pause(false)
    cancel()
    api.useTurnHistory(null)
    active = false
    current = null
    delete frame.dataset.twist
    delete frame.dataset.cubeSize
    for (const [el, label] of canvasLabels) el.setAttribute('aria-label', label)
  }
  function leave(compare = false) {
    if (!active) return
    pause()
    finish()
    const { star } = inspect(games[n].cube)
    linked = compare ? { n, ...star } : null
    stop()
    api.choose(star.k)
    if (compare) $('[data-do=less]').focus({ preventScroll: true })
  }
  function begin(reset = false) {
    const s = api.read()
    if (!full(s)) return
    pause(false)
    cancel()
    n = s.cubeSize
    if (reset) {
      const game = games[n]
      if (game.past.length || game.future.length || game.pick) api.changed()
      games[n] = newGame(n)
    }
    linked = null
    active = true
    current = modelPose()
    resetView()
    api.choose(inspect(games[n].cube).star.k)
  }
  function switchSize(value) {
    if (!active || drag || n === value) return
    pause()
    finish()
    const t = words()
    api.switchCube(value, t.extension, t.task)
    begin()
  }
  on(
    {
      twistStep: () => command('step'),
      twistAuto: toggleAuto,
      twistSpin: toggleSpin,
      twistTurn: () => command('toggle'),
      twistRedo: () => command('redo'),
      twistView: () => leave(true),
      twistOpen: () => begin(),
      twistSize: (value) => switchSize(+value),
      twistPick: (side) => {
        if (!active || games[n].past.length || pending || drag) return
        pause()
        if (games[n].pick !== side) api.changed()
        games[n].pick = side
        show()
      },
    },
    frame,
  )

  // The classroom language switch mounts after the lesson.
  queueMicrotask(() => {
    const host = $('dd365-bar')
    if (!host) return
    if (actions.lang !== language()) sync()
    new MutationObserver(sync).observe(host, { attributes: true, attributeFilter: ['lang'] })
  })
  return {
    snapshot() {
      pause()
      finish()
      return {
        active, linked: linked?.n || 0,
        two: saveTurns(games[2]), three: saveTurns(games[3]),
      }
    },
    prepareRestore(data, size, row) {
      const check = api.check
      const two = data ? readTurns(data.two, 2, check) : newGame(2)
      const three = data ? readTurns(data.three, 3, check) : newGame(3)
      if (data) {
        check(typeof data.active === 'boolean' && [0,2,3].includes(data.linked))
        if (data.active)
          check(size && !row.matrix && !data.linked && row.grid.length === size**2 && row.grid.every(z=>z===size))
        if (data.linked) check(size === data.linked && row.grid.length === size**2)
      }
      return (suspended = false) => {
        stop()
        games[2] = two
        games[3] = three
        n = size || 2
        active = !suspended && !!data?.active
        linked = !suspended && data?.linked ? { n, ...inspect(games[n].cube).star } : null
        questionTip = ''
        if (active) current = modelPose()
        resetView()
      }
    },
    get model() {
      return current
    },
    get moves() {
      return active ? games[n].past.length : 0
    },
    // Use the same settled pieces and undo history as the coloured views.
    // The model being rendered during a drag is only a temporary pose.
    get activity() {
      return active ? { cube: games[n].cube, moves: games[n].past, playing: automatic || spinning } : {}
    },
    onActivity(fn) {
      onActivity = fn
    },
    demonstrate: () => command('demo'),
    settle: () => {
      pause()
      finish()
      return !drag
    },
    setTip(tip, force=false) {
      if (!force && questionTip === tip) return
      questionTip = tip
      // A size switch rebuilds the three grids. The board's observer assigns
      // their directions and calls show() when the new cells are ready.
      if (active && $('#projections .projection')?.dataset.facing) show()
    },
    // Opening a question must not clear a previous turn or an edited stack.
    prepare(size) {
      let s = api.read()
      if (s.cubeSize && s.target.n !== s.cubeSize && api.resizeGround(s.cubeSize)) s = api.read()
      if (!full(s)) return
      if (!active || s.cubeSize !== n) begin()
      if (n !== size) switchSize(size)
    },
    pause,
    leave,
    restart: () => {
      if (active) begin(true)
    },
    update(s) {
      const t = words()
      frame.toggleAttribute('data-b01', !!s.cubeSize && s.target.n === s.cubeSize)
      if (active && (!full(s) || s.cubeSize !== n)) stop()
      if (linked && (s.cubeSize !== linked.n || s.target.n !== linked.n)) linked = null
      replay.hidden = active || !full(s)
      $('span', replay).textContent = t.name
      replay.setAttribute('aria-label', t.name)
      replay.title = t.name
      if (active) show()
      if (!linked || s.selection !== linked.k || s.h.some((v, i) => i !== linked.k && v !== n)) return ''
      const { k, j } = linked
      const cell = pos(k, n)
      if (s.h[k] === n)
        return format(t.bridge, { cells: n * n, pos: cell, layer: t.layers[1][j ? 2 : 0].toLowerCase() })
      const x = k % n,
        row = Math.floor(k / n)
      const front = pos((row === 0 ? 1 : 0) * n + x, n)
      const right = pos(row * n + (x === n - 1 ? n - 2 : n - 1), n)
      return s.h[k] === n - 1 ? format(t.uncovered, { front, right, pos: cell, remaining: n - 1 }) : ''
    },
  }
}
