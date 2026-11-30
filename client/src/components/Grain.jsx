/* Very faint film grain over dark photo areas (hero, banners, footer). Pure CSS, no image file. */
function Grain({ className = "" }) {
  return <span aria-hidden="true" className={`grain ${className}`} />;
}

export default Grain;
