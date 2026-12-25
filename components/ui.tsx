import type { ReactNode } from 'react'
import { money, chartColors } from '../data'

export const paths: Record<string, string> = {
  home: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  wallet:
    'M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h15v10H6a3 3 0 0 1-3-3V7m18 6h-5a2 2 0 0 0 0 4h5m-4-2h.01',
  chart: 'M3 3v18h18M7 15l5-5 4 3 5-7m-5 0h5v5',
  book: 'M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  spark: 'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Zm7 0v4m-2-2h4',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8m-11 11a2 2 0 0 0 4 0',
  plus: 'M12 5v14M5 12h14',
  bank: 'M3 9h18L12 3 3 9Zm2 12h14M6 12v6m6-6v6m6-6v6',
  up: 'M7 17 17 7M8 7h9v9',
  out: 'M7 7l10 10M8 17h9V8',
  target: 'M22 12A10 10 0 1 1 12 2m7 10a7 7 0 1 1-7-7m3 7a3 3 0 1 1-3-3m0 3 8-8m-4 0h4v4',
  cup: 'M3 8h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zm14 1h2a2 2 0 0 1 0 4h-2M3 21h17M7 2v3m5-3v3',
  close: 'm6 6 12 12M18 6 6 18',
  upload: 'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5',
  check: 'm5 12 4 4L19 6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  send: 'm3 3 19 9-19 9 4-9-4-9Zm4 9h15',
  info: 'M12 11v5m0-8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z',
  image: 'M3 3h18v18H3zm0 14 6-6 5 5 3-3 4 4M8 8h.01',
  card: 'M3 5h18v14H3zm0 5h18m-14 5h4',
}
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={paths[name] || paths.info} />
    </svg>
  )
}
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-[25px] font-extrabold tracking-[-.06em] text-navy">
      <span className="grid size-9 place-items-center rounded-[11px] bg-brand text-white">
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m4 7 5.1 10.2a1 1 0 0 0 1.8 0L17 5H13.7l-3.7 8-3-6H4Z"
            fill="currentColor"
          />
          <path
            d="m14.3 15.8 2.1 1.6a1 1 0 0 0 1.5-.3L22 8.5h-3.1l-3 6.2-1.6 1.1Z"
            fill="#a9b5ff"
          />
        </svg>
      </span>
      velora<span className="-ml-2 text-brand">.</span>
    </span>
  )
}
export const field =
  'min-h-11 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted'
export const panel =
  'rounded-[20px] border border-line bg-white shadow-[0_2px_6px_#14265a05]'
export const title =
  'font-display text-[19px] font-extrabold tracking-[-.035em] text-navy'
export const solid =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-[#1d2ba8] disabled:opacity-50'
export const ghost =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-3.5 text-sm font-bold text-ink hover:border-brand hover:text-brand'
export const link =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-brand hover:underline'
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      {children}
    </label>
  )
}
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#ebf8f2] px-2 py-1 text-xs font-bold text-mint">
      {children}
    </span>
  )
}
export function Tile({ icon, tone = 'indigo' }: { icon: string; tone?: string }) {
  const tones: Record<string, string> = {
    indigo: 'bg-[#eef0ff] text-brand',
    green: 'bg-[#e8f7f1] text-mint',
    orange: 'bg-[#fff2e8] text-[#a14c20]',
    blue: 'bg-[#eaf3ff] text-[#245c9d]',
  }
  return (
    <span
      className={`grid size-10 shrink-0 place-items-center rounded-xl ${tones[tone]}`}
    >
      <Icon name={icon} size={19} />
    </span>
  )
}
export function Orbital() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -right-[118px] -top-[22px] h-[275px] w-[480px] opacity-40 sm:-right-12 sm:opacity-100 lg:right-0"
      viewBox="0 0 480 275"
      fill="none"
    >
      <defs>
        <linearGradient
          id="orb"
          x1="201"
          y1="56"
          x2="373"
          y2="242"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#566bfc" />
          <stop offset="1" stopColor="#182b7a" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="trail"
          x1="95"
          y1="210"
          x2="425"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#798bff" stopOpacity="0" />
          <stop offset=".72" stopColor="#a5b5ff" />
          <stop offset="1" stopColor="#c6d1ff" />
        </linearGradient>
        <pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse">
          <path d="M23 0H0v23" stroke="#8b9eff" strokeOpacity=".15" />
        </pattern>
        <radialGradient id="fade">
          <stop stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="gridfade">
          <rect width="480" height="275" fill="url(#fade)" />
        </mask>
      </defs>
      <rect width="480" height="275" fill="url(#grid)" mask="url(#gridfade)" />
      <circle
        cx="300"
        cy="138"
        r="88"
        fill="url(#orb)"
        fillOpacity=".5"
        stroke="#7085ff"
        strokeOpacity=".37"
      />
      <circle cx="300" cy="138" r="66" stroke="#8d9cf9" strokeOpacity=".23" />
      <circle cx="300" cy="138" r="44" stroke="#8d9cf9" strokeOpacity=".23" />
      <ellipse
        cx="300"
        cy="138"
        rx="134"
        ry="53"
        transform="rotate(-23 300 138)"
        stroke="#a0afff"
        strokeOpacity=".43"
      />
      <ellipse
        cx="300"
        cy="138"
        rx="157"
        ry="73"
        transform="rotate(-23 300 138)"
        stroke="#8395ff"
        strokeOpacity=".25"
        strokeDasharray="3 6"
      />
      <path
        d="M95 210 165 181 215 189 260 143 300 151 350 104 382 106 424 62m-25 4 25-4-4 25"
        stroke="url(#trail)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="260" cy="143" r="4" fill="#d0d9ff" />
      <circle cx="350" cy="104" r="5" fill="#c5d0ff" />
      <circle cx="191" cy="103" r="3" fill="#8c9dff" />
      <circle cx="393" cy="177" r="3" fill="#8c9dff" />
      <path
        d="M355 39v16m-8-8h16M228 67v12m-6-6h12M433 139v12m-6-6h12"
        stroke="#a4b4ff"
        strokeLinecap="round"
      />
    </svg>
  )
}
export function Trend({
  income,
  spend,
  period,
  portfolio = false,
  benchmark = false,
  priceScale = false,
}: {
  income: number
  spend: number
  period: string
  portfolio?: boolean
  benchmark?: boolean
  priceScale?: boolean
}) {
  const grid = [22, 59, 96, 133, 170]
  const x = [52, 128, 204, 280, 356, 432]
  const unit = priceScale
    ? Math.max(1, Math.ceil(income / 40) * 10)
    : Math.max(1000, Math.ceil(Math.max(income, spend) / 4000) * 1000)
  const max = unit * 4
  const dates = Array.from({ length: 6 }, (_, i) =>
    new Date(
      new Date().getFullYear(),
      new Date().getMonth() - (5 - i) * (period === '6 months' ? 1 : 2),
      1,
    ).toLocaleDateString('en-US', { month: 'short' }),
  )
  const lines = portfolio
    ? [
        [0.64, 0.7, 0.68, 0.83, 0.88, 1].map((n) => income * n),
        [0.64, 0.69, 0.73, 0.76, 0.82, 0.92].map((n) => income * n),
      ]
    : [
        [0.69, 0.81, 0.74, 0.94, 0.89, 1].map((n) => income * n),
        [0.74, 0.87, 0.74, 0.91, 0.84, 1].map((n) => spend * n),
      ]
  if (period === '12 months')
    lines.forEach((series, j) =>
      series.forEach((v, i) => {
        if (i < 5) series[i] = v * (0.78 + i * 0.043 + j * 0.02)
      }),
    )
  const dots = (series: number[]) => series.map((v, i) => [x[i], 170 - (v / max) * 148])
  const curve = (pts: number[][]) =>
    pts
      .map(([a, b], i) => {
        if (!i) return `M${a} ${b}`
        const [c, d] = pts[i - 1]
        return `C${(a + c) / 2} ${d},${(a + c) / 2} ${b},${a} ${b}`
      })
      .join(' ')
  const first = curve(dots(lines[0]))
  return (
    <svg
      viewBox="0 0 452 200"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label={
        portfolio
          ? 'Illustrative portfolio value trend'
          : 'Illustrative historical cash flow with current income and spending'
      }
    >
      <defs>
        <linearGradient id={portfolio ? 'portfolioFill' : 'cashFill'} x2="0" y2="1">
          <stop stopColor="#6374f4" stopOpacity=".19" />
          <stop offset="1" stopColor="#6374f4" stopOpacity=".025" />
        </linearGradient>
      </defs>
      {grid.map((y, i) => (
        <g key={y}>
          <line x1="51" x2="432" y1={y} y2={y} stroke="#e7ebf4" strokeDasharray="4 4" />
          <text x="0" y={y + 4} fill="#56647a" fontSize="12">
            {priceScale
              ? money(unit * (4 - i))
              : i === 4
                ? '$0'
                : `$${(unit * (4 - i)) / 1000}k`}
          </text>
        </g>
      ))}
      <path
        d={`${first} L432 170 H52 Z`}
        fill={`url(#${portfolio ? 'portfolioFill' : 'cashFill'})`}
      />
      {(!portfolio || benchmark) && (
        <path
          d={curve(dots(lines[1]))}
          fill="none"
          stroke="#7d93ee"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
      )}
      <path
        d={first}
        fill="none"
        stroke="#3548da"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {dots(lines[0]).map(([a, b], i) => (
        <circle
          key={a}
          cx={a}
          cy={b}
          r={i === 5 ? 4 : 3}
          fill="white"
          stroke="#3548da"
          strokeWidth="2"
        />
      ))}
      {dates.map((d, i) => (
        <text key={i} x={x[i]} y="194" textAnchor="middle" fill="#56647a" fontSize="12">
          {d}
        </text>
      ))}
    </svg>
  )
}
export function Progress({ value }: { value: number }) {
  return (
    <div
      role="progressbar"
      aria-label="Progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.max(0, Math.min(100, Math.round(value)))}
      className="h-2 overflow-hidden rounded-full bg-[#edf0fa]"
    >
      <div
        className="h-full rounded-full bg-brand"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  )
}
export function Donut({ items }: { items: { name: string; value: number }[] }) {
  const total = items.reduce((s, i) => s + i.value, 0)
  let at = 0
  const stops = items.map((i, n) => {
    const start = at
    at += total ? (i.value / total) * 100 : 0
    return `${chartColors[n % chartColors.length]} ${start}% ${at}%`
  })
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div
        className="grid size-32 shrink-0 place-items-center rounded-full"
        style={{ background: total ? `conic-gradient(${stops.join(',')})` : '#edf0fa' }}
      >
        <div className="grid size-24 place-items-center rounded-full bg-white text-sm font-bold">
          {money(total)}
        </div>
      </div>
      <div className="grid min-w-40 flex-1 gap-2">
        {items.map((i, n) => (
          <div key={i.name} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: chartColors[n % chartColors.length] }}
              />
              {i.name}
            </span>
            <strong>{total ? Math.round((i.value / total) * 100) : 0}%</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
