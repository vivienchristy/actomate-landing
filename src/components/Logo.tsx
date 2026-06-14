type LogoProps = {
  /** Pixel size of the square mark. */
  size?: number;
  /** Render the "actomate" wordmark next to the mark. */
  showText?: boolean;
  /** Tailwind classes for the wordmark text. */
  textClassName?: string;
  className?: string;
};

export default function Logo({
  size = 24,
  showText = false,
  textClassName = "text-[32px] font-bold text-n900",
  className = "",
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        fill="none"
        role="img"
        aria-label="Actomate logo"
      >
        <rect x="0" y="0" width="9.3" height="9.3" fill="#69d2e6" />
        <rect x="10.7" y="0" width="5.9" height="5.9" fill="#f68834" />
        <rect x="17.1" y="6.4" width="2.9" height="2.9" fill="#f68834" />
        <rect x="0" y="10.7" width="9.3" height="9.3" fill="#a4ded7" />
        <rect x="10.7" y="10.7" width="9.3" height="9.3" fill="#e1e6cf" />
      </svg>
      {showText && <span className={textClassName}>actomate</span>}
    </span>
  );
}
