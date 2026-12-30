import { useState } from 'react'
import Icon from './Icon'
import { money } from '../data'

export type RecurringContribution = {
  enabled: boolean
  amount: number
  frequency: 'Weekly' | 'Biweekly' | 'Monthly'
  startDate: string
}

const DAY_MS = 1000 * 60 * 60 * 24

function getRecommendedContributions(
  targetAmount: number,
  currentSavings: number,
  startDate: string,
  targetDate: string,
) {
  const remaining = Math.max(0, targetAmount - currentSavings)

  const start = new Date(`${startDate}T00:00:00`)
  const end = new Date(`${targetDate}T00:00:00`)

  const days = Math.ceil((end.getTime() - start.getTime()) / DAY_MS)

  if (days <= 0 || remaining <= 0) {
    return {
      Weekly: 0,
      Biweekly: 0,
      Monthly: 0,
    }
  }

  const periods = {
    Weekly: days / 7,
    Biweekly: days / 14,
    Monthly: days / (365.2425 / 12),
  }

  return {
    Weekly: Math.ceil((remaining / periods.Weekly) * 100) / 100,
    Biweekly: Math.ceil((remaining / periods.Biweekly) * 100) / 100,
    Monthly: Math.ceil((remaining / periods.Monthly) * 100) / 100,
  }
}

type Props = {
  currentGoal: string
  currentTarget: number
  currentSavings: number
  currentTargetDate: string
  currentRecurring?: RecurringContribution
  onClose: () => void
  onSave: (
    goalName: string,
    targetAmount: number,
    targetDate: string,
    recurring: RecurringContribution,
  ) => void
}

export default function GoalModal({
  currentGoal,
  currentTarget,
  currentSavings,
  currentTargetDate,
  currentRecurring,
  onClose,
  onSave,
}: Props) {
    const goalOptions = [
    'Save money',
    'Financial independence',
    'Save for a major purchase',
    'Build long-term wealth',
    'Retirement planning',
    'Custom',
    ]

  const isCustomGoal = !goalOptions
    .filter((item) => item !== 'Custom')
    .includes(currentGoal)

  const [selectedGoal, setSelectedGoal] = useState(
    isCustomGoal ? 'Custom' : currentGoal,
  )

  const [customGoal, setCustomGoal] = useState(
    isCustomGoal ? currentGoal : '',
  )

  const [targetDate, setTargetDate] = useState(currentTargetDate)

  const [targetAmount, setTargetAmount] = useState(
    String(currentTarget),
  )

  const [recurringEnabled, setRecurringEnabled] = useState(
    currentRecurring?.enabled ?? false,
  )

  const [recurringAmount, setRecurringAmount] = useState(
    currentRecurring?.enabled
      ? String(currentRecurring.amount)
      : '',
  )

  const [recurringFrequency, setRecurringFrequency] = useState<
    'Weekly' | 'Biweekly' | 'Monthly'
  >(currentRecurring?.frequency ?? 'Monthly')

  const [recurringStartDate, setRecurringStartDate] = useState(
    currentRecurring?.startDate ?? new Date().toLocaleDateString('en-CA'),
  )

  const [error, setError] = useState('')
    const [reviewing, setReviewing] = useState(false)

  const progress =
    Number(targetAmount) > 0
      ? Math.min(
          100,
          Math.round((currentSavings / Number(targetAmount)) * 100),
        )
      : 0

  const recommendations = getRecommendedContributions(
    Number(targetAmount),
    currentSavings,
    recurringStartDate,
    targetDate,
  )

  const recommendedAmount = recommendations[recurringFrequency]

  const effectiveRecurringAmount =
    recurringAmount === ''
      ? recommendedAmount
      : Number(recurringAmount)
  
  const monthlyContribution =
    recurringFrequency === 'Weekly'
      ? effectiveRecurringAmount * 52 / 12
      : recurringFrequency === 'Biweekly'
        ? effectiveRecurringAmount * 26 / 12
        : effectiveRecurringAmount

  const handleSave = () => {
    const finalGoal =
      selectedGoal === 'Custom'
        ? customGoal.trim()
        : selectedGoal

    onSave(
      finalGoal,
      Number(targetAmount),
      targetDate,
      {
        enabled: recurringEnabled,
        amount: recurringEnabled ? effectiveRecurringAmount : 0,
        frequency: recurringFrequency,
        startDate: recurringStartDate,
      },
    )
  }

  const handleReview = () => {
    const amount = Number(targetAmount)

    const finalGoal =
      selectedGoal === 'Custom'
        ? customGoal.trim()
        : selectedGoal

    if (!finalGoal) {
      setError('Please enter your financial goal.')
      return
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Please enter a valid target amount.')
      return
    }

    if (amount < currentSavings) {
      setError('Target amount cannot be less than current savings.')
      return
    }

    if (!targetDate) {
      setError('Please select a target date.')
      return
    }

    if (targetDate < new Date().toLocaleDateString('en-CA')) {
      setError('Target date cannot be in the past.')
      return
    }

    if (recurringEnabled) {
      if (
        !Number.isFinite(effectiveRecurringAmount) ||
        effectiveRecurringAmount <= 0
      ) {
        setError('Please enter a valid contribution amount.')
        return
      }

      if (!recurringStartDate) {
        setError('Please select a contribution start date.')
        return
      }

      if (recurringStartDate < new Date().toLocaleDateString('en-CA')) {
        setError('Start date cannot be in the past.')
        return
      }

      if (targetDate <= recurringStartDate) {
        setError('Target date must be after your contribution start date.')
        return
      }
    }

    setError('')
    setReviewing(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-bold text-ink">
            {reviewing ? 'Review goal' : 'Edit savings goal'}
          </h2>

          <button
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-full text-muted hover:bg-gray-100"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          {!reviewing ? (
            <>
              <p className="mb-5 text-sm text-muted">
                Update your savings goal and keep track of your progress.
              </p>

              {/* Current savings */}
              <div className="mb-5 rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold text-muted">
                  CURRENT SAVINGS
                </p>
                <p className="mt-1 text-xl font-bold text-ink">
                  {money(currentSavings)}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Your existing savings will remain unchanged.
                </p>
              </div>

              <div className="space-y-4">
                {/* Primary financial goal */}
                <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Primary financial goal
                </label>

                <select
                    value={selectedGoal}
                    onChange={(event) => {
                    setSelectedGoal(event.target.value)
                    setError('')
                    }}
                    className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand"
                >
                    {goalOptions.map((item) => (
                    <option key={item} value={item}>
                        {item === 'Custom' ? '(Custom goal)' : item}
                    </option>
                    ))}
                </select>
                </div>

                {/* Custom goal */}
                {selectedGoal === 'Custom' && (
                <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Custom goal name
                    </label>

                    <input
                    value={customGoal}
                    onChange={(event) => setCustomGoal(event.target.value)}
                    placeholder="Enter your financial goal"
                    className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                    />
                </div>
                )}

                {/* Target amount */}
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Target amount
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={targetAmount}
                    onChange={(event) =>
                      setTargetAmount(event.target.value)
                    }
                    placeholder="Enter target amount"
                    className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                  />
                </div>

                {/* Target date */}
                <div>
                <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Target date
                </label>

                <input
                    type="date"
                    value={targetDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(event) => setTargetDate(event.target.value)}
                    className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                />
                </div>
              </div>

              {/* Recurring contribution */}
              <div className="rounded-xl border border-line p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <label className="text-sm font-semibold text-ink">
                        Recurring contribution
                    </label>
                    <p className="mt-1 text-xs text-muted">
                        Build your savings consistently.
                    </p>
                  </div>

                   <input
                      type="checkbox"
                      checked={recurringEnabled}
                      onChange={(event) =>
                            setRecurringEnabled(event.target.checked)
                      }
                        className="size-5 accent-brand"
                     />
                    </div>

                    {recurringEnabled && (
                      <div className="mt-4 space-y-4">
                        <div>
                          <label className="mb-1.5 block text-sm font-semibold text-ink">
                            Start date
                          </label>
                          <input
                            type="date"
                            value={recurringStartDate}
                            min={new Date().toLocaleDateString('en-CA')}
                            onChange={(event) =>
                              setRecurringStartDate(event.target.value)
                            }
                            className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-sm font-semibold text-ink">
                            Contribution amount
                          </label>

                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={
                              recurringAmount === ''
                                ? recommendedAmount.toFixed(2)
                                : recurringAmount
                            }
                            onChange={(event) => setRecurringAmount(event.target.value)}
                            className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                          />

                          <p className="mt-1.5 text-xs text-muted">
                            Recommended: {money(recommendedAmount)} per {recurringFrequency.toLowerCase().replace('biweekly', 'two weeks').replace('weekly', 'week').replace('monthly', 'month')}.
                            You can adjust this amount anytime.
                          </p>
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-ink">
                              Choose your saving frequency
                          </label>

                          <div className="grid grid-cols-3 gap-2">
                            {(['Weekly', 'Biweekly', 'Monthly'] as const).map((frequency) => (
                            <button
                              key={frequency}
                              type="button"
                              onClick={() => {
                                setRecurringFrequency(frequency)
                                setRecurringAmount('')
                              }}
                              className={`rounded-xl border p-3 text-left transition ${
                                recurringFrequency === frequency
                                  ? 'border-brand bg-brand/5'
                                  : 'border-line hover:border-brand/50'
                              }`}
                            >
                              <p className="text-xs font-semibold text-muted">
                                {frequency}
                              </p>

                              <p className="mt-2 text-base font-bold text-ink">
                                {money(recommendations[frequency])}
                              </p>

                              {frequency === 'Weekly' && (
                                <p className="mt-1 text-[10px] font-semibold text-brand">
                                  Recommended
                                </p>
                              )}
                            </button>
                            ))}
                          </div>
                        </div>

                    <div className="rounded-lg bg-gray-50 p-3">
                      <p className="text-xs font-semibold text-muted">
                          ESTIMATED MONTHLY CONTRIBUTION
                      </p>
                      <p className="mt-1 text-lg font-bold text-brand">
                          {money(monthlyContribution)}
                      </p>
                      </div>
                  </div>
                )}
              </div>
 
              {error && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                onClick={handleReview}
                className="mt-5 w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
              >
                Review changes
              </button>
            </>
          ) : (
            <>
              <p className="mb-4 text-sm text-muted">
                Review your updated savings goal before saving.
              </p>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold text-muted">
                  SAVINGS GOAL
                </p>

                <p className="mt-2 text-lg font-bold text-ink">
                  {selectedGoal === 'Custom' ? customGoal : selectedGoal}
                </p>

                <p className="mt-2 text-2xl font-bold text-brand">
                  {money(Number(targetAmount))}
                </p>

                <div className="flex justify-between gap-3">
                  <span className="text-muted">Target date</span>
                  <span className="font-semibold text-ink">
                      {targetDate}
                  </span>
                </div>

                {recurringEnabled && (
                  <div className="mt-4 border-t border-line pt-3">
                    <p className="text-xs font-semibold text-muted">
                      RECURRING CONTRIBUTION
                    </p>

                    <p className="mt-2 font-bold text-ink">
                      {money(effectiveRecurringAmount)} · {recurringFrequency}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      Starting {recurringStartDate}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-brand">
                      Estimated {money(monthlyContribution)} per month
                    </p>
                  </div>
                )}

                <div className="mt-3 rounded-lg bg-brand/5 p-3">
                  <p className="text-xs font-semibold text-brand">
                    YOUR SAVINGS PLAN
                  </p>
                  <p className="mt-1 text-sm text-ink">
                    Save {money(effectiveRecurringAmount)} every{' '}
                    {recurringFrequency === 'Biweekly'
                      ? 'two weeks'
                      : recurringFrequency.toLowerCase()}
                    {' '}to work toward your goal.
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Estimated monthly contribution: {money(monthlyContribution)}
                  </p>
                </div>

                <div className="mt-4 border-t border-line pt-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Current savings</span>
                    <span className="font-semibold text-ink">
                      {money(currentSavings)}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-muted">Progress</span>
                    <span className="font-semibold text-brand">
                      {progress}%
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-brand"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => setReviewing(false)}
                  className="flex-1 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-ink"
                >
                  Back
                </button>

                <button
                  onClick={handleSave}
                  className="flex-1 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
                >
                  Save changes
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
