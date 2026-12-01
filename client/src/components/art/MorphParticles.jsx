import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/*
  A cloud of cyan dots that flows into the shape of the active icon.
  Each icon is rendered hidden, drawn onto an offscreen canvas and sampled
  for points; the dots then ease from one shape to the next.
*/
const N = 520;
const GRID = 120; // sampling resolution

function samplePoints(svg) {
  return new Promise((resolve) => {
    const clone = svg.cloneNode(true);
    clone.setAttribute("width", GRID);
    clone.setAttribute("height", GRID);
    clone.setAttribute("stroke", "#000");
    clone.setAttribute("stroke-width", "2.4");
    const src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone).replace(/currentColor/g, "#000"));
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = GRID;
      const x = c.getContext("2d");
      x.drawImage(img, 0, 0, GRID, GRID);
      const data = x.getImageData(0, 0, GRID, GRID).data;
      const on = [];
      for (let y = 0; y < GRID; y++) for (let k = 0; k < GRID; k++) if (data[(y * GRID + k) * 4 + 3] > 100) on.push([k / GRID - 0.5, y / GRID - 0.5]);
      const pts = Array.from({ length: N }, () => on[Math.floor(Math.random() * on.length)] || [0, 0]);
      resolve(pts);
    };
    img.src = src;
  });
}

function MorphParticles({ icons, active, className = "" }) {
  const canvasRef = useRef(null);
  const hiddenRef = useRef(null);
  const shapes = useRef([]);
  const activeRef = useRef(active);
  const reduce = useReducedMotion();
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const svgs = [...hiddenRef.current.querySelectorAll("svg")];
    Promise.all(svgs.map(samplePoints)).then((s) => (shapes.current = s));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const dots = Array.from({ length: N }, () => ({ x: (Math.random() - 0.5) * 1.2, y: (Math.random() - 0.5) * 1.2, ph: Math.random() * 6.28 }));
    let raf = 0, t = 0, w = 0;
    const resize = () => {
      w = canvas.getBoundingClientRect().width;
      canvas.width = canvas.height = w * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    // second dot colour follows the theme: pale cyan on navy, deep cyan on white
    let accent = "#7fdcff";
    let tick = 0;
    const readAccent = () => {
      const v = getComputedStyle(canvas).getPropertyValue("--color-brand-deep").trim();
      accent = v === "#0782b0" ? "#0782b0" : "#7fdcff";
    };
    readAccent();
    const frame = () => {
      t += 0.016;
      if (++tick % 60 === 0) readAccent();
      ctx.clearRect(0, 0, w, w);
      const shape = shapes.current[activeRef.current];
      const scale = w * 0.86;
      for (let i = 0; i < N; i++) {
        const d = dots[i];
        if (shape) {
          const [tx, ty] = shape[i];
          d.x += (tx - d.x) * (reduce ? 1 : 0.07);
          d.y += (ty - d.y) * (reduce ? 1 : 0.07);
        }
        const jx = reduce ? 0 : Math.sin(t * 1.6 + d.ph) * 0.006;
        const jy = reduce ? 0 : Math.cos(t * 1.3 + d.ph) * 0.006;
        ctx.globalAlpha = 0.55 + 0.45 * Math.sin(d.ph + t);
        ctx.fillStyle = i % 3 ? "#12b0e6" : accent;
        ctx.fillRect(w / 2 + (d.x + jx) * scale - 1.1, w / 2 + (d.y + jy) * scale - 1.1, 2.2, 2.2);
      }
      ctx.globalAlpha = 1;
      if (visible) raf = requestAnimationFrame(frame);
    };
    let visible = true;
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // only animate while the canvas is on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [reduce]);

  return (
    <>
      <div ref={hiddenRef} aria-hidden="true" className="hidden">
        {icons.map((Icon, i) => <Icon key={i} />)}
      </div>
      <canvas ref={canvasRef} aria-hidden="true" className={className} />
    </>
  );
}

export default MorphParticles;
