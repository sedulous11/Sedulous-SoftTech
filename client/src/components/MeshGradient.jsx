import { useEffect, useRef } from "react";

/*
  Stripe-style flowing gradient rendered with a tiny WebGL shader (no library).
  Colours blend through layered noise and drift slowly over time.
  Falls back to a static CSS gradient when WebGL is unavailable,
  and renders a single still frame for "reduce motion".
*/

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 r; uniform float t;
uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3; uniform vec3 c4;

vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec2 mod289(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec3 permute(vec3 x){ return mod289(((x*34.0)+1.0)*x); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main(){
  vec2 uv = gl_FragCoord.xy / r;
  vec2 q = vec2(uv.x * (r.x / r.y) * 0.55, uv.y);
  float s = t * 0.045;
  float n1 = snoise(q * 1.3 + vec2(s, -s * 0.7));
  float n2 = snoise(q * 1.9 + vec2(-s * 0.8, s) + n1 * 0.35);
  float n3 = snoise(q * 0.9 + vec2(s * 0.5, s * 0.3) + n2 * 0.4);

  vec3 col = c0;
  col = mix(col, c1, smoothstep(-0.35, 0.65, n1));
  col = mix(col, c2, smoothstep(-0.1, 0.8, n2) * 0.85);
  col = mix(col, c3, smoothstep(0.15, 0.95, n3) * 0.75);
  col = mix(col, c4, smoothstep(0.45, 1.0, n1 * n2 + 0.35) * 0.6);
  // gentle grain to avoid banding
  float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (g - 0.5) * 0.025;
  gl_FragColor = vec4(col, 1.0);
}`;

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

const PALETTES = {
  brand: ["#0e8fd0", "#5b6cff", "#7fe0ff", "#a35cf0", "#36d1ff"],
  ocean: ["#0a2540", "#12a5d6", "#5b6cff", "#0d3b66", "#7fe0ff"],
  dusk: ["#5b6cff", "#a35cf0", "#12a5d6", "#ff8fb1", "#7fe0ff"],
};

function MeshGradient({ palette = "brand", className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    PALETTES[palette].forEach((c, i) => gl.uniform3fv(gl.getUniformLocation(prog, `c${i}`), hex(c)));

    const resize = () => {
      // render at reduced resolution: the gradient is soft, so this is invisible and much cheaper
      const scale = 0.5;
      canvas.width = Math.max(1, canvas.offsetWidth * scale);
      canvas.height = Math.max(1, canvas.offsetHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uR, canvas.width, canvas.height);
    };

    let raf = 0;
    let visible = true;
    const start = performance.now() - 20000;
    const frame = (now) => {
      if (visible) {
        gl.uniform1f(uT, (now - start) / 1000);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    resize();
    canvas.dataset.ready = "true";
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [palette]);

  const [a, b, , d] = PALETTES[palette];
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 ${className}`}
      style={{ background: `linear-gradient(120deg, ${a}, ${b} 55%, ${d})` }}
    >
      <canvas ref={ref} className="h-full w-full" />
    </div>
  );
}

export default MeshGradient;
