import { useState } from 'react'
import Icon from './Icon'

type Lesson = {
  title: string
  category: string
  icon: string
  content: string
}

const lessons: Lesson[] = [
  {
    title: 'Stock Market Basics',
    category: 'INVESTING FUNDAMENTALS',
    icon: 'chart',
    content: `A stock represents a small ownership share in a publicly traded company. When you buy a share, you become a shareholder and may benefit if the company grows or pays dividends. Stock prices move because investors constantly reassess a company's future prospects, financial performance, and the wider economy. When more investors want to buy than sell, the price may rise; when selling pressure increases, it may fall. A company's reputation does not protect its stock from losses. Before investing, understand what the company does, why you believe it may perform well, and whether you can afford the risk.`,
  },
  {
    title: 'ETFs Explained',
    category: 'INVESTMENT TYPES',
    icon: 'bank',
    content: `An exchange-traded fund (ETF) is an investment fund that holds a collection of assets, such as stocks or bonds, and trades on an exchange throughout the day. Instead of buying shares in many companies individually, you can buy one ETF that provides exposure to a group of investments. Some ETFs track broad market indexes, while others focus on industries, regions, or specific strategies. ETFs can make diversification more accessible, but they are not automatically safe. Before buying one, review its underlying holdings, management fees, trading costs, and investment objective. Different ETFs can carry very different levels of risk.`,
  },
  {
    title: 'Understanding Risk',
    category: 'RISK MANAGEMENT',
    icon: 'shield',
    content: `Investment risk is the possibility that you may lose money or that an investment may not meet your financial needs. Prices can fall because of company performance, economic conditions, interest rates, or unexpected events. Different investments carry different levels of risk: cash generally has less price volatility, while individual stocks can experience larger swings. Your time horizon matters too. Money needed for tuition, rent, or another near-term expense may not have enough time to recover after a market decline. Consider your goals, financial situation, and comfort with losses before choosing an investment.`,
  },
  {
    title: 'Portfolio Diversification',
    category: 'BUILDING A PORTFOLIO',
    icon: 'target',
    content: `Diversification means spreading your investments across different companies, industries, regions, or asset types instead of relying on one investment. For example, owning shares in several companies across different sectors may reduce the impact of one company's poor performance. You can also diversify through funds that hold many underlying investments. However, owning several investments does not always mean you are well diversified: different funds may hold many of the same companies. Diversification can help manage concentration risk, but it cannot eliminate market risk or guarantee a profit. Review what you own and how your investments overlap.`,
  },
  {
    title: 'Compound Interest',
    category: 'GROW YOUR MONEY',
    icon: 'chart',
    content: `Compounding occurs when the returns you earn remain invested and begin generating returns of their own. Over time, this can create a snowball effect: your investment may grow not only from your original contribution, but also from previous gains. The longer money stays invested, the more time it has to compound. Regular contributions can add to this effect. However, investment returns are not guaranteed and actual results fluctuate. The calculator below uses a hypothetical 5% annual return to demonstrate how compounding works. It does not include taxes, fees, inflation, or market losses, and should not be treated as a forecast.`,
  },
  {
    title: 'Budgeting and Saving',
    category: 'MONEY MANAGEMENT',
    icon: 'wallet',
    content: `A realistic budget helps you understand how much money comes in, where it goes, and what you can comfortably save or invest. Start with your take-home income, then account for essential costs such as housing, food, transportation, and bills. Set aside money for savings and upcoming expenses before deciding how much is available for flexible spending. You do not need to make your budget perfect on the first try. Track your spending, look for categories you can adjust, and review your plan regularly. A small, consistent saving habit can be more sustainable than an ambitious target that is difficult to maintain.`,
  },
  {
    title: 'Long-Term Investing',
    category: 'INVESTING STRATEGY',
    icon: 'calendar',
    content: `Long-term investing means choosing investments with goals that may be several years away, rather than reacting to every daily market movement. A longer time horizon can give an investment more opportunity to recover from temporary declines, although growth is never guaranteed. Before investing, consider when you will need the money and how much uncertainty you can tolerate. A strategy for retirement may look very different from one for a purchase planned next year. Regular contributions, diversification, and periodic reviews can help you stay focused on your plan. Avoid investing money you cannot afford to leave untouched or potentially lose.`,
  },
]

type Props = {
  lessonIndex: number
  learned: number[]
  onComplete: (index: number) => void
  onClose: () => void
}

export default function LessonModal({
  lessonIndex,
  learned,
  onComplete,
  onClose,
}: Props) {
  const lesson = lessons[lessonIndex]
  const isComplete = learned.includes(lessonIndex)

  const [principal, setPrincipal] = useState('1000')
  const [years, setYears] = useState('5')

  const amount = Math.max(0, Number(principal) || 0)
  const duration = Math.min(100, Math.max(0, Number(years) || 0))
  const futureValue = amount * Math.pow(1.05, duration)

  if (!lesson) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101a35]/55 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-title"
        className="relative flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-[24px] border border-white/70 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between border-b border-line px-5 py-4 sm:px-6">
          <div>
            <p className="mb-1 text-[10px] font-extrabold tracking-[0.15em] text-brand">
              {lesson.category}
            </p>
            <h2
              id="lesson-title"
              className="pr-3 font-display text-2xl font-extrabold tracking-tight text-navy"
            >
              {lesson.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson"
            className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-[#f1f3f9] hover:text-navy"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        {/* Scrollable article */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-[#edf0ff] text-brand">
            <Icon name={lesson.icon} size={23} />
          </div>

          <p className="text-[15px] leading-7 text-[#526078]">
            {lesson.content}
          </p>

          {lessonIndex === 4 && (
            <section className="mt-6 rounded-2xl border border-line bg-[#f7f8fc] p-4">
              <div className="mb-4">
                <p className="text-sm font-bold text-navy">
                  Try the compound interest calculator
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Adjust the starting amount and time to see how hypothetical
                  growth can add up.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1.5 text-xs font-semibold text-muted">
                  Starting amount ($)
                  <input
                    type="number"
                    min="0"
                    value={principal}
                    onChange={(event) => setPrincipal(event.target.value)}
                    className="min-w-0 rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-semibold text-navy outline-none focus:border-brand"
                  />
                </label>

                <label className="grid gap-1.5 text-xs font-semibold text-muted">
                  Years
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={years}
                    onChange={(event) => setYears(event.target.value)}
                    className="min-w-0 rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-semibold text-navy outline-none focus:border-brand"
                  />
                </label>
              </div>

              <div className="mt-4 rounded-xl bg-white p-3.5">
                <p className="text-xs font-medium text-muted">
                  Estimated future value at 5% per year
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-brand">
                  {futureValue.toLocaleString('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p className="mt-2 text-[11px] leading-5 text-muted">
                  Hypothetical annual compounding. This is an illustration,
                  not a guaranteed return or investment forecast.
                </p>
              </div>
            </section>
          )}

          <div className="mt-6 border-t border-line pt-4">
            <p className="mb-2 text-[10px] font-bold tracking-widest text-muted">
              FURTHER READING
            </p>
            <div className="grid gap-2 text-xs font-semibold text-brand">
              <a
                href="https://www.td.com/ca/en/personal-banking/personal-investing/learn/investing-101-basics"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                TD — Investing 101: The Basics ↗
              </a>
              <a
                href="https://www.investopedia.com/articles/basics/11/3-s-simple-investing.asp"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Investopedia — Investing: An Introduction ↗
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-line bg-white p-4 sm:px-6">
          <button
            type="button"
            onClick={() => onComplete(lessonIndex)}
            disabled={isComplete}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white transition hover:bg-[#263bb8] disabled:cursor-default disabled:bg-[#e8f6ef] disabled:text-[#27845e]"
          >
            <Icon name="check" size={17} />
            {isComplete ? 'Lesson completed' : 'Mark lesson complete'}
          </button>
        </div>
      </div>
    </div>
  )
}
