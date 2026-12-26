import { useState, type ChangeEvent } from 'react'
import type { Expense } from '../data'
import Icon from './Icon'

type Props = {
  initialTab?: string
  onClose: () => void
  onConfirm: (expenses: Expense[]) => void
  categories: string[]
  onAddCategory: (name: string) => void
}

type Mode = 'Quick entry' | 'CSV import' | 'Recurring'

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let insideQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]

    if (char === '"') {
      if (insideQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        insideQuotes = !insideQuotes
      }
    } else if (char === ',' && !insideQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }

  result.push(current.trim())
  return result
}

export default function ExpenseModal({
  initialTab,
  onClose,
  onConfirm,
  categories,
  onAddCategory,
}: Props) {
  const [mode, setMode] = useState<Mode>(
    initialTab?.toLowerCase().includes('recurring')
      ? 'Recurring'
      : initialTab?.toLowerCase().includes('quick')
        ? 'Quick entry'
        : 'CSV import',
  )

  const [expenseName, setExpenseName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Other')
  const [newCategory, setNewCategory] = useState('')

  const [expenseDate, setExpenseDate] = useState(() => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  })

  const [fileName, setFileName] = useState('')
  const [csvExpenses, setCsvExpenses] = useState<Expense[]>([])
  const [error, setError] = useState('')
  const [reviewing, setReviewing] = useState(false)

  const handleFile = async (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0]
    if (!file) return

    setError('')
    setCsvExpenses([])
    setReviewing(false)
    setFileName(file.name)

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Please upload a CSV file.')
      return
    }

    try {
      const text = await file.text()
      const lines = text
        .replace(/^\uFEFF/, '')
        .split(/\r?\n/)
        .filter((line) => line.trim() !== '')

      if (lines.length < 2) {
        setError('Your CSV file does not contain any transactions.')
        return
      }

      const headers = parseCSVLine(lines[0]).map((header) =>
        header.toLowerCase().replace(/[\s_-]/g, ''),
      )

      const nameIndex = headers.findIndex((header) =>
        ['name', 'description', 'merchant', 'transaction'].includes(header),
      )

      const amountIndex = headers.findIndex((header) =>
        ['amount', 'total', 'value'].includes(header),
      )

      const categoryIndex = headers.findIndex(
        (header) => header === 'category',
      )

      if (nameIndex === -1 || amountIndex === -1) {
        setError(
          'CSV needs a name or description column and an amount column.',
        )
        return
      }

      const parsed: Expense[] = []

      for (const line of lines.slice(1)) {
        const columns = parseCSVLine(line)
        const name = columns[nameIndex]?.trim()
        const rawAmount = columns[amountIndex]
          ?.replace(/[$,\s]/g, '')
          .replace(/[()]/g, (char) => char === '(' ? '-' : '')

        const parsedAmount = Number(rawAmount)

        if (!name || !Number.isFinite(parsedAmount) || parsedAmount === 0) {
          continue
        }

        const csvCategory = columns[categoryIndex]?.trim()
        const matchedCategory = categories.find(
          (item) => item.toLowerCase() === csvCategory?.toLowerCase(),
        )

        parsed.push({
          id: crypto.randomUUID(),
          name,
          amount: Math.abs(parsedAmount),
          category: matchedCategory ?? 'Other',
          date: new Date().toISOString(),
          recurring: false,
        })
      }

      if (parsed.length === 0) {
        setError('No valid expense transactions were found.')
        return
      }

      setCsvExpenses(parsed)
      setReviewing(true)
    } catch {
      setError('Unable to read this CSV file. Please try another file.')
    }
  }

  const handleRecurringReview = () => {
    const parsedAmount = Number(amount)

    if (!expenseName.trim()) {
      setError('Please enter an expense name.')
      return
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid monthly amount.')
      return
    }

    setError('')
    setReviewing(true)
  }

  const handleConfirm = () => {
    if (mode === 'CSV import') {
      onConfirm(csvExpenses)
      return
    }

    onConfirm([
      {
        id: crypto.randomUUID(),
        name: expenseName.trim(),
        amount: Number(amount),
        category,
        date: mode === 'Quick entry'
          ? new Date(`${expenseDate}T12:00:00`).toISOString()
          : new Date().toISOString(),
        recurring: true,
      },
    ])
  }

  const handleModeChange = (nextMode: Mode) => {
    setMode(nextMode)
    setReviewing(false)
    setError('')
  }

  const expensesToReview =
    mode === 'CSV import'
      ? csvExpenses
      : [
          {
            name: expenseName.trim(),
            amount: Number(amount),
            category,
            date: expenseDate,
            recurring: mode === 'Recurring',
          },
        ]

  const totalToReview = expensesToReview.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-bold text-ink">
            {reviewing ? 'Review expense' : 'Add expenses'}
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
                Enter it by quick entry, import a CSV, or set up a monthly expense.
              </p>

              {/* Mode selector */}
              <div className="mb-5 flex w-full gap-1 rounded-xl bg-gray-100 p-1">
                {(['Quick entry', 'CSV import', 'Recurring'] as Mode[]).map((item) => (
                  <button
                    key={item}
                    onClick={() => handleModeChange(item)}
                    className={`min-w-0 flex-1 rounded-lg px-1 py-2 text-center text-xs font-semibold transition ${
                      mode === item
                        ? 'bg-white text-brand shadow-sm'
                        : 'text-muted'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {mode === 'CSV import' ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-ink">
                      Choose an expenses-only CSV
                    </h3>

                    <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-line p-6 text-center hover:border-brand">
                      <Icon name="upload" size={28} />
                      <span className="text-sm font-semibold text-brand">
                        Upload CSV
                      </span>
                      <span className="text-xs text-muted">
                        Choose your expense transaction file
                      </span>

                      <input
                        type="file"
                        accept=".csv,text/csv"
                        onChange={handleFile}
                        className="hidden"
                      />
                    </label>

                    {fileName && (
                      <p className="mt-2 text-xs text-muted">
                        Selected: {fileName}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-muted">
                    Your CSV should include a name or description column
                    and an amount column. Category is optional.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">
                      Expense name
                    </label>
                    <input
                      value={expenseName}
                      onChange={(event) => setExpenseName(event.target.value)}
                      placeholder="e.g. Rent"
                      className="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink">
                      {mode === 'Recurring' ? 'Monthly amount' : 'Amount'}
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={amount}
                      onChange={(event) => setAmount(event.target.value)}
                      placeholder="Enter monthly amount"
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
                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  {mode === 'Quick entry' && (
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-ink">
                        Transaction date
                      </label>

                      <input
                        type="date"
                        value={expenseDate}
                        onChange={(event) => setExpenseDate(event.target.value)}
                        className="w-full rounded-xl border border-line px-3 py-3 text-sm"
                      />
                    </div>
                  )}

                  <div className="flex gap-2">
                    <input
                      value={newCategory}
                      onChange={(event) => setNewCategory(event.target.value)}
                      placeholder="Create a category"
                      className="min-w-0 flex-1 rounded-xl border border-line px-3 py-2 text-sm"
                    />

                    <button
                      onClick={() => {
                        onAddCategory(newCategory)
                        setNewCategory('')
                      }}
                      className="rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white"
                    >
                        Add
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {mode !== 'CSV import' ? (
                <button
                  onClick={handleRecurringReview}
                  className="mt-5 w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
                >
                  Review expense
                </button>
              ) : null}
            </>
          ) : (
            <>
              <p className="mb-4 text-sm text-muted">
                Please review your expenses before confirming.
              </p>

              <div className="mb-4 rounded-xl bg-gray-50 p-3">
                <p className="text-xs text-muted">
                  {expensesToReview.length} transaction(s)
                </p>
                <p className="mt-1 text-2xl font-bold text-ink">
                  ${totalToReview.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div className="max-h-56 space-y-2 overflow-y-auto">
                {expensesToReview.map((expense, index) => (
                  <div
                    key={`${expense.name}-${index}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-line p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {expense.name}
                      </p>
                      <p className="text-xs text-muted">
                        {expense.category}
                        {expense.recurring ? ' · Monthly' : ''}
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-semibold text-ink">
                      ${expense.amount.toFixed(2)}
                    </p>
                  </div>
                ))}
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
                  Confirm expense
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
