import { money, market, knownPrices, type Holding } from '../data'
import { Icon, Tile, Donut, panel, title, solid, ghost, link } from '../components/ui'
import { PageIntro, Tabs, Metrics, ChartCard } from '../components/shared'

type Props = {
  period: string
  setPeriod: (value: string) => void
  holdings: Holding[]
  watch: string[]
  value: number
  basis: number
  gain: number
  rate: number
  total: number
  tech: number
  allocation: { name: string; value: number }[]
  investTab: string
  setInvestTab: (value: string) => void
  setSymbol: (value: string) => void
  setLesson: (index: number) => void
  open: (modal: string, tab?: string) => void
}

export default function InvestPage({
  period,
  setPeriod,
  holdings,
  watch,
  value,
  basis,
  gain,
  rate,
  total,
  tech,
  allocation,
  investTab,
  setInvestTab,
  setSymbol,
  setLesson,
  open,
}: Props) {
  return (
    <>
      <PageIntro
        eyebrow={'INVEST WITH CLARITY'}
        heading={'Your portfolio'}
        desc={'Understand what you own, how it’s performing, and where the risks are.'}
        action={
          <button className={solid} onClick={() => open('investment')}>
            <Icon name="plus" size={18} /> Add investments
          </button>
        }
      />
      <Metrics
        items={[
          {
            label: 'Portfolio value',
            val: value,
            icon: 'chart',
            decimals: 2,
            caption: 'Based on sample prices',
          },
          {
            label: 'Total invested',
            val: basis,
            icon: 'wallet',
            tone: 'blue',
            decimals: 2,
            caption: 'What you paid',
          },
          {
            label: 'Unrealized return',
            val: gain,
            icon: 'up',
            tone: gain >= 0 ? 'green' : 'orange',
            decimals: 2,
            caption: `${rate >= 0 ? '+' : ''}${rate.toFixed(2)}% all time`,
            positive: gain >= 0,
          },
        ]}
      />
      <div className="my-5">
        <Tabs
          items={['Overview', 'Analytics', 'Watchlist']}
          active={investTab}
          onPick={setInvestTab}
        />
      </div>
      {investTab === 'Overview' && (
        <div className="mb-8 grid gap-4">
          <ChartCard
            income={value}
            spend={total}
            period={period}
            setPeriod={setPeriod}
            portfolio
          />
          <section className={`${panel} p-5 sm:p-6`}>
            <h2 className={title}>Your holdings</h2>
            <div className="mt-2 divide-y divide-line">
              {holdings.map((h) => (
                <button
                  key={h.ticker}
                  className="flex min-h-14 w-full items-center gap-2 py-2 text-left hover:text-brand"
                  onClick={() => {
                    setSymbol(h.ticker)
                    open('symbol')
                  }}
                >
                  <Tile icon="chart" />
                  <span className="min-w-0 flex-1">
                    <strong className="block text-sm">{h.ticker}</strong>
                    <span className="block text-sm text-muted">
                      {h.qty} shares · {money(h.cost, 2)} avg.
                    </span>
                  </span>
                  <span className="text-right">
                    <strong className="block text-sm">
                      {money(knownPrices(h) * h.qty, 2)}
                    </strong>
                    <span
                      className={`text-sm ${knownPrices(h) >= h.cost ? 'text-mint' : 'text-[#ac3844]'}`}
                    >
                      {((knownPrices(h) / h.cost - 1) * 100).toFixed(1)}%
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
      {investTab === 'Analytics' && (
        <div className="mb-8 grid gap-4">
          <ChartCard
            income={value}
            spend={total}
            period={period}
            setPeriod={setPeriod}
            portfolio
            benchmark
          />
          <section className={`${panel} p-5 sm:p-6`}>
            <h2 className={title}>Sector exposure</h2>
            <p className="mt-1 mb-4 text-sm text-muted">
              A simple view of how your money is allocated.
            </p>
            <Donut items={allocation} />
          </section>
          <section className={`${panel} p-5 sm:p-6`}>
            <h2 className={title}>Diversification & concentration</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {tech >= 35
                ? `${tech}% of your demo portfolio is in individual technology stocks. A downturn in one sector could disproportionately affect your portfolio.`
                : 'Your portfolio has less than 35% in individual technology stocks. Check other exposures before assuming you’re diversified.'}
            </p>
            <button
              className={link}
              onClick={() => {
                setLesson(3)
                open('lesson')
              }}
            >
              Learn about diversification <Icon name="arrow" size={16} />
            </button>
          </section>
          <section className={`${panel} p-5 sm:p-6`}>
            <h2 className={title}>ETF overlap</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {holdings.some((h) => h.ticker === 'VOO')
                ? `VOO tracks the S&P 500. The demo recognizes overlap with ${
                    holdings
                      .filter((h) => ['AAPL', 'MSFT', 'NVDA'].includes(h.ticker))
                      .map((h) => h.ticker)
                      .join(', ') || 'none of your supported individual holdings'
                  }. Actual ETF constituents change over time.`
                : 'Add a broad-market ETF like VOO to explore this demo overlap check.'}
            </p>
          </section>
        </div>
      )}
      {investTab === 'Watchlist' && (
        <section className={`${panel} mb-8 p-5 sm:p-6`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className={title}>Market watchlist</h2>

            <button
              type="button"
              onClick={() => open('watch')}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#dce5ff] px-3 text-xs font-semibold text-[#3455a4] transition hover:bg-[#cbd8fa]"
            >
              <Icon name="plus" size={14} />
              Add ticker
            </button>
          </div>
          <div className="mt-2 divide-y divide-line">
            {watch.map((s) => (
              <button
                key={s}
                className="flex min-h-[60px] w-full items-center gap-3 text-left hover:text-brand"
                onClick={() => {
                  setSymbol(s)
                  open('symbol')
                }}
              >
                <Tile icon="chart" />
                <span className="flex-1">
                  <strong className="block text-sm">{s}</strong>
                  <span className="text-sm text-muted">
                    {market[s]?.name || 'Custom ticker'}
                  </span>
                </span>
                <strong className="text-sm">
                  {market[s] ? money(market[s].price, 2) : 'No demo quote'}
                </strong>
                <Icon name="chevron" size={16} />
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  )
}