import { useState } from 'react'
import {
  defaultProfile,
  expensesDemo,
  holdingsDemo,
  categories,
  knownPrices,
  market,
  type Page,
  type Profile,
} from '../data'

import Icon from '../components/Icon'
import Logo from '../components/Logo'
import HomePage from '../pages/Home'
import BudgetPage from '../pages/Budget'
import InvestPage from '../pages/Invest'
import LearnPage from '../pages/Learn'
import ProfilePage from '../pages/Profile'


export default function App() {
  const [page, setPage] = useState<Page>('Home')

  // Profile
  const [profile, setProfile] = useState(defaultProfile)
  const [notifications, setNotifications] = useState(true)

  // Budget
  const [expenses] = useState(expensesDemo)
  const [budgetTab, setBudgetTab] = useState('Overview')
  const [expenseFilter, setExpenseFilter] = useState('All')

  // Invest
  const [holdings] = useState(holdingsDemo)
  const [investTab, setInvestTab] = useState('Overview')
  const [, setSymbol] = useState('')

  // Learn
  const [learned] = useState<number[]>([])

  // Shared chart period
  const [period, setPeriod] = useState('6 months')

  // Monthly financial data
  const expenseTotal = expenses.reduce((sum, item) => sum + item.amount, 0)
  const saved = profile.income - expenseTotal

  const categoryData = categories
    .map((category) => ({
      name: category,
      value: expenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0),
    }))
    .filter((item) => item.value > 0)

  // Total amount originally invested
  const basis = holdings.reduce(
    (sum, holding) => sum + holding.qty * holding.cost,
    0,
  )

  // Current portfolio market value
  const value = holdings.reduce(
    (sum, holding) => sum + holding.qty * knownPrices(holding),
    0,
  )

  // Unrealized profit or loss
  const gain = value - basis

  // Portfolio return percentage
  const rate = basis > 0 ? (gain / basis) * 100 : 0

  const portfolioTotal = value

  const watch = ['AAPL', 'MSFT', 'NVDA', 'VOO']

  // Sector allocation
  const allocation = Object.entries(
    holdings.reduce<Record<string, number>>((result, holding) => {
      const sector = market[holding.ticker]?.sector ?? 'Other'

      result[sector] = (result[sector] ?? 0) +
        holding.qty * knownPrices(holding)

      return result
    }, {}),
  ).map(([name, value]) => ({ name, value }))

  // Technology exposure percentage
  const techValue = holdings.reduce((sum, holding) => {
    const sector = market[holding.ticker]?.sector

    return sector === 'Technology'
      ? sum + holding.qty * knownPrices(holding)
      : sum
  }, 0)

  const tech = value > 0
    ? Math.round((techValue / value) * 100)
    : 0

  const dining =
    expenses.find((item) => item.category === 'Dining')?.amount ?? 0

  const savingsGoal = 10000
  const savingIdea = 50

  const first = profile.name.split(' ')[0]

  const go = (nextPage: Page) => setPage(nextPage)

  const open = (modal: string, tab?: string) => {
    console.log('Open modal:', modal, tab)
  }

  const openCoach = () => open('coach')

  const setLesson = (index: number) => {
    console.log('Open lesson:', index)
  }

  const initials = profile.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  const update = <K extends keyof Profile,>(
    key: K,
    value: Profile[K],
  ) => {
    setProfile((current) => ({
      ...current,
      [key]: value,
    }))
  }

  const nav = [
    ['Home', 'home'],
    ['Budget', 'wallet'],
    ['Invest', 'chart'],
    ['Learn', 'book'],
    ['Profile', 'user'],
  ] as const

  return (
    <div className="min-h-dvh bg-[#e9edf7] sm:py-4">
      <div className="mx-auto flex h-dvh max-w-[460px] flex-col overflow-hidden bg-paper sm:h-[calc(100dvh-2rem)] sm:rounded-[32px] sm:shadow-[0_16px_70px_#152b5826]">

        <header className="flex min-h-16 shrink-0 items-center justify-between border-b border-line bg-white px-5">
          <Logo />

          <button
            aria-label="Open profile"
            onClick={() => go('Profile')}
            className="grid size-9 place-items-center rounded-full bg-[#e8edff] text-xs font-bold text-brand"
          >
            {profile.name.slice(0, 1)}
          </button>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 [scrollbar-width:none]">
          {page === 'Home' && (
            <HomePage
              profile={profile}
              savingsGoal={savingsGoal}
              dining={dining}
              savingIdea={savingIdea}
              openCoach={openCoach}
              period={period}
              setPeriod={setPeriod}
              first={first}
              total={expenseTotal}
              saved={saved}
              value={value}
              rate={rate}
              go={go}
              open={open}
              setLesson={setLesson}
            />
          )}

          {page === 'Budget' && (
            <BudgetPage 
              profile={profile}
              savingsGoal={savingsGoal}
              dining={dining}
              savingIdea={savingIdea}
              openCoach={openCoach}
              expenses={expenses}
              total={expenseTotal}
              saved={saved}
              categoryData={categoryData}
              budgetTab={budgetTab}
              setBudgetTab={setBudgetTab}
              expenseFilter={expenseFilter}
              setExpenseFilter={setExpenseFilter}
              open={open}
            />
          )}

          {page === 'Invest' && (
            <InvestPage 
              period={period}
              setPeriod={setPeriod}
              holdings={holdings}
              watch={watch}
              value={value}
              basis={basis}
              gain={gain}
              rate={rate}
              total={portfolioTotal}
              tech={tech}
              allocation={allocation}
              investTab={investTab}
              setInvestTab={setInvestTab}
              setSymbol={setSymbol}
              setLesson={setLesson}
              open={open}
            />
          )}

          {page === 'Learn' && (
            <LearnPage 
              learned={learned}
              setLesson={setLesson}
              open={open}
            />
          )}

          {page === 'Profile' && (
            <ProfilePage 
              profile={profile}
              savingsGoal={savingsGoal}
              initials={initials}
              notifications={notifications}
              setNotifications={setNotifications}
              update={update}
              open={open}
            />
          )}
        
        </main>

        <nav
          aria-label="Bottom navigation"
          className="grid shrink-0 grid-cols-5 border-t border-line bg-white px-1.5 py-1.5"
        >
          {nav.map(([label, icon]) => (
            <button
              key={label}
              onClick={() => go(label)}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-sm font-bold ${
                page === label ? 'text-brand' : 'text-muted'
              }`}
            >
              <span
                className={`grid h-7 w-11 place-items-center rounded-full ${
                  page === label ? 'bg-[#edf0ff]' : ''
                }`}
              >
                <Icon name={icon} size={19} />
              </span>
              {label}
            </button>
          ))}
        </nav>

      </div>
    </div>
  )
}
