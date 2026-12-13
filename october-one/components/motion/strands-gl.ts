// The logo's two lines as two strands of light that wind around each other.
// Plain WebGL points, so no 3D library has to be downloaded.
const vertex = `
attribute vec4 p;          // position along strand (0..1), strand (0, 1 or 2 = dust), two random numbers
attribute float r;
uniform float time, ratio, dpr, lift;
uniform vec2 look;
varying float vAlpha, vStrand;
void main() {
  float x = (p.x * 2.0 - 1.0) * 2.6;
  vec3 pos;
  if (p.y < 1.5) {
    float a = p.x * 7.5 + time * 0.35 + p.y * 3.14159;
    float swell = 0.16 + 0.24 * sin(p.x * 3.14159);
    float spread = 0.015 + 0.09 * r * r * r;
    pos = vec3(x, sin(a) * swell + (p.z - 0.5) * spread, cos(a) * swell * 1.6 + (p.w - 0.5) * spread);
  } else {
    pos = vec3((p.x * 2.0 - 1.0) * 3.0, (p.z - 0.5) * 2.4 + sin(time * 0.12 + r * 6.28) * 0.08, (p.w - 0.5) * 2.4);
  }
  pos.y += lift;
  float yaw = look.x * 0.28, pitch = look.y * 0.18;
  pos.xz = mat2(cos(yaw), -sin(yaw), sin(yaw), cos(yaw)) * pos.xz;
  pos.yz = mat2(cos(pitch), -sin(pitch), sin(pitch), cos(pitch)) * pos.yz;
  float depth = 3.0 - pos.z;
  gl_Position = vec4(pos.x * 2.2 / ratio / depth * min(ratio, 1.6), pos.y * 2.2 / depth, 0.0, 1.0);
  gl_PointSize = (p.y < 1.5 ? 4.0 + 11.0 * r * r * r : 2.0 + 6.0 * r) * dpr * 2.4 / depth;
  vAlpha = (p.y < 1.5 ? 0.95 - 0.45 * r : 0.34) * smoothstep(5.0, 2.0, depth) * smoothstep(0.0, 0.12, p.x) * smoothstep(1.0, 0.88, p.x);
  vStrand = p.y;
}`;

const fragment = `
precision mediump float;
varying float vAlpha, vStrand;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float glow = smoothstep(0.5, 0.0, d);
  vec3 violet = vec3(0.663, 0.545, 1.0), red = vec3(1.0, 0.29, 0.36);
  vec3 colour = vStrand > 0.5 && vStrand < 1.5 ? red : violet;
  gl_FragColor = vec4(colour, glow * glow * vAlpha);
}`;

export function startStrands(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const small = matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const count = small ? 1200 : 3600;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const data = new Float32Array(count * 5);
  for (let i = 0; i < count; i++) {
    const dust = i % 9 === 0;
    data.set([random(), dust ? 2 : i % 2, random(), random(), random()], i * 5);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  for (const [name, size, offset] of [["p", 4, 0], ["r", 1, 16]] as const) {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 20, offset);
  }
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const [uTime, uRatio, uDpr, uLift, uLook] = ["time", "ratio", "dpr", "lift", "look"].map(u);

  const target = { x: 0, y: 0 }, look = { x: 0, y: 0 };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    target.x = (e.clientX / innerWidth) * 2 - 1;
    target.y = (e.clientY / innerHeight) * 2 - 1;
  };
  addEventListener("pointermove", move, { passive: true });

  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const interval = small ? 1000 / 30 : 0;
  let frame = 0, last = 0, clock = 0;
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    if (now - last < interval) return;
    clock += Math.min(now - last, 100) / 1000;
    last = now;
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    look.x += (target.x - look.x) * 0.04;
    look.y += (target.y - look.y) * 0.04;
    gl.uniform1f(uTime, clock);
    gl.uniform1f(uRatio, w / h);
    gl.uniform1f(uDpr, dpr);
    gl.uniform1f(uLift, Number(canvas.dataset.lift || 0));
    gl.uniform2f(uLook, look.x, look.y);
    gl.drawArrays(gl.POINTS, 0, count);
    canvas.dataset.frames = String(Number(canvas.dataset.frames || 0) + 1);
    canvas.classList.add("strands-on");
  };

  return {
    play() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); } },
    pause() { cancelAnimationFrame(frame); frame = 0; },
    destroy() { this.pause(); removeEventListener("pointermove", move); gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
