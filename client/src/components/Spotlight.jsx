/* Card whose glow and border light follow the cursor (see .spotlight in index.css) */
function Spotlight({ as: Tag = "div", className = "", children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onPointerMove={onMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export default Spotlight;
