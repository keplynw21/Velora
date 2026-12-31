import { useMemo, useState } from 'react'
import { market } from '../data'
import Icon from './Icon'

type Props = {
  watch: string[]
  onClose: () => void
  onSave: (tickers: string[]) => void
}

export default function WatchlistModal({
  watch,
  onClose,
  onSave,
}: Props) {
  const [draftWatch, setDraftWatch] = useState<string[]>(watch)
  const [query, setQuery] = useState('')

  const searchResults = useMemo(() => {
    const search = query.trim().toLowerCase()

    if (!search) return []

    return Object.entries(market)
      .filter(([ticker, stock]) => {
        return (
          ticker.toLowerCase().includes(search) ||
          stock.name.toLowerCase().includes(search)
        )
      })
      .filter(([ticker]) => !draftWatch.includes(ticker))
      .slice(0, 5)
  }, [query, draftWatch])

  const addStock = (ticker: string) => {
    setDraftWatch((current) =>
      current.includes(ticker)
        ? current
        : [...current, ticker],
    )
    setQuery('')
  }

  const removeStock = (ticker: string) => {
    setDraftWatch((current) =>
      current.filter((item) => item !== ticker),
    )
  }

  const handleSave = () => {
    onSave(draftWatch)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-ink">
            Manage watchlist
          </h2>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-muted hover:bg-slate-100"
            aria-label="Close"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <p className="mb-5 text-sm text-muted">
          Search and add stocks you want to follow.
        </p>

        {/* Search */}
        <div className="relative mb-5">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search ticker or company name..."
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand"
          />

          {query.trim() !== '' && (
            <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-line bg-white shadow-lg">
              {searchResults.length > 0 ? (
                searchResults.map(([ticker, stock]) => (
                  <button
                    key={ticker}
                    onClick={() => addStock(ticker)}
                    className="flex w-full items-center justify-between border-b border-line px-4 py-3 text-left last:border-0 hover:bg-slate-50"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {ticker}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {stock.name}
                      </p>
                    </div>

                    <span className="text-sm font-semibold text-brand">
                      + Add
                    </span>
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-sm text-muted">
                  No matching stocks found.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Watchlist */}
        <div className="mb-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold text-ink">
              Your watchlist
            </h3>

            <span className="text-xs text-muted">
              {draftWatch.length} stocks
            </span>
          </div>

          {draftWatch.length > 0 ? (
            <div className="divide-y divide-line">
              {draftWatch.map((ticker) => {
                const stock = market[ticker]

                return (
                  <div
                    key={ticker}
                    className="flex items-center justify-between py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {ticker}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {stock?.name ?? 'Stock'}
                      </p>
                    </div>

                    <button
                      onClick={() => removeStock(ticker)}
                      className="rounded-lg px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
              <p className="text-sm font-medium text-ink">
                Your watchlist is empty
              </p>
              <p className="mt-1 text-xs text-muted">
                Search for a stock to get started.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-line py-3 text-sm font-semibold text-muted hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex-1 rounded-xl bg-brand py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  )
}
