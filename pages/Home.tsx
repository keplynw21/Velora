import CashFlowChart from '../components/CashFlowChart'
import Icon from '../components/Icon'
import Orbital from '../components/Orbital'
import { panel, title } from '../components/styles'
import { expenses, holdings, money, profile } from '../data'

type Props = {
  onBudget: () => void
  onInvest: () => void
  onSoon: () => void // 還沒做的功能
}

export default function Home({ onBudget, onInvest, onSoon }: Props) {
  const spent = expenses.reduce((sum, e) => sum + e.amount, 0)
  const saved = profile.income - spent
  const value = holdings.reduce((sum, h) => sum + h.qty * h.price, 0)
  const cost = holdings.reduce((sum, h) => sum + h.qty * h.cost, 0)
  const rate = ((value - cost) / cost) * 100
  const goalPercent = Math.min(100, Math.round((profile.savings / profile.savingsGoal) * 100))
  const month = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const cards = [
    { label: 'Monthly income', amount: profile.income, note: 'After tax', icon: 'up', color: 'bg-[#eaf3ff] text-[#245c9d]', onClick: onSoon },
    { label: 'Monthly expenses', amount: spent, note: `${Math.round((spent / profile.income) * 100)}% of income`, icon: 'wallet', color: 'bg-[#fff2e8] text-[#a14c20]', onClick: onBudget },
    { label: 'Investment value', amount: value, note: `${rate >= 0 ? '+' : ''}${rate.toFixed(1)}% all time`, icon: 'chart', color: 'bg-[#eef0ff] text-brand', onClick: onInvest },
  ]

  return (
    <div className="grid gap-4 pb-4">
      <div>
        <p className="mb-1.5 text-xs font-extrabold tracking-[.13em] uppercase text-brand">{month}</p>
        <h1 className="font-display text-[32px] font-extrabold leading-tight tracking-[-.055em] text-navy">Welcome back, {profile.name.split(' ')[0]}</h1>
        <p className="mt-1.5 text-sm text-muted">Here’s how your money is doing.</p>
      </div>

      <section className="relative isolate overflow-hidden rounded-[22px] p-5 text-white" style={{ backgroundImage: 'radial-gradient(ellipse at 95% 110%, #283da5 0%, #141f60 48%, #0b163e 88%)' }}>
        <div className="absolute inset-0 opacity-70"><Orbital /></div>
        <div className="relative">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#e1e7ff]"><Icon name="bank" size={17} /> Total savings</div>
          <h2 className="mt-1 font-display text-[38px] font-extrabold leading-tight tracking-[-.06em]">{money(profile.savings)}</h2>
          <button onClick={onBudget} className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#8091db] bg-[#202e6c] px-3 text-sm font-bold hover:bg-[#313f80]">
            View savings goals <Icon name="arrow" size={16} />
          </button>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2.5">
        <button onClick={onSoon} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white"><Icon name="plus" size={18} /> Add transaction</button>
        <button onClick={onSoon} className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white text-sm font-bold text-brand"><Icon name="spark" size={18} /> Ask your coach</button>
      </div>

      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className={title}>Money at a glance</h2>
          <span className="text-sm text-muted">This month</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {cards.map((card) => (
            <button key={card.label} onClick={card.onClick} className={`${panel} p-3.5 text-left last:col-span-2`}>
              <span className="flex items-center justify-between">
                <span className={`grid size-10 place-items-center rounded-xl ${card.color}`}><Icon name={card.icon} size={19} /></span>
                <span className="text-muted"><Icon name="up" size={15} /></span>
              </span>
              <span className="mt-2.5 block text-sm font-semibold text-muted">{card.label}</span>
              <strong className="block font-display text-[23px] font-extrabold tracking-[-.055em] text-navy">{money(card.amount)}</strong>
              <span className="block text-sm text-muted">{card.note}</span>
            </button>
          ))}
        </div>
      </section>

      <CashFlowChart income={profile.income} spend={spent} />

      <section className={`${panel} p-5`}>
        <h2 className={title}>Financial goals</h2>
        <p className="my-3 flex justify-between text-sm">
          <span><strong>{profile.goal}</strong> · {money(profile.savings)} of {money(profile.savingsGoal)}</span>
          <strong className="text-brand">{goalPercent}%</strong>
        </p>
        <div className="h-2 overflow-hidden rounded-full bg-[#edf0fa]">
          <div className="h-full rounded-full bg-brand" style={{ width: `${goalPercent}%` }} />
        </div>
        <p className="mt-3 text-sm text-muted">{money(saved)} left after expenses this month.</p>
      </section>
    </div>
  )
}
