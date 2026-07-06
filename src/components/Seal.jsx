/** Hanko-style vermillion seal — a quiet Japanese accent. */
export default function Seal({ size = 56, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="熊野の落款"
      className={className}
    >
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        rx="8"
        fill="none"
        stroke="#9F2F22"
        strokeWidth="4"
      />
      <text
        x="50"
        y="40"
        textAnchor="middle"
        fontFamily="'Shippori Mincho', serif"
        fontSize="34"
        fill="#9F2F22"
      >
        熊
      </text>
      <text
        x="50"
        y="82"
        textAnchor="middle"
        fontFamily="'Shippori Mincho', serif"
        fontSize="34"
        fill="#9F2F22"
      >
        野
      </text>
    </svg>
  )
}
