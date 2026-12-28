import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { along, pos } from './stack-proof.js'
import { prep, pill, lines } from './graphics.js'
import { clamp } from './dom.js'
const rad = (x) => (Math.PI * x) / 180
const SIZE = 0.974
// At small sizes the edge of the canvas can push a face name back onto
// a coordinate. Move outwards first, then along the edge if necessary.
function placeFace(g, text, size, [x, y], dx, dy, w, h, reserved) {
  g.font = '650 ' + size + 'px -apple-system, "PingFang HK",sans-serif'
  const rx = g.measureText(text).width / 2 + size * 0.8, ry = size
  const tryAt = (distance, slide) => {
    const u = clamp(x + distance * dx - slide * dy, rx + 2, w - rx - 2)
    const v = clamp(y + distance * dy + slide * dx, ry + 2, h - ry - 2)
    if (reserved.some(r => Math.abs(r.u - u) < rx + r.rx + 4 && Math.abs(r.v - v) < ry + r.ry + 4))
      return false
    reserved.push({ u, v, rx, ry })
    pill(g, u, v, text, '#16394adc', size)
    return true
  }
  for (let d = 23; d <= 55; d += 4) if (tryAt(d, 0)) return
  for (let s = 6; s <= Math.max(w, h); s += 6)
    if (tryAt(38, s) || tryAt(38, -s)) return
}
const sheet = (text = '', face = false) => {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = 'white'
  g.fillRect(0, 0, 256, 256)
  if (face) {
    g.strokeStyle = '#ececec'
    g.lineWidth = 2.1
    g.beginPath()
    g.roundRect(25, 25, 206, 206, 27)
    g.stroke()
    g.strokeStyle = '#fff'
    g.lineWidth = 1.9
    g.beginPath()
    g.roundRect(27, 28, 204, 204, 25)
    g.stroke()
  } else if (text) {
    g.font = 'bold 102px -apple-system, sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = '#768995'
    g.fillText(text, 128, 130)
  }
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
function ao(size = 0.66) {
  const c = document.createElement('canvas')
  c.width = c.height = 160
  const g = c.getContext('2d')
  for (let k = 0; k < 18; k++) {
    const w = 160 * (size + (0.98 - size) * (k / 17) ** 1.45)
    g.fillStyle = 'rgba(7,31,36,' + (1.05 - k / 19) * 0.075 + ')'
    g.beginPath()
    g.roundRect(80 - w / 2, 80 - w / 2, w, w, 16)
    g.fill()
  }
  return new T.CanvasTexture(c)
}
function plateArt(label) {
  const c = document.createElement('canvas')
  c.width = 320
  c.height = 160
  const g = c.getContext('2d')
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillStyle = '#184353'
  g.font = '840 88px -apple-system,"PingFang HK",sans-serif'
  g.fillText(label, 160, 82)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
export function blockScene(canvas, overlay, ev) {
  const context = canvas.getContext('webgl2', {
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: 'low-power',
  })
  if (!context) return
  let gl
  try {
    gl = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true, preserveDrawingBuffer: true })
  } catch {
    return
  }
  gl.setClearColor(0, 0)
  gl.shadowMap.enabled = true
  gl.shadowMap.type = T.PCFShadowMap
  gl.toneMapping = T.ACESFilmicToneMapping
  gl.toneMappingExposure = 1
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.01, 60)
  const pmrem = new T.PMREMGenerator(gl),
    env = new RoomEnvironment()
  const envTex = pmrem.fromScene(env, 0.04)
  scene.environment = envTex.texture
  scene.environmentIntensity = 0.56
  pmrem.dispose()
  env.dispose()
  const sun = new T.DirectionalLight(0xfff6de, 2.35)
  sun.position.set(-3.6, 9, 5)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -6, right: 6, bottom: -6, top: 6, far: 31 })
  sun.shadow.normalBias = 0.011
  sun.shadow.bias = -0.00042
  sun.shadow.radius = 6
  scene.add(sun, new T.HemisphereLight(0xd4efff, 0x637b96, 0.74))
  const rimLight = new T.DirectionalLight(0xbde6ff, 1.55)
  rimLight.position.set(5, 4, -5)
  scene.add(rimLight)
  const group = new T.Group()
  scene.add(group)
  const plane = new T.PlaneGeometry(1, 1),
    dome = new RoundedBoxGeometry(SIZE, SIZE, SIZE, 3, 0.092)
  const rim = new RoundedBoxGeometry(0.988, 0.067, 0.988, 2, 0.032)
  const wall = new RoundedBoxGeometry(1, 0.105, 1, 2, 0.04)
  const edges = new T.EdgesGeometry(new T.BoxGeometry(0.93, 0.93, 0.93))
  const ghostLine = new T.LineBasicMaterial({ color: 0x286378, transparent: true, opacity: 0.66 })
  const invisible = new T.MeshBasicMaterial({
    color: 0x8db0b8,
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
  })
  const brass = new T.MeshStandardMaterial({ color: 0xd9a049, roughness: 0.29, metalness: 0.52 })
  const base = new T.MeshPhysicalMaterial({
    color: 0x143b4a,
    roughness: 0.31,
    metalness: 0.24,
    clearcoat: 0.42,
  })
  const ivory = new T.MeshStandardMaterial({ color: 0xf2ede2, roughness: 0.65 })
  const clear = new T.MeshPhysicalMaterial({ color: 0xe0ebe9, roughness: 0.53, clearcoat: 0.38 })
  const amber = new T.MeshPhysicalMaterial({ color: 0xffb735, roughness: 0.39, clearcoat: 0.45 })
  const slip = sheet('', true)
  const ceramic = (color) =>
    new T.MeshPhysicalMaterial({
      color,
      map: slip,
      roughness: 0.27,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.21,
      specularIntensity: 0.66,
    })
  const tiles = [0x076594, 0x00999d, 0x26aa94, 0x72c89d, 0xb5dd7e].map(ceramic)
  // All stickers stay on their own mesh as the layer turns in world space.
  const stickerMats = new Map(),
    shells = new WeakMap(),
    rotation = new T.Matrix4()
  function colouredFaces(twist, piece) {
    const ids = piece.stickers
    if (!shells.has(ids)) {
      shells.set(
        ids,
        ids.map((id) => {
          if (!stickerMats.has(id)) {
            const map = new T.CanvasTexture(twist.texture(id))
            map.colorSpace = T.SRGBColorSpace
            map.anisotropy = 4
            const material = new T.MeshPhysicalMaterial({
              map,
              roughness: 0.36,
              clearcoat: 0.48,
              clearcoatRoughness: 0.32,
              specularIntensity: 0.38,
              metalness: 0,
            })
            stickerMats.set(id, material)
          }
          return stickerMats.get(id)
        }),
      )
    }
    return shells.get(ids)
  }
  const yellow = ceramic(0xffa716),
    focus = ceramic(0xffac30),
    follow = ceramic(0xe27333)
  const ring = new T.RingGeometry(0.084, 0.11, 48)
  const ringMat = new T.MeshBasicMaterial({ color: 0xfff4c1, side: T.DoubleSide })
  const markerMat = new T.MeshBasicMaterial({ color: 0x593f1d })
  const spot = new T.CircleGeometry(0.135, 48)
  const pinLine = new T.PlaneGeometry(0.129, 0.024)
  const softMat = new T.MeshBasicMaterial({
    map: ao(),
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  })
  const buttons = [],
    materials = new Map()
  const matFor = (text) => {
    if (!materials.has(text))
      materials.set(
        text,
        new T.MeshBasicMaterial({
          map: plateArt(text),
          transparent: true,
          depthWrite: false,
          toneMapped: false,
        }),
      )
    return materials.get(text)
  }
  const floor = new T.Mesh(
    new T.PlaneGeometry(32, 32),
    new T.ShadowMaterial({ color: 0x08263c, opacity: 0.115 }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.38
  floor.receiveShadow = true
  scene.add(floor)
  let n = 0,
    terrain = [],
    boxes = [],
    key = '',
    front,
    right
  function mesh(geo, material, obj = group) {
    const t = new T.Mesh(geo, material)
    obj.add(t)
    return t
  }
  function flat(geo, material, x, y, z, w, h, turn = 0) {
    const t = mesh(geo, material)
    t.position.set(x, y, z)
    t.rotation.order = 'YXZ'
    t.rotation.x = -Math.PI / 2
    t.rotation.y = turn
    t.scale.set(w, h, 1)
    return t
  }
  function baseLayer(geo, material, y, width) {
    const m = mesh(geo, material)
    m.scale.set(width, 1, width)
    m.position.y = y
    m.receiveShadow = true
    return m
  }
  const plate = new T.Group()
  function board(size, space) {
    n = size
    group.clear()
    terrain = []
    boxes = []
    buttons.length = 0
    plate.clear()
    const dist = 1 + space * 0.26,
      side = (n - 1) * dist + 1.48
    baseLayer(wall, base, -0.292, side + 0.035).castShadow = true
    baseLayer(wall, brass, -0.238, side - 0.05)
    baseLayer(wall, ivory, -0.198, side + 0.018)
    baseLayer(wall, base, -0.117, side - 0.048)
    flat(plane, softMat, 0, -0.362, 0, side * 1.28, side * 1.28)
    for (let k = 0; k < n * n; k++) {
      const x = ((k % n) - (n - 1) / 2) * dist,
        z = ((n - 1) / 2 - Math.floor(k / n)) * dist
      const t = mesh(rim, clear)
      t.position.set(x, -0.034, z)
      t.receiveShadow = true
      t.userData.k = k
      buttons.push(t)
      const shadow = flat(plane, softMat, x, 0.005, z, 1.4, 1.4)
      const dot = flat(plane, matFor(pos(k, n)), x, 0.001, z, 0.58, 0.29)
      terrain.push({ t, x, z, shadow, dot })
    }
    front = { x: 0, z: side / 2 + 0.27 }
    right = { x: side / 2 + 0.27, z: 0 }
    plate.add(...group.children.slice())
    group.add(plate)
  }
  function addCube(k, j) {
    const m = mesh(dome, tiles[j])
    m.castShadow = true
    m.receiveShadow = true
    m.userData.k = k
    m.userData.z = j + 1
    const wire = new T.LineSegments(edges, ghostLine)
    m.add(wire)
    const occlusion = flat(plane, softMat, 0, 0, 0, 1.3, 1.3)
    const plus = flat(spot, markerMat, 0, 0, 0, 1, 1)
    const minus = flat(pinLine, ringMat, 0, 0, 0, 1, 1)
    const circle = flat(ring, ringMat, 0, 0, 0, 1, 1)
    const id = { m, wire, k, j, occlusion, plus, minus, circle }
    buttons.push(m)
    boxes.push(id)
    return id
  }
  const pick = new T.Raycaster()
  const pickPiece = (x, y) => {
    pick.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), camera)
    const ok = pick.intersectObjects(
      buttons.filter((o) => o.visible && o.material !== invisible),
      false,
    )[0]
    return ok?.object.userData
  }
  const project = (x, y, z) => {
    const v = new T.Vector3(x, y, z).project(camera)
    return [((1 + v.x) * canvas.clientWidth) / 2, ((1 - v.y) * canvas.clientHeight) / 2, v.z]
  }
  let width = 0,
    height = 0,
    priorSpace = null
  function paint({ h, selection, ray, angle, tilt, spacing, max, jump = 0, twin = null, twist = null, labels = null }) {
    const w = canvas.clientWidth,
      hh = canvas.clientHeight
    if (!w || !hh) return
    const sceneN = Math.sqrt(h.length)
    const d = Math.min(Math.max(1.5, window.devicePixelRatio || 1), 2, 2400 / w, 1800 / hh)
    if (width !== w || height !== hh) {
      gl.setSize(Math.round(w * d), Math.round(hh * d), false)
      width = w
      height = hh
    }
    const exp = spacing
    if (n !== sceneN || priorSpace !== exp) {
      board(sceneN, exp)
      priorSpace = exp
    }
    plate.visible = floor.visible = !twist || tilt >= 0
    const l = along(h, ray || { side: 'top', x: 0, z: 1 })
    const Y = 1 + 0.58 * exp,
      X = 1 + 0.26 * exp,
      top = Math.max(1, max, ...h)
    let bi = 0
    for (let k = 0; k < h.length; k++) {
      const { x, z, shadow, dot, t } = terrain[k],
        pick = !twist && selection === k
      t.material = pick ? amber : clear
      shadow.visible = h[k] > 0
      dot.visible = !h[k]
      for (let j = 0; j < h[k]; j++, bi++) {
        const glow = ray && l.findIndex(([idx, lvl]) => idx === k && lvl === j + 1)
        const obj = boxes[bi] || addCube(k, j)
        const selected = pick && h[k] === j + 1
        const { m, wire, occlusion, plus, minus, circle } = obj
        m.userData.k = k
        m.userData.z = j + 1
        const ghost = ray && glow < 0
        const move = jump > 0 && selected ? jump * 0.29 : 0
        const y = j * Y + 0.5 + move
        const piece = twist?.pieces[bi]
        if (piece) {
          const [px, py, pz] = piece.center
          const [a, b, c] = piece.basis
          m.position.set(px, py + n / 2 + twist.lift, pz)
          rotation.set(a[0], b[0], c[0], 0, a[1], b[1], c[1], 0, a[2], b[2], c[2], 0, 0, 0, 0, 1)
          m.quaternion.setFromRotationMatrix(rotation)
        } else {
          m.position.set(x, y, z)
          m.quaternion.identity()
        }
        m.material = twist
          ? colouredFaces(twist, piece)
          : ghost
            ? invisible
            : ray
              ? glow === 0
                ? focus
                : follow
              : selected || (twin && j >= twin[k])
                ? yellow
                : tiles[j]
        m.visible = true
        m.castShadow = !ghost
        m.receiveShadow = !ghost
        wire.visible = !!ghost
        occlusion.visible = j > 0 && exp < 0.63 && !ray && !twist
        occlusion.position.set(x, (j - 1) * Y + 0.99, z)
        occlusion.scale.setScalar(1.16 + exp * 0.6)
        plus.visible = minus.visible = selected && !ray
        circle.visible = !!ray && glow === 0
        plus.position.set(x, y + 0.49, z)
        minus.position.set(x, y + 0.491, z)
        circle.position.set(x, y + 0.49, z)
      }
    }
    for (let i = bi; i < boxes.length; i++) {
      const b = boxes[i]
      b.m.visible = b.occlusion.visible = b.plus.visible = b.minus.visible = b.circle.visible = false
    }
    const a = rad(angle),
      p = rad(tilt),
      cc = Math.cos(a),
      ss = Math.sin(a)
    const breadth = (n - 1) * X + 1.94,
      H = (top - 1) * Y + 1
    // Frame the full diagonal so the model stays the same size as it spins.
    const span = (twist ? Math.SQRT2 : Math.abs(ss) + Math.abs(cc)) * breadth
    const spanY = (H + 0.34) * Math.cos(p) + span * Math.abs(Math.sin(p))
    const spanX = twist ? Math.max(span, n * Math.sqrt(3)) : span
    const bound = Math.max((spanX * hh) / w, spanY, twist ? n * Math.SQRT2 + 0.89 : 0) * 0.53,
      aspect = w / hh
    const centre = (H - 0.38) / 2 + (twist?.lift || 0)
    Object.assign(camera, { left: -bound * aspect, right: bound * aspect, top: bound, bottom: -bound })
    camera.position.set(14 * ss * Math.cos(p), centre + 14 * Math.sin(p), 14 * cc * Math.cos(p))
    camera.lookAt(0, centre, 0)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    gl.render(scene, camera)
    const g = prep(overlay, w, hh)
    const size = w < 480 ? 11.5 : 14
    const reserved = []
    // Keep the named faces fixed to the plate as the viewer goes round it.
    const zDir = twist && cc < 0 ? -1 : 1,
      xDir = twist && ss < 0 ? -1 : 1
    const zName = twist ? twist.labels[zDir === 1 ? 'front' : 'back'] : labels?.front || '正面'
    const xName = twist ? twist.labels[xDir === 1 ? 'right' : 'left'] : labels?.right || '右面'
    if (!ray && tilt > 14) {
      g.save()
      g.font = '700 ' + (n >= 4 ? size - 1 : size + 1) + 'px -apple-system, sans-serif'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.shadowBlur = 4
      g.shadowColor = '#f5f7f1'
      g.lineWidth = 2.5
      g.lineJoin = 'round'
      for (let i = 0; i < n; i++) {
        const q = (i - (n - 1) / 2) * X,
          x = front.z - 0.21
        for (const [t, dx, dz, proj] of [
          [String.fromCharCode(65 + i), q, x * zDir, cc * zDir],
          [String(i + 1), x * xDir, -q, ss * xDir],
        ]) {
          if (proj < 0.1 && tilt < 79) continue
          const [u, v] = project(dx, -0.045, dz)
          g.strokeStyle = '#eff2ef'
          g.strokeText(t, u, v)
          g.fillStyle = '#183f4f'
          g.fillText(t, u, v)
          reserved.push({ u, v, rx: g.measureText(t).width / 2, ry: (size + 1) / 2 })
        }
      }
      g.restore()
    }
    if (ray) {
      let a1, b1
      const row = (ray.x - (n - 1) / 2) * X,
        axis = n * X * 0.5 + 0.18,
        level = (ray.z - 1) * Y + 0.5
      if (ray.side === 'front') {
        a1 = [row, level, axis]
        b1 = [row, level, -axis]
      } else if (ray.side === 'right') {
        a1 = [axis, level, -row]
        b1 = [-axis, level, -row]
      } else {
        a1 = [row, H + 0.05, ((n - 1) / 2 - ray.z + 1) * X]
        b1 = [row, 0, a1[2]]
      }
      const start = project(...a1),
        end = project(...b1)
      g.setLineDash([6, 6])
      lines(g, [start, end], '#fffde9', 2.5, '#865000bb')
      g.setLineDash([])
      for (let i = l.length - 1; i >= 0; i--) {
        const [k, j] = l[i],
          v = terrain[k],
          pt = project(v.x, (j - 1) * Y + 0.5, v.z)
        const overlap = l.length > 1 && Math.hypot(start[0] - end[0], start[1] - end[1]) < 38 * l.length
        if (!overlap || !i)
          pill(
            g,
            pt[0],
            pt[1],
            pos(k, n) + (ray.side === 'top' ? ' · ' + j : ''),
            i ? '#80361b' : '#123649',
            size,
          )
      }
      if (!l.length) pill(g, (start[0] + end[0]) / 2, (start[1] + end[1]) / 2, '空', '#534434', size)
    } else {
      for (const [loc, text, sh] of [
        [{ x: 0, z: front.z * zDir }, zName, cc * zDir],
        [{ x: right.x * xDir, z: 0 }, xName, ss * xDir],
      ]) {
        if ((sh < 0.14 && tilt < 72) || tilt < 10) continue
        const f = project(loc.x, -0.21, loc.z)
        const o = project(0, -0.21, 0),
          dx = f[0] - o[0],
          dy = f[1] - o[1],
          length = Math.hypot(dx, dy) || 1
        placeFace(g, text, size, f, dx / length, dy / length, w, hh, reserved)
      }
      if (tilt < 10) {
        const label = twist
          ? tilt < -15
            ? twist.labels.bottom
            : Math.abs(cc) > Math.abs(ss)
              ? zName
              : xName
          : cc > 0.97
            ? zName
            : ss > 0.97
              ? xName
              : labels?.side || '側望'
        pill(g, 49, 24, label, '#133948', size)
      }
    }
  }
  let dead = false
  canvas.addEventListener('webglcontextlost', (e) => {
    if (!dead) {
      e.preventDefault()
      ev(false)
    }
  })
  canvas.addEventListener('webglcontextrestored', () => {
    if (!dead) ev(true)
  })
  const dispose = () => {
    if (dead) return
    dead = true
    const pending = new Set([
      sun.shadow,
      ...tiles,
      yellow,
      focus,
      follow,
      clear,
      amber,
      slip,
      softMat.map,
      ...materials.values(),
      ...stickerMats.values(),
    ])
    scene.traverse((x) => {
      if (x.geometry) pending.add(x.geometry)
      if (Array.isArray(x.material)) x.material.forEach((m) => pending.add(m))
      else if (x.material) pending.add(x.material)
    })
    for (const t of pending) {
      t.map?.dispose?.()
      t.dispose?.()
    }
    scene.environment = null
    envTex.dispose()
    gl.dispose()
    gl.forceContextLoss()
  }
  return {
    paint,
    dispose,
    hit: (x, y) => pickPiece(x, y)?.k,
    project,
  }
}
