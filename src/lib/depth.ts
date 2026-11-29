// "3D photo" renderer: draws a flat character picture with WebGL and shifts each pixel
// by its depth (from a depth map: brighter = closer), so when the camera moves,
// near parts (a reaching hand, the face) move more than far parts. That reads as real depth.
// The camera drifts on its own, leans toward the mouse, and whips sideways on pose changes.

export interface DepthSource {
  image: string
  depth: string
}

export interface DepthRenderer {
  setPose(name: string): void
  kick(direction?: number): void
  destroy(): void
}

export interface DepthOptions {
  /** Colour of the offset silhouette behind the art (0..1 RGB). */
  echo: [number, number, number]
  /** 'contain': whole picture fits the box. 'height': picture fills the box height; wide poses overflow sideways. */
  fit: 'contain' | 'height'
  /** Which side a too-wide picture sticks to (the other side runs off the box). */
  anchor: 'left' | 'center' | 'right'
  /** Mirror the art (so a character can face the other way). */
  flip: boolean
  /** How strong the 3D camera move is (1 = normal). Big close-ups need less, or near parts stretch. */
  strength: number
  /** Also get the other poses ready in idle time (the menu switches poses; section pages don't). */
  preload: boolean
}

const VERT = `
attribute vec2 aPos;
uniform vec4 uRect;
uniform float uPad;
uniform float uFlip;
varying vec2 vUv;
void main() {
  vUv = mix(vec2(-uPad), vec2(1.0 + uPad), aPos);
  vUv.x = mix(vUv.x, 1.0 - vUv.x, uFlip);
  gl_Position = vec4(mix(uRect.xy, uRect.zw, aPos), 0.0, 1.0);
}`

const FRAG = `
precision mediump float;
uniform sampler2D uImage;
uniform sampler2D uDepth;
uniform vec2 uOffset;
uniform vec2 uEcho;
uniform vec3 uEchoColor;
varying vec2 vUv;

vec2 parallax(vec2 uv) {
  float d = texture2D(uDepth, uv).r;
  vec2 p = uv - uOffset * (d - 0.5);
  d = texture2D(uDepth, p).r;          // extra steps tighten the result where depth jumps (hand vs body)
  p = uv - uOffset * (d - 0.5);
  d = texture2D(uDepth, p).r;
  return uv - uOffset * (d - 0.5);
}

vec4 art(vec2 uv) {
  // The characters are cut off by the bottom edge, so stretch the last row down instead of leaving a gap.
  uv.y = max(uv.y, 0.0);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(0.0);
  return texture2D(uImage, uv);
}

void main() {
  vec4 col = art(parallax(vUv));
  float echo = art(parallax(vUv - uEcho)).a;   // flat offset silhouette behind the art
  gl_FragColor = col + vec4(uEchoColor * echo, echo) * (1.0 - col.a);
}`

/** How far the camera moves, in fractions of the picture (x, y). */
const STRENGTH = [0.042, 0.024]
/** Extra room around the picture so moved edges aren't cut off. */
const PAD = 0.05

export function createDepthRenderer(
  canvas: HTMLCanvasElement,
  sources: Record<string, DepthSource>,
  first: string,
  opts: DepthOptions,
): DepthRenderer | null {
  const gl2 = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false })
  const gl = (gl2 ?? canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })) as
    | WebGLRenderingContext
    | null
  if (!gl) return null

  const program = link(gl, VERT, FRAG)
  if (!program) return null
  gl.useProgram(program)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  const aPos = gl.getAttribLocation(program, 'aPos')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

  const u = (name: string) => gl.getUniformLocation(program, name)
  const uRect = u('uRect')
  const uPad = u('uPad')
  const uOffset = u('uOffset')
  const uEcho = u('uEcho')
  gl.uniform1i(u('uImage'), 0)
  gl.uniform1i(u('uDepth'), 1)
  gl.uniform3f(u('uEchoColor'), ...opts.echo)
  gl.uniform1f(u('uFlip'), opts.flip ? 1 : 0)
  gl.uniform1f(uPad, PAD)
  gl.clearColor(0, 0, 0, 0)

  // Poses go to the GPU only when needed: the first one right away, the others (menu only)
  // one at a time when the browser is idle, so opening a screen never uploads them all at once.
  const loaded: Record<string, { image: WebGLTexture; depth: WebGLTexture; w: number; h: number }> = {}
  const requested = new Set<string>()
  let alive = true
  const ensure = (name: string) => {
    const src = sources[name]
    if (!src || requested.has(name)) return Promise.resolve()
    requested.add(name)
    return Promise.all([loadPicture(src.image, true), loadPicture(src.depth, false)])
      .then(([img, dep]) => {
        if (!alive) return
        loaded[name] = {
          image: texture(gl, img, true, !!gl2),
          depth: texture(gl, dep, false, false),
          w: img.w,
          h: img.h,
        }
      })
      .catch(() => requested.delete(name))
  }
  void ensure(first)

  // Download and decode every pose early (off the main thread, and shared, so after the title
  // screen it's already done). A pose picked later then appears at once; only the quick GPU
  // upload is left.
  const warm = window.setTimeout(() => {
    for (const s of Object.values(sources)) {
      loadPicture(s.image, true).catch(() => {})
      loadPicture(s.depth, false).catch(() => {})
    }
  }, 400)

  let timer = 0
  let idle = 0
  if (opts.preload) {
    const rest = Object.keys(sources).filter((n) => n !== first)
    const next = () => {
      const name = rest.shift()
      if (!alive || !name) return
      void ensure(name).then(() => {
        if (alive) idle = whenIdle(next)
      })
    }
    // Wait for the screen change to finish before starting.
    timer = window.setTimeout(() => (idle = whenIdle(next)), 900)
  }

  let pose = first
  let drawn = first
  let kick = 0
  let kickDir = 1
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointer)

  let dpr = 1
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr))
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr))
    gl.viewport(0, 0, canvas.width, canvas.height)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  const start = performance.now()
  let raf = 0
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    // Until a newly picked pose is ready, keep showing the last one instead of going blank.
    if (loaded[pose]) drawn = pose
    const tex = loaded[drawn]
    gl.clear(gl.COLOR_BUFFER_BIT)
    if (!tex) return

    // Place the picture standing on the bottom edge of the canvas (clip space: -1..1).
    const ca = canvas.width / canvas.height
    const ia = tex.w / tex.h
    let w = (2 * ia) / ca // width when the picture fills the full height
    let h = 2
    if (opts.fit === 'contain' && w > 2) {
      h = (2 * ca) / ia
      w = 2
    }
    const y0 = -1
    const y1 = -1 + h
    let x0 = -w / 2
    if (w > 2 && opts.anchor === 'left') x0 = -1
    if (w > 2 && opts.anchor === 'right') x0 = 1 - w
    const x1 = x0 + w
    const imgWpx = (w / 2) * canvas.width
    const imgHpx = (h / 2) * canvas.height
    const dx = w * PAD
    const dy = h * PAD
    gl.uniform4f(uRect, x0 - dx, y0 - dy, x1 + dx, y1 + dy)
    // Echo sits 16px right and 10px down on screen (mirrored art means mirrored x in picture space).
    gl.uniform2f(uEcho, ((opts.flip ? -16 : 16) * dpr) / imgWpx, (-10 * dpr) / imgHpx)

    // Camera: slow drift + lean toward the mouse + a sideways whip that fades out.
    const t = (now - start) / 1000
    pointer.x += (pointer.tx - pointer.x) * 0.06
    pointer.y += (pointer.ty - pointer.y) * 0.06
    kick *= 0.9
    const cx = Math.sin(t * 0.6) * 0.5 + pointer.x * 0.8 + kick * kickDir * 1.6
    const cy = Math.cos(t * 0.43) * 0.35 - pointer.y * 0.6
    gl.uniform2f(uOffset, cx * STRENGTH[0] * opts.strength, cy * STRENGTH[1] * opts.strength)

    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, tex.image)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, tex.depth)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
  raf = requestAnimationFrame(frame)

  return {
    setPose(name) {
      pose = name
      void ensure(name)
    },
    kick(direction = 1) {
      kick = 1
      kickDir = direction
    },
    destroy() {
      alive = false
      cancelAnimationFrame(raf)
      clearTimeout(warm)
      clearTimeout(timer)
      cancelIdle(idle)
      window.removeEventListener('pointermove', onPointer)
      ro.disconnect()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

function link(gl: WebGLRenderingContext, vs: string, fs: string) {
  const make = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null
  }
  const v = make(gl.VERTEX_SHADER, vs)
  const f = make(gl.FRAGMENT_SHADER, fs)
  if (!v || !f) return null
  const p = gl.createProgram()!
  gl.attachShader(p, v)
  gl.attachShader(p, f)
  gl.linkProgram(p)
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null
}

function texture(gl: WebGLRenderingContext, pic: Picture, premultiply: boolean, mipmaps: boolean) {
  const t = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, t)
  // A ready bitmap is already flipped and premultiplied; an <img> needs the upload to do it.
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !pic.ready)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !pic.ready && premultiply)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic.source)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  // Mipmaps stop the halftone dots from shimmering when the big picture is drawn small (WebGL2 only).
  if (mipmaps) {
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  } else {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  }
  return t
}

// Pictures are downloaded and decoded once, off the main thread, and shared by every renderer,
// so opening a page doesn't decode the same big picture again.
// Where the browser can, they become ImageBitmaps that are already flipped and premultiplied:
// those upload to the GPU about 3x faster than an <img>.
type Picture = { source: ImageBitmap | HTMLImageElement; w: number; h: number; ready: boolean }
const pictures = new Map<string, Promise<Picture>>()

// Checks once that createImageBitmap really flips (some older browsers ignore the option).
const bitmapsOK: Promise<boolean> = (async () => {
  try {
    if (typeof createImageBitmap !== 'function') return false
    const a = document.createElement('canvas')
    a.width = 1
    a.height = 2
    const ax = a.getContext('2d')!
    ax.fillStyle = '#f00'
    ax.fillRect(0, 0, 1, 1)
    ax.fillStyle = '#00f'
    ax.fillRect(0, 1, 1, 1)
    const bmp = await createImageBitmap(a, { imageOrientation: 'flipY', premultiplyAlpha: 'premultiply' })
    const b = document.createElement('canvas')
    b.width = 1
    b.height = 2
    const bx = b.getContext('2d')!
    bx.drawImage(bmp, 0, 0)
    bmp.close()
    const top = bx.getImageData(0, 0, 1, 1).data
    return top[2] > 200 && top[0] < 50 // blue on top means it was flipped
  } catch {
    return false
  }
})()

function loadPicture(src: string, premultiply: boolean) {
  const key = `${src}|${premultiply}`
  let p = pictures.get(key)
  if (!p) {
    p = bitmapsOK
      .then(async (ok): Promise<Picture> => {
        if (ok) {
          const blob = await (await fetch(src)).blob()
          const bmp = await createImageBitmap(blob, {
            imageOrientation: 'flipY',
            premultiplyAlpha: premultiply ? 'premultiply' : 'none',
          })
          return { source: bmp, w: bmp.width, h: bmp.height, ready: true }
        }
        const img = new Image()
        img.decoding = 'async'
        img.src = src
        await img.decode()
        return { source: img, w: img.naturalWidth, h: img.naturalHeight, ready: false }
      })
      .catch((err) => {
        pictures.delete(key)
        throw err
      })
    pictures.set(key, p)
  }
  return p
}

// requestIdleCallback where the browser has it (not every Safari), a short timeout otherwise.
const hasIdle = typeof window.requestIdleCallback === 'function'

function whenIdle(fn: () => void): number {
  return hasIdle ? window.requestIdleCallback(fn, { timeout: 1500 }) : window.setTimeout(fn, 120)
}

function cancelIdle(id: number) {
  if (hasIdle) window.cancelIdleCallback(id)
  else clearTimeout(id)
}

/** True when the browser can draw WebGL (checked once). */
export const webglOK = (() => {
  try {
    const c = document.createElement('canvas')
    const ctx = c.getContext('webgl2') ?? c.getContext('webgl')
    ;(ctx as WebGLRenderingContext | null)?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!ctx
  } catch {
    return false
  }
})()
