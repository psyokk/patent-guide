/** 히어로용 SVG 전구 일러스트 (Spline 3D가 없을 때의 대체 이미지) */
export default function Bulb() {
  return (
    <svg viewBox="0 0 200 200" className="relative h-full w-full drop-shadow-2xl">
      <defs>
        <radialGradient id="glass" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fff8e8" />
          <stop offset="45%" stopColor="#ffd58a" />
          <stop offset="100%" stopColor="#ff9f1c" />
        </radialGradient>
        <linearGradient id="base" x1="0" x2="1">
          <stop offset="0%" stopColor="#5b6b8c" />
          <stop offset="50%" stopColor="#c9d2e3" />
          <stop offset="100%" stopColor="#5b6b8c" />
        </linearGradient>
      </defs>
      <path
        d="M100 22c-34 0-60 26-60 58 0 22 11 36 22 48 7 8 11 15 11 24h54c0-9 4-16 11-24 11-12 22-26 22-48 0-32-26-58-60-58z"
        fill="url(#glass)"
      />
      <path
        d="M84 150c0-14-4-30-10-44m42 44c0-14 4-30 10-44M80 104c8 8 32 8 40 0"
        stroke="#b4610b"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
      <ellipse cx="78" cy="62" rx="12" ry="20" fill="#fff" opacity="0.55" transform="rotate(-25 78 62)" />
      <rect x="72" y="152" width="56" height="12" rx="4" fill="url(#base)" />
      <rect x="75" y="166" width="50" height="10" rx="4" fill="url(#base)" />
      <rect x="84" y="178" width="32" height="10" rx="5" fill="#3b4a68" />
    </svg>
  );
}
