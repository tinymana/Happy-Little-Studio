/** Thin WebGL2 layer shared by the painting engine and (through the same context) Three.js. */
import { VS_QUAD } from './shaders';
export type GL = WebGL2RenderingContext;
export interface Rect { x0: number; y0: number; x1: number; y1: number; }
export const emptyRect = (): Rect => ({ x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
export const isEmpty = (r: Rect) => r.x1 <= r.x0 || r.y1 <= r.y0;
export const grow = (a: Rect, b: Rect) => { a.x0 = Math.min(a.x0, b.x0); a.y0 = Math.min(a.y0, b.y0); a.x1 = Math.max(a.x1, b.x1); a.y1 = Math.max(a.y1, b.y1); };
export const clip = (r: Rect, w: number, h: number): Rect => ({ x0: Math.max(0, Math.floor(r.x0)), y0: Math.max(0, Math.floor(r.y0)), x1: Math.min(w, Math.ceil(r.x1)), y1: Math.min(h, Math.ceil(r.y1)) });

export class Tex { constructor(public t: WebGLTexture, public w: number, public h: number, public ifmt: number, public fmt: number, public type: number) {} }
export type UVal = number | number[] | Tex;

export class Program {
  private loc = new Map<string, { l: WebGLUniformLocation; type: number }>();
  constructor(private gl: GL, public p: WebGLProgram) {
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i)!; this.loc.set(a.name, { l: gl.getUniformLocation(p, a.name)!, type: a.type }); }
  }
  set(u: Record<string, UVal>) {
    const gl = this.gl; let unit = 0;
    for (const k in u) {
      const e = this.loc.get(k); if (!e) continue; const v = u[k];
      if (v instanceof Tex) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v.t); gl.bindSampler(unit, null); gl.uniform1i(e.l, unit++); }
      else if (typeof v === 'number') { if (e.type === gl.INT) gl.uniform1i(e.l, v); else gl.uniform1f(e.l, v); }
      else if (Array.isArray(v)) { if (v.length === 2) gl.uniform2f(e.l, v[0], v[1]); else if (v.length === 3) gl.uniform3f(e.l, v[0], v[1], v[2]); else gl.uniform4f(e.l, v[0], v[1], v[2], v[3]); }
    }
  }
}

export class GLCore {
  vao: WebGLVertexArrayObject; private fbos = new Map<string, WebGLFramebuffer>(); private ids = new WeakMap<WebGLTexture, number>(); private nid = 1;
  constructor(public gl: GL) {
    this.vao = gl.createVertexArray()!; gl.bindVertexArray(this.vao);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  }
  program(fs: string, vs = VS_QUAD): Program {
    const gl = this.gl, mk = (t: number, s: string) => {
      const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('Shader: ' + gl.getShaderInfoLog(o));
      return o;
    };
    const p = gl.createProgram()!; gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'aPos'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('Link: ' + gl.getProgramInfoLog(p));
    return new Program(gl, p);
  }
  tex(w: number, h: number, kind: 'rgba16f' | 'rg16f' | 'rgba8' | 'rgb8', opt: { linear?: boolean; repeat?: boolean; mips?: boolean; data?: ArrayBufferView | null } = {}): Tex {
    const gl = this.gl, t = gl.createTexture()!;
    const [i, f, ty] = kind === 'rgba16f' ? [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT] : kind === 'rg16f' ? [gl.RG16F, gl.RG, gl.HALF_FLOAT] : kind === 'rgb8' ? [gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE] : [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE];
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); this.unpackDefaults();
    gl.texImage2D(gl.TEXTURE_2D, 0, i, w, h, 0, f, ty, (opt.data ?? null) as ArrayBufferView | null);
    const lin = opt.linear !== false, wrap = opt.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, opt.mips ? gl.LINEAR_MIPMAP_LINEAR : lin ? gl.LINEAR : gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, lin ? gl.LINEAR : gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    if (opt.mips) gl.generateMipmap(gl.TEXTURE_2D);
    this.ids.set(t, this.nid++);
    return new Tex(t, w, h, i, f, ty);
  }
  unpackDefaults() {
    const gl = this.gl; gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0);
    gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null);
  }
  free(...t: (Tex | null | undefined)[]) {
    for (const x of t) if (x) {
      const id = this.ids.get(x.t);
      for (const [k, f] of this.fbos) if (k.split(',').includes(String(id))) { this.gl.deleteFramebuffer(f); this.fbos.delete(k); }
      this.gl.deleteTexture(x.t);
    }
  }
  fbo(...t: Tex[]): WebGLFramebuffer {
    const k = t.map((x) => this.ids.get(x.t)).join(','); let f = this.fbos.get(k); if (f) return f;
    const gl = this.gl; f = gl.createFramebuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    t.forEach((x, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x.t, 0));
    gl.drawBuffers(t.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); this.fbos.set(k, f); return f;
  }
  /** Reset every bit of state Three.js might have left behind. */
  begin() {
    const gl = this.gl; gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.STENCIL_TEST);
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.disable(gl.POLYGON_OFFSET_FILL); gl.colorMask(true, true, true, true); gl.depthMask(true); gl.bindVertexArray(this.vao);
  }
  draw(p: Program, target: Tex[] | null, rect: Rect, u: Record<string, UVal>, size?: [number, number]) {
    const gl = this.gl; const w = target ? target[0].w : size![0], h = target ? target[0].h : size![1];
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? this.fbo(...target) : null); gl.viewport(0, 0, w, h);
    gl.useProgram(p.p); p.set({ uRect: [rect.x0, rect.y0, rect.x1, rect.y1], uTarget: [w, h], ...u }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  /** Copy a region between same-format textures. */
  copy(src: Tex, dst: Tex, r: Rect, dx = r.x0, dy = r.y0) {
    if (isEmpty(r)) return; const gl = this.gl;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.fbo(src)); gl.readBuffer(gl.COLOR_ATTACHMENT0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, dst.t);
    gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, dx, dy, r.x0, r.y0, r.x1 - r.x0, r.y1 - r.y0);
  }
  readRGBA(t: Tex, r: Rect = { x0: 0, y0: 0, x1: t.w, y1: t.h }): Uint8Array {
    const gl = this.gl, w = r.x1 - r.x0, h = r.y1 - r.y0, out = new Uint8Array(w * h * 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo(t)); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.pixelStorei(gl.PACK_ALIGNMENT, 4);
    gl.readPixels(r.x0, r.y0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, out); return out;
  }
  /** Read back without stalling the painter: PBO plus fence. */
  async readAsync(t: Tex): Promise<Uint8Array> {
    const gl = this.gl, n = t.w * t.h * 4, b = gl.createBuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo(t)); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.bufferData(gl.PIXEL_PACK_BUFFER, n, gl.STREAM_READ);
    gl.pixelStorei(gl.PACK_ALIGNMENT, 4); gl.readPixels(0, 0, t.w, t.h, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
    for (let i = 0; s && i < 600; i++) {
      await new Promise((r) => setTimeout(r, 6)); const st = gl.clientWaitSync(s, 0, 0);
      if (st === gl.ALREADY_SIGNALED || st === gl.CONDITION_SATISFIED) break;
      if (st === gl.WAIT_FAILED || gl.isContextLost()) break;
    }
    if (s) gl.deleteSync(s);
    const out = new Uint8Array(n); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, b); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, out); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.deleteBuffer(b);
    return out;
  }
}

export function createContext(canvas: HTMLCanvasElement | OffscreenCanvas): { gl: GL } | { error: string } {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, depth: true, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }) as GL | null;
  if (!gl) return { error: 'This browser does not offer WebGL 2, which the oil paint simulation needs. Try an up-to-date Chrome, Safari, Edge or Firefox.' };
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float'))
    return { error: 'This graphics chip cannot draw to floating-point textures, which the oil paint simulation needs.' };
  gl.getExtension('OES_texture_float_linear'); gl.getExtension('EXT_float_blend');
  return { gl };
}
