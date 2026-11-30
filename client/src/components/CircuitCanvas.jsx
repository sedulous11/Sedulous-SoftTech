import { useEffect, useRef } from "react";

/*
  Animated PCB-style background: right-angle traces with light pulses
  travelling along them. Traces near the cursor glow brighter.
  Pauses off-screen and renders a static frame for reduced motion.
*/
const GRID = 28;

function makeTraces(w, h, count) {
  const traces = [];
  const cols = Math.ceil(w / GRID);
  const rows = Math.ceil(h / GRID);
  for (let n = 0; n < count; n++) {
    let x = Math.floor(Math.random() * cols);
    let y = Math.floor(Math.random() * rows);
    const pts = [[x * GRID, y * GRID]];
    let dir = Math.floor(Math.random() * 4);
    const segs = 2 + Math.floor(Math.random() * 4);
    for (let s = 0; s < segs; s++) {
      const len = 2 + Math.floor(Math.random() * 7);
      // alternate straight and 45° moves for a PCB look
      const moves = [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ];
      const [dx, dy] = moves[s % 2 === 0 ? dir : 4 + Math.floor(Math.random() * 4)];
      x += dx * len;
      y += dy * len;
      pts.push([x * GRID, y * GRID]);
      dir = (dir + (Math.random() > 0.5 ? 1 : 3)) % 4;
    }
    // precompute segment lengths
    const lens = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      lens.push(l);
      total += l;
    }
    traces.push({
      pts,
      lens,
      total,
      t: Math.random() * total,
      speed: 0.6 + Math.random() * 1.4,
      amber: Math.random() < 0.12,
    });
  }
  return traces;
}

function pointAt(tr, d) {
  let acc = 0;
  for (let i = 0; i < tr.lens.length; i++) {
    if (acc + tr.lens[i] >= d) {
      const k = (d - acc) / tr.lens[i];
      const [x1, y1] = tr.pts[i];
      const [x2, y2] = tr.pts[i + 1];
      return [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
    }
    acc += tr.lens[i];
  }
  return tr.pts[tr.pts.length - 1];
}

function CircuitCanvas({ density = 1, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let traces = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      traces = makeTraces(w, h, Math.round(((w * h) / 22000) * density));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const tr of traces) {
        const [sx, sy] = tr.pts[0];
        const near = Math.max(0, 1 - Math.hypot(sx - mouse.x, sy - mouse.y) / 320);
        ctx.strokeStyle = `rgba(34,199,245,${0.07 + near * 0.35})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        tr.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        // pads at both ends
        for (const [x, y] of [tr.pts[0], tr.pts[tr.pts.length - 1]]) {
          ctx.fillStyle = `rgba(34,199,245,${0.18 + near * 0.5})`;
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        // pulse with a short tail
        if (!reduce) {
          tr.t = (tr.t + tr.speed) % (tr.total + 120);
          if (tr.t < tr.total) {
            const color = tr.amber ? "255,181,71" : "34,199,245";
            for (let k = 0; k < 10; k++) {
              const d = tr.t - k * 3;
              if (d < 0) break;
              const [px, py] = pointAt(tr, d);
              ctx.fillStyle = `rgba(${color},${(1 - k / 10) * 0.9})`;
              ctx.beginPath();
              ctx.arc(px, py, k === 0 ? 2.2 : 1.6, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };

    resize();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    if (reduce) draw();
    else loop();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

export default CircuitCanvas;
