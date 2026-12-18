export function Scribble({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 54" width="280" height="46" aria-hidden="true" className={`mx-auto -mt-1 block ${className}`} style={{ width: 280, height: 46 }}>
      <g fill="none" stroke="#e06b2d" strokeLinecap="round">
        <path d="M86 13c24-7 58-6 92 0" strokeWidth="3.6" />
        <path d="M24 28c52-10 128-8 228 1" strokeWidth="4.2" />
        <path d="M62 43c42-8 102-6 164 2" strokeWidth="3.6" />
      </g>
    </svg>
  )
}
