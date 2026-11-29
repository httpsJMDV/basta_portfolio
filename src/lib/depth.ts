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

const VERT = `
attribute vec2 aPos;
uniform vec4 uRect;
uniform float uPad;
varying vec2 vUv;
void main() {
  vUv = mix(vec2(-uPad), vec2(1.0 + uPad), aPos);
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
  echoColor: [number, number, number],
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
  gl.uniform3f(u('uEchoColor'), ...echoColor)
  gl.uniform1f(uPad, PAD)
  gl.clearColor(0, 0, 0, 0)

  // Load every pose up front so switching is instant.
  const loaded: Record<string, { image: WebGLTexture; depth: WebGLTexture; w: number; h: number }> = {}
  let alive = true
  for (const [name, src] of Object.entries(sources)) {
    Promise.all([loadImage(src.image), loadImage(src.depth)])
      .then(([img, dep]) => {
        if (!alive) return
        loaded[name] = {
          image: texture(gl, img, true, !!gl2),
          depth: texture(gl, dep, false, false),
          w: img.naturalWidth,
          h: img.naturalHeight,
        }
      })
      .catch(() => {})
  }

  let pose = first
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
    const tex = loaded[pose]
    gl.clear(gl.COLOR_BUFFER_BIT)
    if (!tex) return

    // Fit the picture inside the canvas, standing on the bottom edge ("contain", bottom centre).
    const ca = canvas.width / canvas.height
    const ia = tex.w / tex.h
    let x0: number, x1: number, y1: number
    const y0 = -1
    if (ia > ca) {
      x0 = -1
      x1 = 1
      y1 = -1 + (2 * ca) / ia
    } else {
      const w = (2 * ia) / ca
      x0 = -w / 2
      x1 = w / 2
      y1 = 1
    }
    const imgWpx = ((x1 - x0) / 2) * canvas.width
    const imgHpx = ((y1 - y0) / 2) * canvas.height
    const dx = (x1 - x0) * PAD
    const dy = (y1 - y0) * PAD
    gl.uniform4f(uRect, x0 - dx, y0 - dy, x1 + dx, y1 + dy)
    gl.uniform2f(uEcho, (16 * dpr) / imgWpx, (-10 * dpr) / imgHpx)

    // Camera: slow drift + lean toward the mouse + a sideways whip that fades out.
    const t = (now - start) / 1000
    pointer.x += (pointer.tx - pointer.x) * 0.06
    pointer.y += (pointer.ty - pointer.y) * 0.06
    kick *= 0.9
    const cx = Math.sin(t * 0.6) * 0.5 + pointer.x * 0.8 + kick * kickDir * 1.6
    const cy = Math.cos(t * 0.43) * 0.35 - pointer.y * 0.6
    gl.uniform2f(uOffset, cx * STRENGTH[0], cy * STRENGTH[1])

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
    },
    kick(direction = 1) {
      kick = 1
      kickDir = direction
    },
    destroy() {
      alive = false
      cancelAnimationFrame(raf)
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

function texture(gl: WebGLRenderingContext, img: HTMLImageElement, premultiply: boolean, mipmaps: boolean) {
  const t = gl.createTexture()!
  gl.bindTexture(gl.TEXTURE_2D, t)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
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

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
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
