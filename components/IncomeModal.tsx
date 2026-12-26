import { useState } from 'react'
import Icon from './Icon'

export type IncomeType = 'Fixed' | 'Variable' | 'Extra'

export type Income = {
  id: string
  name: string
  amount: number
  type: IncomeType
  category: string
  date: string
  frequency: 'Weekly' | 'Biweekly' | 'Monthly' | 'One-time'
}

type Props = {
  incomes: Income[]
  onClose: () => void
  onConfirm: (income: Income) => void
  onDelete: (id: string) => void
}

const incomeCategories = [
  'Employment',
  'Scholarship',
  'Freelance',
  'Business',
  'Investment',
  'Allowance',
  'Gift',
  'Other',
]

const incomeTypes: IncomeType[] = ['Fixed', 'Variable', 'Extra']

const todayString = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const dateToInput = (date: string) => {
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return todayString()

  const year = parsed.getFullYear()
  const month = String(parsed.getMonth() + 1).padStart(2, '0')
  const day = String(parsed.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export default function IncomeModal({
  incomes,
  onClose,
  onConfirm,
  onDelete,
}: Props) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [type, setType] = useState<IncomeType>('Fixed')
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Employment')
  const [date, setDate] = useState(todayString())
  const [frequency, setFrequency] = useState<
    'Weekly' | 'Biweekly' | 'Monthly'
  >('Monthly')

  const [error, setError] = useState('')
  const [reviewing, setReviewing] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const resetForm = () => {
    setEditingId(null)
    setType('Fixed')
    setName('')
    setAmount('')
    setCategory('Employment')
    setDate(todayString())
    setFrequency('Monthly')
    setError('')
    setReviewing(false)
  }

  const startAdd = () => {
    resetForm()
    setFormOpen(true)
  }

  const startEdit = (income: Income) => {
    setEditingId(income.id)
    setType(income.type)
    setName(income.name)
    setAmount(String(income.amount))
    setCategory(income.category)
    setDate(dateToInput(income.date))
    setFrequency(
      income.frequency === 'One-time' ? 'Monthly' : income.frequency,
    )
    setError('')
    setReviewing(false)
    setFormOpen(true)
  }

  const handleTypeChange = (nextType: IncomeType) => {
    setType(nextType)
    setError('')
    setReviewing(false)

    if (nextType === 'Extra') {
      setCategory('Other')
    } else if (nextType === 'Fixed') {
      setCategory('Employment')
    }
  }

  const handleReview = () => {
    const parsedAmount = Number(amount)

    if (!name.trim()) {
      setError('Please enter an income name.')
      return
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid amount.')
      return
    }

    if (!date) {
      setError('Please select an income date.')
      return
    }

    setError('')
    setReviewing(true)
  }

  const handleConfirm = () => {
    const income: Income = {
      id: editingId ?? crypto.randomUUID(),
      name: name.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date(`${date}T12:00:00`).toISOString(),
      frequency: type === 'Fixed' ? frequency : 'One-time',
    }

    onConfirm(income)
  }

  const handleDelete = (id: string) => {
    onDelete(id)
    setDeleteId(null)
  }

  const closeForm = () => {
    resetForm()
    setFormOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-bold text-ink">
            {formOpen
              ? reviewing
                ? 'Review income'
                : editingId
                  ? 'Edit income'
                  : 'Add income'
              : 'Monthly Income'}
          </h2>

          <button
            onClick={formOpen ? closeForm : onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-full text-muted hover:bg-gray-100"
          >
            <Icon name="close" size={19} />
          </button>
        </div>

        <div className="overflow-y-auto p-5">

          {/* Income list */}
          {!formOpen ? (
            <>
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm text-muted">
                  Manage your income records.
                </p>
                <p className="text-xs text-muted">
                  {incomes.length} records
                </p>
              </div>

              <div className="space-y-3">
                {incomes.length === 0 ? (
                  <div className="rounded-xl bg-gray-50 px-4 py-8 text-center">
                    <p className="font-semibold text-ink">
                      No income records yet
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Add your first income to get started.
                    </p>
                  </div>
                ) : (
                  incomes.map((income) => (
                    <div
                      key={income.id}
                      className="rounded-xl border border-line p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink">
                            {income.name}
                          </p>
                          <p className="mt-1 text-xs text-muted">
                            {income.type} · {income.category}
                          </p>
                          <p className="mt-1 text-xs text-muted">
                            {income.frequency}
                          </p>
                        </div>

                        <p className="shrink-0 font-bold text-brand">
                          ${income.amount.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </p>
                      </div>

                      <div className="mt-3 flex justify-end gap-2 border-t border-line pt-3">
                        <button
                          onClick={() => startEdit(income)}
                          className="rounded-lg px-3 py-1.5 text-xs font-semibold text-brand hover:bg-blue-50"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => setDeleteId(income.id)}
                          className="rounded-lg px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <button
                onClick={startAdd}
                className="mt-5 w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
              >
                + Add income
              </button>
            </>
          ) : !reviewing ? (
            <>
              <p className="mb-5 text-sm text-muted">
                Record your regular earnings, variable income, or extra money.
              </p>

              {/* Income type */}
              <div className="mb-5 flex w-full gap-1 rounded-xl bg-gray-100 p-1">
                {incomeTypes.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleTypeChange(item)}
                    className={`min-w-0 flex-1 rounded-lg px-1 py-2 text-center text-xs font-semibold ${
                      type === item
                        ? 'bg-white text-brand shadow-sm'
                        : 'text-muted'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Income name
                  </label>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Part-time salary"
                    className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    {type === 'Fixed' ? 'Income amount' : 'Amount received'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="Enter amount"
                    className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand"
                  >
                    {incomeCategories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {type === 'Fixed' && (
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">
                      Payment frequency
                    </label>
                    <select
                      value={frequency}
                      onChange={(event) =>
                        setFrequency(
                          event.target.value as 'Weekly' | 'Biweekly' | 'Monthly',
                        )
                      }
                      className="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand"
                    >
                      <option value="Weekly">Weekly</option>
                      <option value="Biweekly">Biweekly</option>
                      <option value="Monthly">Monthly</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink">
                    {type === 'Fixed' ? 'Next payment date' : 'Date received'}
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                  />
                </div>
              </div>

              {type === 'Variable' && (
                <p className="mt-3 text-xs leading-5 text-muted">
                  Record each payment separately. Monthly variable income is
                  calculated from actual payments received.
                </p>
              )}

              {type === 'Extra' && (
                <p className="mt-3 text-xs leading-5 text-muted">
                  Extra income is recorded as a one-time payment.
                </p>
              )}

              {error && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                onClick={handleReview}
                className="mt-5 w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
              >
                Review income
              </button>
            </>
          ) : (
            <>
              <p className="mb-4 text-sm text-muted">
                Please review your income details before confirming.
              </p>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold text-muted">
                  {type.toUpperCase()} INCOME
                </p>

                <p className="mt-2 text-lg font-bold text-ink">{name}</p>

                <p className="mt-2 text-2xl font-bold text-brand">
                  ${Number(amount).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>

                <div className="mt-4 space-y-2 border-t border-line pt-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Category</span>
                    <span className="font-semibold text-ink">{category}</span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Frequency</span>
                    <span className="font-semibold text-ink">
                      {type === 'Fixed' ? frequency : 'One-time'}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Date</span>
                    <span className="font-semibold text-ink">{date}</span>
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
                  onClick={handleConfirm}
                  className="flex-1 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
                >
                  {editingId ? 'Save changes' : 'Confirm income'}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Delete confirmation */}
        {deleteId && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-5">
            <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
              <h3 className="font-bold text-ink">Delete income?</h3>
              <p className="mt-2 text-sm text-muted">
                This income record will be permanently deleted.
              </p>

              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => setDeleteId(null)}
                  className="flex-1 rounded-xl border border-line px-3 py-2.5 text-sm font-semibold text-ink"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteId)}
                  className="flex-1 rounded-xl bg-red-600 px-3 py-2.5 text-sm font-semibold text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
