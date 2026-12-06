import type { Posture } from '../data/prayer'

const S = '#e9dcb4'

function Person({ posture }: { posture: Posture }) {
  const line = { stroke: S, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' }
  switch (posture) {
    case 'ruku':
      return (
        <g {...line}>
          <circle cx="170" cy="96" r="13" />
          <path d="M80 100 L153 100" />
          <path d="M80 100 L80 186" />
          <path d="M150 102 L86 142" />
        </g>
      )
    case 'sujud':
      return (
        <g {...line}>
          <circle cx="178" cy="172" r="13" />
          <path d="M52 184 L100 184 L92 132 L150 160" />
          <path d="M150 160 L166 180 L192 186" />
        </g>
      )
    case 'jalsa':
    case 'sit':
    case 'salam':
      return (
        <g {...line}>
          <circle cx={posture === 'salam' ? 104 : 96} cy="84" r="13" />
          <path d="M72 184 L150 184" />
          <path d="M92 168 L150 178" />
          <path d="M92 168 L94 98" />
          <path d="M94 108 L122 140 L146 160" />
          {posture === 'salam' && <path d="M130 70 Q146 60 162 70 M156 62 L163 70 L154 75" strokeWidth="4" />}
          {posture === 'sit' && <path d="M146 160 L152 146" strokeWidth="4" />}
        </g>
      )
    case 'takbir':
      return (
        <g {...line}>
          <circle cx="120" cy="36" r="13" />
          <path d="M120 50 L120 112 L116 186 L140 186" />
          <path d="M120 64 L136 58 L134 40" />
        </g>
      )
    case 'qawma':
      return (
        <g {...line}>
          <circle cx="120" cy="36" r="13" />
          <path d="M120 50 L120 112 L116 186 L140 186" />
          <path d="M120 64 L122 90 L124 112" />
        </g>
      )
    default: // fold
      return (
        <g {...line}>
          <circle cx="120" cy="36" r="13" />
          <path d="M120 50 L120 112 L116 186 L140 186" />
          <path d="M120 64 L130 88 L142 100 L124 100" />
        </g>
      )
  }
}

export function Figure({ posture, className = '' }: { posture: Posture; className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={className}
      role="img"
      aria-label={`Illustration av ställningen: ${posture}`}
    >
      <rect x="20" y="186" width="200" height="8" rx="4" fill="#2f5d50" />
      <g key={posture} className="fig-in">
        <Person posture={posture} />
      </g>
    </svg>
  )
}
