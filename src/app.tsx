import { useEffect, useRef,useState, type ChangeEvent } from 'react'
import {
  defaultProfile,
  expensesDemo,
  holdingsDemo,
  defaultCategories,
  knownPrices,
  market,
  type Page,
  type Profile,
  type Expense,
} from '../data'
import { panel } from '../components/ui'
import Icon from '../components/Icon'
import Logo from '../components/Logo'
import HomePage from '../pages/Home'
import BudgetPage from '../pages/Budget'
import InvestPage from '../pages/Invest'
import LearnPage from '../pages/Learn'
import ProfilePage from '../pages/Profile'
import ExpenseModal from '../components/ExpenseModal'
import IncomeModal, {type Income,} from '../components/IncomeModal'
import GoalModal, {type RecurringContribution,} from '../components/GoalModal'
import InvestmentModal, {type Investment,} from '../components/InvestmentModal'
import StockDetailModal from '../components/StockDetailModal'
import WatchlistModal from '../components/WatchlistModal'
import LessonModal from '../components/LessonModal'
import Sidebar from '../components/sidebar'

export default function App() {
  const [page, setPage] = useState<Page>('Home')

  // Profile
  const [profile, setProfile] = useState(defaultProfile)
  const [profileDraft, setProfileDraft] = useState(defaultProfile)
  const [notifications, setNotifications] = useState(true)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [demoSignedIn, setDemoSignedIn] = useState(false)
  const [profileCreated, setProfileCreated] = useState(false)

  const [photo, setPhoto] = useState('')
  const [photoError, setPhotoError] = useState('')

  const [theme, setTheme] = useState<'Classic' | 'Lavender'>('Classic')

  const photoInput = useRef<HTMLInputElement>(null)

  // Budget
  const [expenses, setExpenses] = useState<Expense[]>(expensesDemo)
  const [budgetTab, setBudgetTab] = useState('Overview')
  const [expenseFilter, setExpenseFilter] = useState('All categories')

    /* Income*/
  const [incomes, setIncomes] = useState<Income[]>(() => {
    const saved = localStorage.getItem('velora-incomes')
    return saved ? JSON.parse(saved) as Income[] : []
  })

  useEffect(() => {
    localStorage.setItem('velora-incomes', JSON.stringify(incomes))
  }, [incomes])

  // Categories
  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('velora-categories')

    return saved
      ? JSON.parse(saved) as string[]
      : [...defaultCategories]
  })

  useEffect(() => {
    localStorage.setItem(
      'velora-categories',
      JSON.stringify(categories),
    )
  }, [categories])

  // Invest
  const [holdings, setHoldings] = useState(holdingsDemo)
  const [investTab, setInvestTab] = useState('Overview')
  const [symbol, setSymbol] = useState('')

  // Learn
  const [learned, setLearned] = useState<number[]>([])
  const [lesson, setLessonIndex] = useState(0)

  // Shared chart period
  const [period, setPeriod] = useState('6 months')

  // Monthly financial data
  const now = new Date()

  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const monthlyIncomeFromRecords = incomes.reduce((sum, income) => {
    const incomeDate = new Date(income.date)

    // Fixed income: normalize payment frequency into monthly amount
    if (income.type === 'Fixed') {
      const monthlyAmount =
        income.frequency === 'Weekly'
          ? income.amount * 52 / 12
          : income.frequency === 'Biweekly'
            ? income.amount * 26 / 12
            : income.amount

      return sum + monthlyAmount
    }

    // Variable and Extra: count only payments received this month
    const isCurrentMonth =
      incomeDate.getMonth() === currentMonth &&
      incomeDate.getFullYear() === currentYear

    return isCurrentMonth ? sum + income.amount : sum
  }, 0)

  // Keep the onboarding estimate until the user adds actual income records
  const monthlyIncome =
    incomes.length > 0
      ? monthlyIncomeFromRecords
      : profile.income

  const expenseTotal = expenses.reduce(
    (sum, item) => sum + item.amount,
    0,
  )

  const saved = monthlyIncome - expenseTotal

  // Pop up windows
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [modalTab, setModalTab] = useState<string | undefined>()
  const [toast, setToast] = useState('')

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

  const [watch, setWatch] = useState<string[]>(['AAPL', 'MSFT', 'NVDA', 'VOO',])

  const handleSaveWatchlist = (tickers: string[]) => {
    setWatch(tickers)
    setToast('Watchlist updated!')
    window.setTimeout(() => setToast(''), 3000)
  }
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

  // Customized Categories
  const addCategory = (name: string) => {
    const cleaned = name.trim()

    if (!cleaned) return

    const alreadyExists = categories.some(
      (category) =>
        category.toLowerCase() === cleaned.toLowerCase(),
    )

    if (alreadyExists) return

    setCategories((current) => [...current, cleaned])
  }

  // Modify Expenses
  const updateExpense = (
    id: string,
    updatedData: Partial<Expense>
  ) => {
    setExpenses((current) =>
      current.map((expense) =>
        expense.id === id
          ? { ...expense, ...updatedData }
          : expense
      )
    )
  }

  // Delete Expenses
  const deleteExpense = (id: string) => {
    setExpenses((current) =>
      current.filter((expense) => expense.id !== id)
    )
  }

  const dining =
    expenses.find((item) => item.category === 'Dining')?.amount ?? 0

  const [savingsGoal, setSavingsGoal] = useState(10000)
  const [goalTargetDate, setGoalTargetDate] = useState('')
  const savingIdea = 50

  const [savingsPlan, setSavingsPlan] = useState<{
    goal: string
    target: number
    targetDate: string
    recurring: RecurringContribution
  }>({
    goal: profile.goal,
    target: savingsGoal,
    targetDate: goalTargetDate,
    recurring: {
      enabled: false,
      amount: 0,
      frequency: 'Monthly',
      startDate: '',
    },
  })

  const first = profile.name.split(' ')[0]

  const go = (nextPage: Page) => setPage(nextPage)

  const open = (modal: string, tab?: string) => {
    setActiveModal(modal)
    setModalTab(tab)
  }

  const closeModal = () => {
    setActiveModal(null)
    setModalTab(undefined)
  }

  const handleAddExpenses = (newExpenses: Expense[]) => {
    setExpenses((current) => [...current, ...newExpenses])

    closeModal()

    const message =
      newExpenses.length === 1
        ? 'Transaction has been added!'
        : `${newExpenses.length} transactions have been added!`

    setToast(message)

    window.setTimeout(() => {
      setToast('')
    }, 3000)
  }

  const handleAddIncome = (newIncome: Income) => {
    setIncomes((current) => {
      const exists = current.some(
        (income) => income.id === newIncome.id
      )

      if (exists) {
        return current.map((income) =>
          income.id === newIncome.id ? newIncome : income
        )
      }

      return [...current, newIncome]
    })

    closeModal()
    setToast('Income updated successfully!')
    window.setTimeout(() => setToast(''), 3000)
  }

  const handleSaveInvestments = (investments: Investment[]) => {
    setHoldings((current) => {
      const updated = [...current]

      investments.forEach((investment) => {
        const index = updated.findIndex(
          (holding) =>
            holding.ticker.toUpperCase() === investment.ticker,
        )

        if (index === -1) {
          // New ticker
          updated.push({
            ticker: investment.ticker,
            qty: investment.quantity,
            cost: investment.averagePrice,
          })
        } else {
          // Existing ticker: merge and recalculate average cost
          const existing = updated[index]
          const totalQuantity =
            existing.qty + investment.quantity

          const totalCost =
            existing.qty * existing.cost +
            investment.quantity * investment.averagePrice

          updated[index] = {
            ...existing,
            qty: totalQuantity,
            cost: totalCost / totalQuantity,
          }
        }
      })

      return updated
    })

    closeModal()
    setToast('Investments added successfully!')
    window.setTimeout(() => setToast(''), 3000)
  }

  const openCoach = () => open('coach')

  const setLesson = (index: number) => {
    setLessonIndex(index)
  }

  const appliedExpenses = useRef(defaultProfile.expenses)
  const update = <K extends keyof Profile>(
    key: K,
    value: Profile[K],
  ) => {
    if (key === 'name') {
      setProfileCreated(true)
    }

    setProfile((current) => ({
      ...current,
      [key]: value,
    }))
  }

  const inputProps = {
    profile,
    profileDraft,
    setProfileDraft,
    update,
    applyExpenses,
  }

  const nav = [
    ['Home', 'home'],
    ['Budget', 'wallet'],
    ['Invest', 'chart'],
    ['Learn', 'book'],
    ['Profile', 'user'],
  ] as const

  function applyExpenses(amount: number) {
    if (amount !== appliedExpenses.current) {
      const scaled = expensesDemo.map((expense) => ({
        ...expense,
        amount:
          Math.round(
            (expense.amount * amount) / defaultProfile.expenses * 100,
          ) / 100,
      }))

      setExpenses((old) => [
        ...old.slice(0, -expensesDemo.length),
        ...scaled,
      ])

      appliedExpenses.current = amount
    }
  }

  const changePhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) return

    if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
      setPhotoError('Choose an image under 5 MB.')
      return
    }

    setPhotoError('')
    setPhoto(URL.createObjectURL(file))
  }

  const initials =
    profile.name
      .trim()
      .split(' ')
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join('') || 'V'

  const avatar = (size: string) => (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--brand-soft)] font-bold text-[var(--brand)] ${size}`}
    >
      {initials}

      {photo && (
        <img
          alt=""
          src={photo}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </span>
  )

  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo)
    }
  }, [photo])

  return (
    <div 
      data-theme={theme}
      className="min-h-dvh bg-(--app-bg) sm:py-4"
      >
      <div className="relative mx-auto flex h-dvh max-w-115 flex-col overflow-hidden bg-[var(--appp-bg)] sm:h-[calc(100dvh-2rem)] sm:rounded-[32px] sm:shadow-[0_16px_70px_#152b5826]">        
        <header className="relative flex min-h-16 shrink-0 items-center justify-between border-b border-line bg-white px-5">
          <Logo />

          <div className="flex items-center gap-3">

            {/* Notification Bell */}
            <button
              aria-label={notifications ? 'Open notifications' : 'Notifications are off'}
              aria-expanded={notificationOpen}
              onClick={() => setNotificationOpen(!notificationOpen)}
              className="relative grid size-9 place-items-center rounded-full text-muted hover:bg-gray-100"
            >
              <Icon
                name={notifications ? 'bell' : 'bellOff'}
                size={21}
              />

              {/* Unread badge only when notifications are ON */}
              {notifications && (
                <span className="absolute right-1 top-1 size-2 rounded-full bg-red-500 ring-2 ring-white" />
              )}
            </button>

            {/* Profile */}
            <button
              aria-label="Open profile"
              onClick={() => {
                setNotificationOpen(false)
                go('Profile')
              }}
              className="grid size-9 place-items-center rounded-full bg-[var(--brand-soft)] font-bold text-[var(--brand)]"
            >
              {profile.name.slice(0, 1)}
            </button>

          </div>

          {/* Notification Panel */}
          {notificationOpen && (
            <div className="absolute right-4 top-14 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-white p-4 shadow-xl">

              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-ink">
                  Notifications
                </h3>

                <button
                  onClick={() => setNotificationOpen(false)}
                  className="text-muted hover:text-ink"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>

              {!notifications && (
                <div className="mb-3 rounded-xl bg-gray-100 p-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                    <Icon name="bellOff" size={16} />
                    Silent mode
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Notifications are turned off. You can still view existing notifications.
                  </p>
                </div>
              )}

              <div className="space-y-3">

                <div className="flex gap-3">
                  <div className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
                    <Icon name="wallet" size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Budget reminder
                    </p>
                    <p className="text-xs text-muted">
                      You've spent 80% of your monthly dining budget.
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      Today
                    </p>
                  </div>
                </div>

                <div className="border-t border-line" />

                <div className="flex gap-3">
                  <div className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]">
                    <Icon name="target" size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Savings progress
                    </p>
                    <p className="text-xs text-muted">
                      You're getting closer to your savings goal!
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      Yesterday
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 [scrollbar-width:none]">
          {page === 'Home' && (
            <HomePage
              profile={profile}
              monthlyIncome={monthlyIncome}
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
              goalTargetDate={goalTargetDate}
              savingsPlan={savingsPlan}
            />
          )}

          {page === 'Budget' && (
            <BudgetPage 
              profile={profile}
              monthlyIncome={monthlyIncome}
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
              categories={categories}
              updateExpense={updateExpense}
              deleteExpense={deleteExpense}
              goalTargetDate={goalTargetDate}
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
              open={open}
              photoInput={photoInput}
              changePhoto={changePhoto}
              avatar={avatar}
              photoError={photoError}
              inputProps={inputProps}
              theme={theme}
              notifications={notifications}
              profileCreated={profileCreated}
              demoSignedIn={demoSignedIn}
            />
          )}
        
        </main>

        <Sidebar
          page={page}
          onNavigate={go}
        />
        
        {activeModal === 'expense' ? (
          <ExpenseModal
            initialTab={modalTab}
            onClose={closeModal}
            onConfirm={handleAddExpenses}
            categories={categories}
            onAddCategory={addCategory}
          />
        ): activeModal === 'income' ? (
          <IncomeModal
            incomes={incomes}
            onClose={closeModal}
            onConfirm={handleAddIncome}
            onDelete={(id) => {
              setIncomes((current) =>
                current.filter((income) => income.id !== id)
              )
            }}
          />
        ): activeModal === 'goal' ? (
          <GoalModal
            currentGoal={profile.goal}
            currentTarget={savingsGoal}
            currentSavings={profile.savings}
            currentTargetDate={goalTargetDate}
            currentRecurring={savingsPlan.recurring}
            onClose={closeModal}
            onSave={(goalName, targetAmount, targetDate, recurring) => {
              setProfile((current) => ({
                ...current,
                goal: goalName,
              }))

              setSavingsGoal(targetAmount)
              setGoalTargetDate(targetDate)

              setSavingsPlan({
                goal: goalName,
                target: targetAmount,
                targetDate,
                recurring,
              })

              closeModal()

              setToast('Savings goal updated!')
              window.setTimeout(() => setToast(''), 3000)
            }}
          />
        ): activeModal === 'investment' ? (
          <InvestmentModal
              onClose={closeModal}
              onSave={handleSaveInvestments}
          />
        ): activeModal === 'symbol' && symbol ? (
          <StockDetailModal
            ticker={symbol}
            holdings={holdings}
            onClose={closeModal}
          />
        ): activeModal === 'watch' ? (
          <WatchlistModal
            watch={watch}
            onClose={closeModal}
            onSave={(tickers) => {
              setWatch(tickers)
              setToast('Watchlist updated!')
            }}
          />
        ): activeModal === 'lesson' ? (
          <LessonModal
            lessonIndex={lesson}
            learned={learned}
            onClose={closeModal}
            onComplete={(index) => {
              setLearned((current) =>
                current.includes(index)
                  ? current
                  : [...current, index]
              )

              closeModal()
              setToast('Lesson marked complete!')
              window.setTimeout(() => setToast(''), 3000)
            }}
          />
        ): activeModal === 'theme' ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">

              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-ink">
                  Choose your theme
                </h2>

                <button onClick={closeModal}>
                  <Icon name="close" size={18} />
                </button>
              </div>

              {(['Classic', 'Lavender'] as const).map((choice) => (
                <label
                  key={choice}
                  className={`${panel} mb-2 flex cursor-pointer items-center gap-3 p-3`}
                >
                  <span
                    className={`size-8 rounded-full ${
                      choice === 'Classic'
                        ? 'bg-[#5268d9]'
                        : 'bg-[#9274c8]'
                    }`}
                  />

                  <span className="flex-1 font-semibold">{choice}</span>

                  <input
                    type="radio"
                    name="appearance"
                    checked={theme === choice}
                    onChange={() => {
                      setTheme(choice)
                      closeModal()
                    }}
                  />
                </label>
              ))}

            </div>
          </div>

        ): activeModal === 'about' ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">

            <div className="relative w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl">

              <button
                onClick={closeModal}
                aria-label="Close About Us"
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-gray-100 text-muted hover:bg-gray-200"
              >
                <Icon name="close" size={18} />
              </button>

              <div className="mb-6 mt-4 text-center">
                <h1 className="text-3xl font-extrabold tracking-tight text-brand">
                  velora.
                </h1>
              </div>

              <div className="text-center">
                <h2 className="text-xl font-bold leading-relaxed text-ink">
                  Less tracking.
                  <br />
                  <span className="text-brand">
                    More understanding.
                  </span>
                </h2>

                <div className="mx-auto my-5 h-1 w-10 rounded-full bg-brand" />
              </div>

              <p className="text-center text-sm leading-7 text-muted">
                Velora helps people who are new to managing money understand
                their spending, set savings goals, and learn about investing.
              </p>

              <div className="mt-6 rounded-2xl bg-[var(--brand-soft)] p-4">

                <div className="mb-2 flex items-center gap-2 text-brand">
                  <Icon name="graduation-cap" size={18} />

                  <span className="text-sm font-bold">
                    Built for learning
                  </span>
                </div>

                <p className="text-xs leading-6 text-muted">
                  It’s an educational tool, not a brokerage or financial adviser.
                </p>

              </div>

              <button
                onClick={closeModal}
                className="mt-6 w-full rounded-xl bg-brand py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                Got it
              </button>

            </div>
          </div>

        ): activeModal ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  {activeModal === 'symbol' && 'Stock Details'}
                  {activeModal === 'coach' && 'AI Financial Coach'}
                  {!['symbol', 'coach'].includes(activeModal) && 'Velora'}
                </h2>

                <button
                  onClick={closeModal}
                  className="text-2xl text-gray-400 hover:text-gray-700"
                >
                  ×
                </button>
              </div>

              <p className="text-sm text-gray-500">
                {modalTab || 'Welcome to Velora'}
              </p>

            </div>
          </div>
        ) : null}
      </div>
    </div>
  )}