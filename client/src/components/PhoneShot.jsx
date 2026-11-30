/* App screenshots from the old portfolio already include a phone frame */
function PhoneShot({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`h-auto w-full rounded-[14px] drop-shadow-[0_24px_30px_rgba(11,33,53,.28)] ${className}`}
    />
  );
}

export default PhoneShot;
