import Icon from './Icon'
import type { Page } from '../data'

type Props = {
  page: Page
  onNavigate: (page: Page) => void
}

const navItems = [
  { label: 'Home', icon: 'home' },
  { label: 'Budget', icon: 'wallet' },
  { label: 'Invest', icon: 'chart' },
  { label: 'Learn', icon: 'book' },
  { label: 'Profile', icon: 'user' },
] as const

function Sidebar({ page, onNavigate }: Props) {
  return (
    <nav className="shrink-0 border-t border-line bg-white px-3 pb-safe">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const active = page === item.label

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.label)}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 transition ${
                active
                  ? 'text-[var(--brand)]'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <Icon name={item.icon} size={21} />

              <span className={`text-[10px] ${
                active ? 'font-bold' : 'font-medium'
              }`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default Sidebar
