import { money, monthLabel, type Expense, type Profile } from '../data'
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
import { useState } from 'react'

type Props = {
  profile: Profile
  monthlyIncome: number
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
  categories: string[]
  updateExpense: (id: string, updatedData: Partial<Expense>) => void
  deleteExpense: (id: string) => void 
  goalTargetDate: string
}

export default function BudgetPage({
  profile,
  monthlyIncome,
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
  categories,
  updateExpense,
  deleteExpense,
  goalTargetDate,
}: Props) {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [editName, setEditName] = useState('')
  const [editAmount, setEditAmount] = useState('')
  const [editCategory, setEditCategory] = useState('')

  const startEditing = (expense: Expense) => {
    setEditingExpense(expense)
    setEditName(expense.name)
    setEditAmount(String(expense.amount))
    setEditCategory(expense.category)
  }

  const saveEdit = () => {
    if (!editingExpense) return

    const parsedAmount = Number(editAmount)

    if (!editName.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return
    }

    updateExpense(editingExpense.id, {
      name: editName.trim(),
      amount: parsedAmount,
      category: editCategory,
    })

    setEditingExpense(null)
  }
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
            val: monthlyIncome,
            icon: 'up',
            tone: 'blue',
            caption: monthLabel,
            action: () => open('income'),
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
              {money(total)} of {money(monthlyIncome)} monthly income spent
            </p>
            <Progress value={monthlyIncome ? (total / monthlyIncome) * 100 : 0} />
          </section>
          <Insight dining={dining} savingIdea={savingIdea} onCoach={openCoach} />
          <ProgressGoal
            profile={profile}
            savingsGoal={savingsGoal}
            targetDate={goalTargetDate}
            onEdit={() => open('goal')}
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
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map((e) => (
                <div
                  key={e.id}
                  className="flex items-center gap-3 py-3"
                >
                  <Tile icon={e.category === 'Dining' ? 'cup' : 'card'} />

                  <div className="min-w-0 flex-1">
                    <strong className="block break-words text-sm">{e.name}</strong>
                    <span className="text-sm text-muted">{e.category}</span>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <strong className="text-sm">{money(e.amount, 2)}</strong>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => startEditing(e)}
                        className="text-xs font-semibold text-brand hover:underline"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          const confirmed = window.confirm(
                            `Delete "${e.name}"? This action cannot be undone.`
                          )

                          if (confirmed) {
                            deleteExpense(e.id)
                          }
                        }}
                        className="text-xs font-semibold text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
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

      {editingExpense && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-ink">
                Edit expense
              </h2>

              <button
                onClick={() => setEditingExpense(null)}
                className="text-muted"
                aria-label="Close"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  Expense name
                </label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-xl border border-line px-3 py-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  Amount
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  className="w-full rounded-xl border border-line px-3 py-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                  Category
                </label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setEditingExpense(null)}
                className="flex-1 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-ink"
              >
                Cancel
              </button>

              <button
                onClick={saveEdit}
                disabled={
                  !editName.trim() ||
                  !Number.isFinite(Number(editAmount)) ||
                  Number(editAmount) <= 0
                }
                className="flex-1 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
              >
                Save changes
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  )
}
