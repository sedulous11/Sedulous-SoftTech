/* Icon in a glowing cyan badge; reacts when its parent .group is hovered */
function IconBadge({ icon: Icon, size = "md" }) {
  const box = size === "lg" ? "size-16 rounded-2xl" : "size-14 rounded-[14px]";
  const ico = size === "lg" ? "size-7" : "size-6";
  return (
    <span className="relative inline-grid">
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${box} bg-brand opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60`}
      />
      <span
        className={`relative grid ${box} place-items-center bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_10px_24px_-10px_rgba(18,176,230,.8)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]`}
      >
        <Icon aria-hidden="true" className={ico} />
      </span>
    </span>
  );
}

export default IconBadge;
