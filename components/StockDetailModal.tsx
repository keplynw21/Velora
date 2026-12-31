import { useMemo, useState } from 'react'
import { money, market, knownPrices, type Holding } from '../data'
import Icon from './Icon'

type Period = '1M' | '3M' | '6M'

type NewsItem = {
  id: string
  title: string
  source: string
  publishedAt: string
  summary: string
}

type Props = {
  ticker: string
  holdings: Holding[]
  onClose: () => void
}

// Temporary demo historical data.
// Each number represents a percentage factor of the latest quote.
const sampleHistory: Record<Period, number[]> = {
  '1M': [
    0.985, 0.99, 0.982, 0.995,
    1.002, 0.998, 1.008, 1.015,
    1.01, 1.02, 1.025, 1.03,
  ],
  '3M': [
    0.97, 0.975, 0.985, 0.98,
    0.995, 1.0, 0.99, 1.01,
    1.015, 1.008, 1.025, 1.03,
  ],
  '6M': [
    0.94, 0.95, 0.96, 0.955,
    0.97, 0.98, 0.975, 0.99,
    1.0, 1.01, 1.02, 1.03,
  ],
}

const sampleNews: NewsItem[] = [
  {
    id: '1',
    title: 'Company releases its latest business update',
    source: 'Sample Financial News',
    publishedAt: '2026-12-31T09:00:00',
    summary: 'A sample news summary for the selected company.',
  },
  {
    id: '2',
    title: 'Analysts discuss the company’s market outlook',
    source: 'Sample Market News',
    publishedAt: '2026-12-30T14:00:00',
    summary: 'A sample update discussing the company and its market.',
  },
]

function PriceChart({
  values,
}: {
  values: number[]
}) {
  const width = 600
  const height = 250
  const top = 12
  const bottom = 12
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1

  const coordinates = values.map((value, index) => {
    const x = (index / (values.length - 1)) * width
    const y =
      height -
      bottom -
      ((value - min) / range) * (height - top - bottom)

    return { x, y }
  })

  const line = coordinates
    .map((point) => `${point.x},${point.y}`)
    .join(' ')

  const area = [
    `0,${height}`,
    ...coordinates.map((point) => `${point.x},${point.y}`),
    `${width},${height}`,
  ].join(' ')

  const lastPoint = coordinates[coordinates.length - 1]

  const ticks = Array.from({ length: 5 }, (_, index) => {
    return max - (index / 4) * range
  })

  return (
    <div className="w-full">
      <div className="flex gap-3">
        <div className="flex h-36 w-14 shrink-0 flex-col justify-between py-0.5">
          {ticks.map((value, index) => (
            <span
              key={index}
              className="text-xs text-muted"
            >
              {money(value, 0)}
            </span>
          ))}
        </div>

        <div className="relative min-w-0 flex-1">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-48 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="stock-chart-fill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#4053CE"
                  stopOpacity=".20"
                />
                <stop
                  offset="100%"
                  stopColor="#4053CE"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {ticks.map((_, index) => {
              const y = top + (index / 4) * (height - top - bottom)

              return (
                <line
                  key={index}
                  x1="0"
                  y1={y}
                  x2={width}
                  y2={y}
                  stroke="#E5E7EB"
                  strokeDasharray="7 9"
                  strokeWidth="2"
                />
              )
            })}

            <polygon
              points={area}
              fill="url(#stock-chart-fill)"
            />

            <polyline
              points={line}
              fill="none"
              stroke="#3046C9"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              cx={lastPoint.x}
              cy={lastPoint.y}
              r="9"
              fill="white"
              stroke="#3046C9"
              strokeWidth="4"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function StockDetailModal({
  ticker,
  holdings,
  onClose,
}: Props) {
  const [period, setPeriod] = useState<Period>('3M')
  const [newsOpen, setNewsOpen] = useState(false)

  const stock = market[ticker.toUpperCase()]

  const price = knownPrices({
    ticker: ticker.toUpperCase(),
    qty: 1,
    cost: 0,
  })

  const position = holdings.find(
    (item) =>
      item.ticker.toUpperCase() === ticker.toUpperCase(),
  )

  const shares = position?.qty ?? 0
  const positionValue = shares * price
  const isOwned = shares > 0

  const chartValues = sampleHistory[period].map(
    (factor) => price * factor,
  )

  const changePercent =
    ((chartValues[chartValues.length - 1] - chartValues[0]) /
      chartValues[0]) *
    100

  const news = useMemo(
    () =>
      [...sampleNews].sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() -
          new Date(a.publishedAt).getTime(),
      ),
    [],
  )

  if (!stock) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl sm:p-5"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {ticker.toUpperCase()} overview
          </h2>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted transition hover:bg-slate-100"
            aria-label="Close"
          >
            <Icon name="close" size={24} />
          </button>
        </div>

        <div className="mb-4 border-b border-line" />

        {/* Stock quote and chart */}
        <section className="mb-4 rounded-3xl border border-line p-4">
          <p className="text-lg text-muted">
            {stock.name}
          </p>

          <div className="mt-2 flex flex-wrap items-baseline gap-3">
            <h3 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {money(price, 2)}
            </h3>

            <span
              className={`text-lg font-bold ${
                changePercent >= 0
                  ? 'text-emerald-700'
                  : 'text-red-500'
              }`}
            >
              {changePercent >= 0 ? '+' : ''}
              {changePercent.toFixed(2)}%
            </span>
          </div>

          <p className="mt-2 text-sm text-muted">
            Sample quote · {period} change
          </p>

          <div className="mt-7">
            <PriceChart values={chartValues} />
          </div>

          <div className="mt-2 flex justify-between text-sm text-muted">
            <span>
              {period === '1M'
                ? '1 month ago'
                : period === '3M'
                  ? '3 months ago'
                  : '6 months ago'}
            </span>
            <span>Latest sample</span>
          </div>

          {/* Period selector */}
          <div className="mt-5 grid grid-cols-3 rounded-2xl bg-[#EEF0FC] p-1.5">
            {(['1M', '3M', '6M'] as Period[]).map((item) => (
              <button
                key={item}
                onClick={() => setPeriod(item)}
                className={`rounded-xl py-3 text-sm font-bold transition ${
                  period === item
                    ? 'bg-white text-brand shadow-sm'
                    : 'text-muted hover:text-brand'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="mt-3 text-center text-xs text-muted">
            Illustrative sample data · Not live market prices
          </p>
        </section>

        {/* Your position */}
        <section className="mb-4 rounded-3xl border border-line p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-2xl font-bold tracking-tight text-ink">
              Your position
            </h3>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${
                isOwned
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-100 text-muted'
              }`}
            >
              {isOwned && <Icon name="check" size={15} />}
              {isOwned ? 'Owned' : 'Not owned'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="mb-2 text-sm text-muted">
                Shares owned
              </p>
              <p className="text-2xl font-bold text-ink sm:text-3xl">
                {shares}
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm text-muted">
                Position value
              </p>
              <p className="text-2xl font-bold text-ink sm:text-3xl">
                {money(positionValue, 2)}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-muted">
            Based on the sample quote above.
          </p>
        </section>

        {/* Related news */}
        <section className="overflow-hidden rounded-3xl border border-line">
          <button
            onClick={() => setNewsOpen((current) => !current)}
            className="flex w-full items-center justify-between p-5 text-left"
          >
            <div>
              <h3 className="text-xl font-bold text-ink">
                Related news
              </h3>

              <p className="mt-1 text-xs text-muted">
                {news.length} sample updates · Newest first
              </p>
            </div>

            <Icon
              name="down"
              size={20}
              className={`transition-transform duration-200 ${
                newsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {newsOpen && (
            <div className="border-t border-line px-5">
              {news.map((item) => (
                <article
                  key={item.id}
                  className="border-b border-line py-4 last:border-0"
                >
                  <h4 className="text-sm font-semibold leading-5 text-ink">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-xs text-muted">
                    {item.source} ·{' '}
                    {new Date(item.publishedAt).toLocaleString()}
                  </p>

                  <p className="mt-2 text-sm leading-5 text-muted">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

