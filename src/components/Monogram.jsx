/** The HK monogram, rendered from an alpha mask so it inherits `color`. */
const Monogram = ({ className = '', label }) => (
  <span
    className={`monogram ${className}`}
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
  />
);

export default Monogram;
