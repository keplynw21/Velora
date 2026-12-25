import { money, categories, monthLabel, type Expense, type Profile } from '../data'
import {
  Icon,
  Tile,
  Progress,
  Donut,
  field,
  panel,
  title,
  solid,
  ghost,
} from '../components/ui'
import { PageIntro, Tabs, Metrics, ProgressGoal, Insight } from '../components/shared'

type Props = {
  profile: Profile
  savingsGoal: number
  dining: number
  savingIdea: number
  openCoach: () => void
  expenses: Expense[]
  total: number
  saved: number
  categoryData: { name: string; value: number }[]
  budgetTab: string
  setBudgetTab: (value: string) => void
  expenseFilter: string
  setExpenseFilter: (value: string) => void
  open: (modal: string, tab?: string) => void
}

export default function BudgetPage({
  profile,
  savingsGoal,
  dining,
  savingIdea,
  openCoach,
  expenses,
  total,
  saved,
  categoryData,
  budgetTab,
  setBudgetTab,
  expenseFilter,
  setExpenseFilter,
  open,
}: Props) {
  return (
    <>
      <PageIntro
        eyebrow={'SPEND WITH INTENTION'}
        heading={'Your budget'}
        desc={'See where your money goes and make room for what matters.'}
        action={
          <button className={solid} onClick={() => open('expense', 'Quick entry')}>
            <Icon name="plus" size={18} /> Add transaction
          </button>
        }
      />
      <Metrics
        items={[
          {
            label: 'Monthly income',
            val: profile.income,
            icon: 'up',
            tone: 'blue',
            caption: monthLabel,
            action: () => open('onboard'),
          },
          {
            label: 'Monthly expenses',
            val: total,
            icon: 'wallet',
            tone: 'orange',
            caption: `${expenses.length} logged transactions`,
            action: () => setBudgetTab('Transactions'),
          },
          {
            label: 'Available to save',
            val: saved,
            icon: 'bank',
            tone: 'green',
            caption: 'Income minus expenses',
            positive: saved >= 0,
          },
        ]}
      />
      <div className="my-5 flex flex-wrap justify-between gap-3">
        <Tabs
          items={['Overview', 'Transactions', 'Recurring']}
          active={budgetTab}
          onPick={setBudgetTab}
        />
        <button className={ghost} onClick={() => open('expense', 'CSV import')}>
          <Icon name="upload" size={17} /> Import CSV
        </button>
      </div>
      {budgetTab === 'Overview' ? (
        <div className="mb-8 grid gap-4">
          <section className={`${panel} p-5 sm:p-6`}>
            <h2 className={title}>Spending breakdown</h2>
            <div className="mt-5">
              <Donut items={categoryData} />
            </div>
            <p className="mt-5 mb-2 text-sm text-muted">
              {money(total)} of {money(profile.income)} monthly income spent
            </p>
            <Progress value={profile.income ? (total / profile.income) * 100 : 0} />
          </section>
          <Insight dining={dining} savingIdea={savingIdea} onCoach={openCoach} />
          <ProgressGoal
            profile={profile}
            savingsGoal={savingsGoal}
            onEdit={() => open('onboard')}
          />
        </div>
      ) : (
        <section className={`${panel} mb-8 p-5 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={title}>
              {budgetTab === 'Recurring' ? 'Monthly recurring expenses' : 'Transactions'}
            </h2>
            {budgetTab === 'Recurring' ? (
              <button className={ghost} onClick={() => open('expense', 'Recurring')}>
                <Icon name="plus" size={17} /> Add recurring
              </button>
            ) : (
              <select
                aria-label="Filter expenses by category"
                className={`${field} w-auto`}
                value={expenseFilter}
                onChange={(e) => setExpenseFilter(e.target.value)}
              >
                {['All categories', ...categories].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            )}
          </div>
          <div className="mt-3 divide-y divide-line">
            {expenses
              .filter((e) =>
                budgetTab === 'Recurring'
                  ? e.recurring
                  : expenseFilter === 'All categories' || e.category === expenseFilter,
              )
              .map((e, i) => (
                <div key={`${e.name}-${i}`} className="flex items-center gap-3 py-3">
                  <Tile icon={e.category === 'Dining' ? 'cup' : 'card'} />
                  <div className="min-w-0 flex-1">
                    <strong className="block break-words text-sm">{e.name}</strong>
                    <span className="text-sm text-muted">{e.category}</span>
                  </div>
                  <strong className="text-sm">{money(e.amount, 2)}</strong>
                </div>
              ))}
            {!expenses.some((e) =>
              budgetTab === 'Recurring'
                ? e.recurring
                : expenseFilter === 'All categories' || e.category === expenseFilter,
            ) && <p className="py-4 text-sm text-muted">No expenses in this view yet.</p>}
          </div>
        </section>
      )}
    </>
  )
}
