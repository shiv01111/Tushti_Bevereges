interface LogoProps {
  /** "light" = for dark backgrounds (gold + white text), "dark" = for light backgrounds (gold + dark text) */
  variant?: "light" | "dark";
  /** show the "BEVERAGES" sub-text */
  showSub?: boolean;
  className?: string;
}

/**
 * Faithful recreation of the TUSHTI Beverages brand mark:
 * ornate gold emblem (stylised "T" with juice splash + crown) above
 * an elegant serif "TUSHTÍ" wordmark with "BEVERAGES" beneath.
 */
export default function Logo({ variant = "dark", showSub = true, className = "" }: LogoProps) {
  const wordColor = variant === "light" ? "#FFFFFF" : "#3D2B1F";
  const subColor = variant === "light" ? "#E8C97A" : "#9A7B3F";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Emblem */}
      <svg width="40" height="44" viewBox="0 0 80 88" fill="none" className="flex-shrink-0">
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4D58A" />
            <stop offset="45%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#9A7B1F" />
          </linearGradient>
        </defs>

        {/* Crown of droplets */}
        <circle cx="40" cy="9" r="4" fill="url(#goldGrad)" />
        <circle cx="28" cy="14" r="3" fill="url(#goldGrad)" />
        <circle cx="52" cy="14" r="3" fill="url(#goldGrad)" />

        {/* Top bar of the T */}
        <rect x="20" y="22" width="40" height="9" rx="4.5" fill="url(#goldGrad)" />

        {/* Stem of the T flowing into a splash */}
        <path
          d="M36 31 L36 56 C36 64 30 66 26 70 C33 69 37 66 40 61 C43 66 47 69 54 70 C50 66 44 64 44 56 L44 31 Z"
          fill="url(#goldGrad)"
        />

        {/* Leaf sprout */}
        <path d="M40 31 C46 26 54 27 58 22 C56 30 49 34 40 33 Z" fill="url(#goldGrad)" opacity="0.85" />

        {/* Splash droplets */}
        <circle cx="22" cy="76" r="2.5" fill="url(#goldGrad)" />
        <circle cx="58" cy="76" r="2.5" fill="url(#goldGrad)" />
        <circle cx="40" cy="80" r="3" fill="url(#goldGrad)" />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className="font-bold tracking-tight"
          style={{
            color: wordColor,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "1.35rem",
            letterSpacing: "0.02em",
          }}
        >
          TUSHT<span style={{ fontStyle: "italic" }}>Í</span>
        </span>
        {showSub && (
          <span
            className="font-semibold uppercase"
            style={{ color: subColor, fontSize: "0.5rem", letterSpacing: "0.45em", marginTop: "2px" }}
          >
            Beverages
          </span>
        )}
      </div>
    </div>
  );
}
