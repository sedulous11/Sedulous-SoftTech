import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/* Gentle 3D tilt toward the cursor (max ~6°). Disabled for reduced motion and touch. */
function Tilt({ children, className = "", max = 6, as = "div", ...rest }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 220, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 220, damping: 20 });
  const Tag = motion[as];

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <Tag
      onPointerMove={reduce ? undefined : onMove}
      onPointerLeave={reset}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Tilt;
