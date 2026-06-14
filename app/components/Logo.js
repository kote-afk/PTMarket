// Логотип PTMarket — ручка-мод контуром (см. логотип сообщества PenTricks).
// stroke использует currentColor, поэтому цвет задаётся через className родителя.
// withText=true рисует «PT» на корпусе — для крупных размеров; в мелких (навбар) выключено.
export default function Logo({ size = 40, strokeWidth = 5, withText = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-20 -20 270 270"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g
        transform="rotate(-26 110 110)"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M14 110 C 60 92 110 88 160 88 L 182 88 Q 204 88 204 110 Q 204 132 182 132 L 160 132 C 110 132 60 128 14 110 Z" />
        <path d="M176 90 Q 184 89 184 83 L 184 82 Q 184 78 179 78 L 126 78 Q 119 78 119 83 Q 119 88 126 88 L 168 88" />
        <path d="M202 104 L 214 104 Q 218 104 218 108 L 218 112 Q 218 116 214 116 L 202 116" />
      </g>
      {withText && (
        <text
          transform="rotate(-26 110 110)"
          x="120"
          y="110"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="26"
          fill="currentColor"
        >
          PT
        </text>
      )}
    </svg>
  )
}
