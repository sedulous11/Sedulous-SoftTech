import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/*
  A slowly turning globe made of glowing cyan dots. Dots near the pointer are
  pushed outwards, so the sphere ripples as the mouse moves across it.
  Plain canvas, no libraries; pauses when off screen.
*/
function ParticleGlobe({ className = "", count = 1500 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // points evenly spread on a sphere (Fibonacci lattice)
    const pts = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = i * 2.399963;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r, push: 0 };
    });
    let w = 0, h = 0, raf = 0, angle = 0, visible = true;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const b = canvas.getBoundingClientRect();
      w = b.width; h = b.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = (e) => {
      const b = canvas.getBoundingClientRect();
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top;
    };
    const leave = () => { mouse.x = mouse.y = -9999; };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.42;
      const cx = w / 2, cy = h / 2;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const tilt = 0.35, ct = Math.cos(tilt), st = Math.sin(tilt);
      for (const p of pts) {
        // rotate around Y, then tilt around X
        const x1 = p.x * cos - p.z * sin;
        const z1 = p.x * sin + p.z * cos;
        const y1 = p.y * ct - z1 * st;
        const z2 = p.y * st + z1 * ct;
        let sx = cx + x1 * R, sy = cy + y1 * R;
        // pointer ripple
        const dx = sx - mouse.x, dy = sy - mouse.y;
        const d = Math.hypot(dx, dy);
        const target = d < 90 ? (1 - d / 90) * 26 : 0;
        p.push += (target - p.push) * 0.12;
        if (p.push > 0.1 && d > 0) { sx += (dx / d) * p.push; sy += (dy / d) * p.push; }
        const depth = (z2 + 1) / 2; // 0 back … 1 front
        ctx.globalAlpha = 0.18 + depth * 0.82;
        ctx.fillStyle = depth > 0.55 ? "#d6f5ff" : "#38c6f4";
        const s = 0.9 + depth * 2.2;
        ctx.beginPath();
        ctx.arc(sx, sy, s / 2, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) angle += 0.0025;
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };

    resize();
    frame();
    const ro = new ResizeObserver(() => { resize(); if (reduce) frame(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [count, reduce]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

export default ParticleGlobe;
