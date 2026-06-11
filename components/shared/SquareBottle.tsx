interface SquareBottleProps {
  /** liquid color (juice) */
  color: string;
  colorDark?: string;
  /** flavour name shown on label */
  flavour: string;
  /** fruit emoji shown on label */
  emoji: string;
  volume?: string;
  width?: number;
  className?: string;
}

/**
 * Faithful SVG of the real TUSHTI square PET juice bottle:
 * square clear body, white screw cap, cream arched label with
 * gold TUSHTI mark, fruit splash and flavour script.
 */
export default function SquareBottle({
  color,
  colorDark,
  flavour,
  emoji,
  volume = "250ml",
  width = 150,
  className = "",
}: SquareBottleProps) {
  const dark = colorDark || color;
  const id = flavour.replace(/\s/g, "");

  return (
    <svg
      width={width}
      height={width * 2.4}
      viewBox="0 0 150 360"
      fill="none"
      className={className}
      style={{ filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.28))" }}
    >
      <defs>
        <linearGradient id={`liq${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={dark} />
          <stop offset="45%" stopColor={color} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`cap${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E4E4E4" />
        </linearGradient>
        <linearGradient id={`gold${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8C97A" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>

      {/* Cap */}
      <rect x="52" y="6" width="46" height="30" rx="4" fill={`url(#cap${id})`} stroke="#D0D0D0" strokeWidth="0.5" />
      {/* cap ridges */}
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={i} x1={55 + i * 6} y1="8" x2={55 + i * 6} y2="34" stroke="#D8D8D8" strokeWidth="0.8" />
      ))}

      {/* Neck */}
      <rect x="58" y="36" width="34" height="18" rx="2" fill={color} opacity="0.25" />
      <rect x="54" y="40" width="42" height="6" rx="3" fill="#FFFFFF" opacity="0.6" />

      {/* Shoulders */}
      <path d="M40 78 Q40 56 60 54 L90 54 Q110 56 110 78 Z" fill={`url(#liq${id})`} />

      {/* Square body */}
      <rect x="32" y="76" width="86" height="266" rx="14" fill={`url(#liq${id})`} />

      {/* Glass highlight */}
      <rect x="40" y="84" width="14" height="248" rx="7" fill="#FFFFFF" opacity="0.18" />
      <rect x="100" y="84" width="6" height="248" rx="3" fill="#000000" opacity="0.06" />

      {/* ── Cream arched label ── */}
      <g>
        {/* Arched cream panel */}
        <path
          d="M44 150
             Q44 120 75 118
             Q106 120 106 150
             L106 300
             Q106 308 98 308
             L52 308
             Q44 308 44 300 Z"
          fill="#FBF6EC"
          stroke={`url(#gold${id})`}
          strokeWidth="1.2"
        />

        {/* Gold emblem (mini T + crown) */}
        <circle cx="75" cy="138" r="2" fill={`url(#gold${id})`} />
        <circle cx="69" cy="141" r="1.5" fill={`url(#gold${id})`} />
        <circle cx="81" cy="141" r="1.5" fill={`url(#gold${id})`} />
        <rect x="67" y="145" width="16" height="3.5" rx="1.75" fill={`url(#gold${id})`} />
        <path d="M72 148 L72 158 Q72 161 70 162 Q74 161 75 159 Q76 161 80 162 Q78 161 78 158 L78 148 Z" fill={`url(#gold${id})`} />

        {/* TUSHTI wordmark */}
        <text x="75" y="176" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3D2B1F" fontFamily="Georgia, serif" letterSpacing="1">TUSHTÍ</text>
        <text x="75" y="186" textAnchor="middle" fontSize="5" fontWeight="600" fill="#9A7B3F" fontFamily="Georgia, serif" letterSpacing="3">BEVERAGES</text>

        {/* veg dot */}
        <rect x="52" y="194" width="9" height="9" rx="1.5" fill="none" stroke="#15803D" strokeWidth="1" />
        <circle cx="56.5" cy="198.5" r="2.5" fill="#15803D" />

        {/* Fruit emoji */}
        <text x="75" y="232" textAnchor="middle" fontSize="34" fontFamily="system-ui">{emoji}</text>

        {/* Flavour name script */}
        <text x="75" y="262" textAnchor="middle" fontSize="17" fontWeight="800" fill={dark} fontFamily="Georgia, serif" fontStyle="italic">{flavour}</text>
        <text x="75" y="278" textAnchor="middle" fontSize="11" fontWeight="700" fill={color} fontFamily="Georgia, serif" fontStyle="italic">Juice</text>

        {/* volume */}
        <text x="98" y="300" textAnchor="end" fontSize="7" fontWeight="700" fill="#6B5B45" fontFamily="system-ui">{volume}</text>
      </g>
    </svg>
  );
}
