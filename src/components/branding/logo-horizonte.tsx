import { useId } from 'react'

interface LogoHorizonteProps {
  orientation?: 'stacked' | 'inline' | 'mark'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  tone?: 'auto' | 'light-bg' | 'dark-bg'
}

const STACKED_SIZE = {
  sm: { text: '1.05rem', svgWidth: 130, svgHeight: 16 },
  md: { text: '1.3rem', svgWidth: 160, svgHeight: 20 },
  lg: { text: '1.7rem', svgWidth: 200, svgHeight: 25 },
  xl: { text: '2.1rem', svgWidth: 250, svgHeight: 31 },
}

const MARK_SIZE = { sm: 26, md: 36, lg: 46, xl: 58 }

const TONE_COLORS = {
  auto: { building: 'var(--fg, #f2ede1)', text: 'var(--fg, #f2ede1)' },
  'dark-bg': { building: '#f2ede1', text: '#f2ede1' },
  'light-bg': { building: '#26201a', text: '#26201a' },
}

const GOLD_TOP = '#eab568'
const GOLD_BOTTOM = '#b97b2e'

function SkylineMark({
  size,
  tone = 'auto',
}: {
  size: number
  tone?: LogoHorizonteProps['tone']
}) {
  const { building } = TONE_COLORS[tone || 'auto']
  const gradientId = useId()

  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GOLD_TOP} />
          <stop offset="100%" stopColor={GOLD_BOTTOM} />
        </linearGradient>
      </defs>
      <circle
        cx="30"
        cy="24"
        r="17"
        fill={`url(#${gradientId})`}
        opacity={0.92}
      />
      <g
        stroke={building}
        strokeWidth={2}
        fill="none"
        strokeLinejoin="round"
      >
        <path d="M6 52 L6 40 L16 40 L16 52" />
        <path d="M22 52 L22 30 L34 30 L34 52" />
        <path d="M40 52 L40 38 L54 38 L54 52" />
      </g>
      <line
        x1="2"
        y1="52"
        x2="58"
        y2="52"
        stroke={GOLD_BOTTOM}
        strokeWidth={2}
      />
    </svg>
  )
}

export function LogoHorizonte({
  orientation = 'stacked',
  size = 'md',
  className,
  tone = 'auto',
}: LogoHorizonteProps) {
  const { text: textColor } = TONE_COLORS[tone]

  if (orientation === 'mark') {
    return (
      <span className={className} style={{ display: 'inline-flex' }}>
        <SkylineMark size={MARK_SIZE[size]} tone={tone} />
      </span>
    )
  }

  if (orientation === 'inline') {
    const mark = MARK_SIZE[size]
    const text =
      size === 'sm'
        ? '1.05rem'
        : size === 'lg'
          ? '1.55rem'
          : size === 'xl'
            ? '1.9rem'
            : '1.3rem'
    return (
      <span
        className={className}
        style={{ display: 'inline-flex', alignItems: 'center', gap: mark * 0.28 }}
      >
        <SkylineMark size={mark} tone={tone} />
        <span
          style={{
            fontWeight: 700,
            letterSpacing: '-0.01em',
            fontSize: text,
            color: textColor,
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          Lumenimob
        </span>
      </span>
    )
  }

  const { text, svgWidth, svgHeight } = STACKED_SIZE[size]
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
      }}
    >
      <span
        style={{
          fontWeight: 700,
          letterSpacing: '-0.01em',
          fontSize: text,
          color: textColor,
          lineHeight: 1,
        }}
      >
        Lumenimob
      </span>
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 240 34"
        aria-hidden="true"
      >
        <g
          stroke={GOLD_TOP}
          strokeWidth={1.6}
          fill="none"
          strokeLinejoin="round"
          opacity={0.92}
        >
          <path d="M2 30 L2 20 L16 20 L16 30" />
          <path d="M26 30 L26 8 L44 8 L44 30" />
          <path d="M52 30 L52 22 L62 22 L62 14 L74 14 L74 30" />
          <path d="M84 30 L84 2 L102 2 L102 30" />
          <path d="M110 30 L110 24 L120 24 L120 16 L134 16 L134 30" />
          <path d="M144 30 L144 10 L160 10 L160 30" />
          <path d="M168 30 L168 18 L180 18 L180 30" />
          <path d="M188 30 L188 6 L206 6 L206 30" />
          <path d="M214 30 L214 22 L228 22 L228 30" />
        </g>
        <line
          x1="0"
          y1="30"
          x2="240"
          y2="30"
          stroke={GOLD_BOTTOM}
          strokeWidth={1.4}
          opacity={0.9}
        />
      </svg>
    </span>
  )
}
