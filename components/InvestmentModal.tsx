import { useState } from 'react'
import Icon from './Icon'
import { money, market } from '../data'

export type Investment = {
  id: string
  ticker: string
  quantity: number
  averagePrice: number
}

type Props = {
  onClose: () => void
  onSave: (investments: Investment[]) => void
}

type Tab = 'quick' | 'csv' | 'screenshot'

export default function InvestmentModal({ onClose, onSave }: Props) {
  const [tab, setTab] = useState<Tab>('quick')
  const [ticker, setTicker] = useState('')
  const [quantity, setQuantity] = useState('')
  const [averagePrice, setAveragePrice] = useState('')
  const [positions, setPositions] = useState<Investment[]>([])
  const [reviewing, setReviewing] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const totalCost = positions.reduce(
    (sum, item) => sum + item.quantity * item.averagePrice,
    0,
  )
  
  const [showSuggestions, setShowSuggestions] = useState(false)

    const searchResults = Object.entries(market)
      .filter(([symbol, stock]) => {
        const query = ticker.trim().toLowerCase()

        if (!query) return false

        return (
          symbol.toLowerCase().includes(query) ||
          stock.name.toLowerCase().includes(query)
        )
    })
  .slice(0, 5)

  const handleAdd = () => {
    const normalizedTicker = ticker.trim().toUpperCase()
    const qty = Number(quantity)
    const price = Number(averagePrice)

    if (!normalizedTicker) {
      setError('Please enter a ticker.')
      return
    }

    if (!/^[A-Z0-9.-]{1,15}$/.test(normalizedTicker)) {
      setError('Please enter a valid ticker symbol.')
      return
    }

    if (!quantity || !Number.isFinite(qty) || qty <= 0) {
      setError('Quantity must be greater than zero.')
      return
    }

    if (!averagePrice || !Number.isFinite(price) || price <= 0) {
      setError('Purchase price must be greater than zero.')
      return
    }

    const newPosition: Investment = {
      id: editingId ?? crypto.randomUUID(),
      ticker: normalizedTicker,
      quantity: qty,
      averagePrice: price,
    }

    setPositions((current) => {
      if (editingId) {
        return current.map((item) =>
          item.id === editingId ? newPosition : item
        )
      }

      return [...current, newPosition]
    })

    setTicker('')
    setQuantity('')
    setAveragePrice('')
    setEditingId(null)
    setError('')
  }

  const handleDelete = (id: string) => {
    setPositions((current) => current.filter((item) => item.id !== id))
  }

  const handleSave = () => {
    if (positions.length === 0) return
    onSave(positions)
  }

  const handleEdit = (item: Investment) => {
    setTicker(item.ticker)
    setQuantity(String(item.quantity))
    setAveragePrice(String(item.averagePrice))
    setEditingId(item.id)
    setReviewing(false)
    setTab('quick')
    setError('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">
            Add investments
          </h2>
          <button onClick={onClose} className="text-muted">
            <Icon name="close" size={18} />
          </button>
        </div>

        <p className="mt-2 text-sm text-muted">
          Add sample positions without connecting a brokerage.
          You’ll review every entry before saving.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {([
            { id: 'quick', label: 'Quick add', icon: 'plus-circle' },
            { id: 'csv', label: 'CSV import', icon: 'file-spreadsheet' },
            { id: 'screenshot', label: 'Screenshot', icon: 'scan' },
          ] as const).map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center gap-1 rounded-xl px-2 py-3 text-xs font-semibold ${
                tab === item.id
                  ? 'bg-brand/10 text-brand'
                  : 'bg-surface text-muted'
              }`}
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'quick' && (
          <div className="mt-5">
            {!reviewing ? (
              <>
                <div className="space-y-4">
                  <div className="relative">
                    <label className="mb-1 block text-sm font-semibold text-ink">
                      Ticker
                    </label>

                    <input
                      value={ticker}
                      onChange={(e) => {
                        setTicker(e.target.value)
                        setShowSuggestions(true)
                        setError('')
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => {
                        window.setTimeout(() => setShowSuggestions(false), 150)
                      }}
                      placeholder="Search ticker or company name"
                      autoComplete="off"
                      className="w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
                    />

                    {showSuggestions && ticker.trim() && (
                      <div className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-line bg-white shadow-lg">
                        {searchResults.length > 0 ? (
                          searchResults.map(([symbol, stock]) => (
                            <button
                              key={symbol}
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                setTicker(symbol)
                                setShowSuggestions(false)
                              }}
                              className="flex w-full items-center justify-between px-3 py-3 text-left hover:bg-surface"
                            >
                              <div>
                                <p className="text-sm font-bold text-ink">
                                  {symbol}
                                </p>
                                <p className="text-xs text-muted">
                                  {stock.name}
                                </p>
                              </div>

                              <span className="text-xs text-muted">
                                {stock.sector}
                              </span>
                            </button>
                          ))
                        ) : (
                          <p className="px-3 py-3 text-sm text-muted">
                            No matching stocks found
                          </p>
                        )}
                     </div>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold text-ink">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Number of shares"
                      className="w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold text-ink">
                      Average purchase price
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-sm text-muted">
                        $
                      </span>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={averagePrice}
                        onChange={(e) => setAveragePrice(e.target.value)}
                        placeholder="0.00"
                        className="w-full rounded-xl border border-line py-2.5 pl-7 pr-3 text-sm outline-none focus:border-brand"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs text-red-500">{error}</p>
                  )}

                  <button
                    onClick={handleAdd}
                    className="w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white"
                  >
                    Add to review
                  </button>
                </div>

                {positions.length > 0 && (
                  <div className="mt-6 border-t border-line pt-4">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-bold text-ink">
                        Added positions ({positions.length})
                      </h3>
                      <span className="text-xs text-muted">
                        {money(totalCost)} cost basis
                      </span>
                    </div>

                    <div className="space-y-2">
                      {positions.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-xl bg-surface p-3"
                        >
                          <div>
                            <p className="text-sm font-bold text-ink">
                              {item.ticker}
                            </p>
                            <p className="text-xs text-muted">
                              {item.quantity} shares · {money(item.averagePrice)} avg.
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-ink">
                              {money(item.quantity * item.averagePrice)}
                            </span>

                            <button
                              onClick={() => handleEdit(item)}
                              className="text-muted hover:text-brand"
                              title="Edit position"
                            >
                              <Icon name="pencil" size={16} />
                            </button>

                            <button
                              onClick={() => handleDelete(item.id)}
                              className="text-muted hover:text-red-500"
                              title="Delete position"
                            >
                              <Icon name="trash-2" size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setReviewing(true)}
                      className="mt-4 w-full rounded-xl border border-brand py-3 text-sm font-semibold text-brand"
                    >
                      Review investments
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <h3 className="text-base font-bold text-ink">
                  Review investments
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Make sure all your entries are correct before saving.
                </p>

                <div className="mt-4 space-y-2">
                  {positions.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl bg-surface p-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-ink">
                          {item.ticker}
                        </p>
                        <p className="text-xs text-muted">
                          {item.quantity} shares × {money(item.averagePrice)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-ink">
                          {money(item.quantity * item.averagePrice)}
                        </p>

                        <div className="mt-1 flex items-center justify-end gap-3">
                          <button
                            onClick={() => handleEdit(item)}
                            className="text-xs font-medium text-brand"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            className="text-xs text-red-500"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl bg-surface p-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Total positions</span>
                    <span className="font-semibold text-ink">
                      {positions.length}
                    </span>
                  </div>
                  <div className="mt-2 flex justify-between text-sm">
                    <span className="text-muted">Total cost basis</span>
                    <span className="font-bold text-ink">
                      {money(totalCost)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex gap-2">
                  <button
                    onClick={() => setReviewing(false)}
                    className="flex-1 rounded-xl border border-line py-3 text-sm font-semibold text-ink"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={positions.length === 0}
                    className="flex-1 rounded-xl bg-brand py-3 text-sm font-semibold text-white disabled:opacity-40"
                  >
                    Save investments
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {tab === 'csv' && (
          <div className="mt-6 rounded-xl bg-surface p-5 text-center">
            <Icon name="file-spreadsheet" size={28} />
            <p className="mt-3 text-sm font-semibold text-ink">
              CSV import
            </p>
            <p className="mt-1 text-xs text-muted">
              Import your investment positions from a CSV file.
            </p>
            <p className="mt-3 text-xs text-muted">
              CSV import will be available in the next step.
            </p>
          </div>
        )}

        {tab === 'screenshot' && (
          <div className="mt-6 rounded-xl bg-surface p-5 text-center">
            <Icon name="scan" size={28} />
            <p className="mt-3 text-sm font-semibold text-ink">
              Screenshot import
            </p>
            <p className="mt-1 text-xs text-muted">
              Upload a screenshot of your portfolio.
            </p>
            <p className="mt-3 text-xs text-muted">
              Screenshot recognition will be available in the next step.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
