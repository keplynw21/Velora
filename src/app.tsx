import { useState } from 'react'
import Icon from '../components/Icon'
import Logo from '../components/Logo'
import Home from '../pages/Home'

const nav = [['Home', 'home'], ['Budget', 'wallet'], ['Invest', 'chart'], ['Learn', 'book'], ['Profile', 'user']]

export default function App() {
  const [page, setPage] = useState('Home')

  return (
    <div className="min-h-dvh bg-[#e9edf7] sm:py-4">
      <div className="mx-auto flex h-dvh max-w-[460px] flex-col overflow-hidden bg-paper sm:h-[calc(100dvh-2rem)] sm:rounded-[32px] sm:shadow-[0_16px_70px_#152b5826]">
        <header className="flex min-h-16 shrink-0 items-center justify-between border-b border-line bg-white px-5">
          <Logo />
          <button aria-label="Open profile" onClick={() => setPage('Profile')} className="grid size-9 place-items-center rounded-full bg-[#e8edff] text-xs font-bold text-brand">AM</button>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 [scrollbar-width:none]">
          {page === 'Home' ? (
            <Home onBudget={() => setPage('Budget')} onInvest={() => setPage('Invest')} onSoon={() => alert('Coming soon')} />
          ) : (
            <p className="text-muted">{page} page: coming soon</p>
          )}
        </main>

        <nav aria-label="Bottom navigation" className="grid shrink-0 grid-cols-5 border-t border-line bg-white px-1.5 py-1.5">
          {nav.map(([label, icon]) => (
            <button key={label} onClick={() => setPage(label)} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-sm font-bold ${page === label ? 'text-brand' : 'text-muted'}`}>
              <span className={`grid h-7 w-11 place-items-center rounded-full ${page === label ? 'bg-[#edf0ff]' : ''}`}><Icon name={icon} size={19} /></span>
              {label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}