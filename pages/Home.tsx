import { money, monthLabel, type Page, type Profile } from '../data'
import {
  Icon,
  Orbital,
  Tile,
  Progress,
  panel,
  title,
  solid,
  ghost,
} from '../components/ui'
import {
  PageIntro,
  Metrics,
  ProgressGoal,
} from '../components/shared'
import type { RecurringContribution } from '../components/GoalModal'

type Props = {
  profile: Profile
  monthlyIncome: number
  savingsGoal: number
  dining: number
  savingIdea: number
  openCoach: () => void
  period: string
  setPeriod: (value: string) => void
  first: string
  total: number
  saved: number
  value: number
  rate: number
  go: (page: Page) => void
  open: (modal: string, tab?: string) => void
  setLesson: (index: number) => void
  goalTargetDate: string
  savingsPlan: {
    goal: string
    target: number
    targetDate: string
    recurring: RecurringContribution
  }
}

export default function HomePage({
  profile,
  savingsGoal,
  monthlyIncome,
  dining,
  savingIdea,
  openCoach,
  period,
  setPeriod,
  first,
  total,
  saved,
  value,
  rate,
  go,
  open,
  setLesson,
  goalTargetDate,
  savingsPlan,
}: Props) {
  return (
    <>
      <PageIntro
        eyebrow={monthLabel}
        heading={`Welcome back, ${first}`}
        desc={'Here’s how your money is doing.'}
      />
      <section
        className="relative isolate overflow-hidden rounded-[22px] bg-[#101d56] p-5 text-white"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 95% 110%, #283da5 0%, #141f60 48%, #0b163e 88%)',
        }}
      >
        <div className="absolute inset-0 opacity-70">
          <Orbital />
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#e1e7ff]">
            <Icon name="bank" size={17} /> Total savings
          </div>
          <h2 className="mt-1 break-words font-display text-[38px] font-extrabold leading-tight tracking-[-.06em]">
            {money(profile.savings)}
          </h2>
          <button
            className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#8091db] bg-[#202e6c] px-3 text-sm font-bold text-white hover:bg-[#313f80]"
            onClick={() => go('Budget')}
          >
            View savings goals <Icon name="arrow" size={16} />
          </button>
        </div>
      </section>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <button
          className={`${solid} min-h-12 px-2.5`}
          onClick={() => open('expense', 'Quick entry')}
        >
          <Icon name="plus" size={18} /> Add transaction
        </button>
        <button
          className={`${ghost} min-h-12 px-2.5 text-brand`}
          onClick={() => open('coach')}
        >
          <Icon name="spark" size={18} /> Ask your coach
        </button>
      </div>
      <section className="mt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h2 className={title}>Money at a glance</h2>
          <span className="text-sm font-medium text-muted">This month</span>
        </div>
        <Metrics
          items={[
            {
              label: 'Monthly income',
              val: monthlyIncome,
              icon: 'up',
              tone: 'blue',
              caption: 'After tax',
              action: () => open('income'),
            },
            {
              label: 'Monthly expenses',
              val: total,
              icon: 'wallet',
              tone: 'orange',
              caption: `${monthlyIncome ? Math.round((total / monthlyIncome) * 100) : 0}% of income`,
              action: () => go('Budget'),
            },
            {
              label: 'Investment value',
              val: value,
              icon: 'chart',
              caption: `${rate >= 0 ? '+' : ''}${rate.toFixed(1)}% all time`,
              positive: rate >= 0,
              action: () => go('Invest'),
            },
          ]}
        />
      </section>
      <div className="mt-4 mb-4 grid gap-4">
        <div className="grid gap-3">
          <ProgressGoal
            profile={profile}
            savingsGoal={savingsGoal}
            targetDate={goalTargetDate}
            onEdit={() => open('goal')}
          />

          {savingsPlan.recurring.enabled && (
            <section className={`${panel} p-4`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name="repeat" size={18} />
                  <h3 className="text-sm font-bold text-ink">
                    Recurring savings
                  </h3>
                </div>

                <span className="rounded-full bg-[#edf0ff] px-2.5 py-1 text-xs font-semibold text-brand">
                  Active plan
                </span>
              </div>

              <div className="mt-3 flex items-end justify-between gap-3">
                <div>
                  <p className="text-2xl font-bold text-ink">
                    {money(savingsPlan.recurring.amount)}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Every {savingsPlan.recurring.frequency === 'Biweekly'
                      ? 'two weeks'
                      : savingsPlan.recurring.frequency.toLowerCase()}
                  </p>
                </div>

                <button
                  onClick={() => open('goal')}
                  className="text-xs font-semibold text-brand hover:underline"
                >
                  Edit plan
                </button>
              </div>

              <div className="mt-3 border-t border-line pt-3">
                <div className="flex justify-between text-xs text-muted">
                  <span>Estimated monthly contribution</span>
                  <span className="font-semibold text-ink">
                    {money(
                      savingsPlan.recurring.frequency === 'Weekly'
                        ? savingsPlan.recurring.amount * 52 / 12
                        : savingsPlan.recurring.frequency === 'Biweekly'
                          ? savingsPlan.recurring.amount * 26 / 12
                          : savingsPlan.recurring.amount
                    )}
                  </span>
                </div>

                <p className="mt-2 text-xs text-muted">
                  Starting {savingsPlan.recurring.startDate}
                </p>
              </div>
            </section>
          )}
        </div>
        
        <section className={`${panel} p-5 sm:p-6`}>
          <h2 className={title}>Your Next Steps</h2>
          <div className="mt-2 grid divide-y divide-line">
            {[
              [
                'upload',
                'Import your transactions',
                'Review spending automatically',
                () => open('expense', 'CSV import'),
              ],
              [
                'target',
                'Personalize your savings goal',
                'Set a milestone that matters',
                () => open('goal'),
              ],
              [
                'book',
                'Learn how ETFs work',
                'Start with a quick lesson',
                () => {
                  setLesson(1)
                  open('lesson')
                },
              ],
            ].map(([icon, label, detail, action]) => (
              <button
                key={String(label)}
                className="flex min-h-14 items-center gap-3 py-2 text-left hover:text-brand"
                onClick={action as () => void}
              >
                <Tile icon={String(icon)} />
                <span>
                  <strong className="block text-sm">{String(label)}</strong>
                  <span className="block text-sm text-muted">{String(detail)}</span>
                </span>
                <span className="ml-auto">
                  <Icon name="chevron" size={16} />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}