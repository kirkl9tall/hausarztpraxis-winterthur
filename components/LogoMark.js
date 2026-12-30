/* The sign of the logo without its lettering, drawn as SVG so it is sharp at every size.
   When the page opens, its blocks come together one after the other. */
export default function LogoMark() {
  return (
    <svg className="logoMark" viewBox="20 40 1135 840" aria-hidden="true">
      <path className="markNavy markDown" d="M60 40h212v820H60z" />
      <path className="markSky markRight" d="M20 340h1050v215H20z" />
      <path className="markSky markUp" d="M436 40h215v820H436z" />
      <path className="markNavy markLeft" d="M676 40A290 335 0 0 1 676 710V555A132 180 0 0 0 676 195z" />
      <circle className="markDot" cx="1075" cy="800" r="80" />
    </svg>
  );
}
