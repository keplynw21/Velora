// 示範資料：之後其他頁面也可以共用
//export const profile = {
//  name: 'Alex Morgan',
//  income: 3250,
//  savings: 8450,
//  savingsGoal: 10000,
//  goal: 'Save money',
//}

//export const expenses = [
//  { name: 'Apartment rent', amount: 1250, category: 'Housing' },
//  { name: 'Whole Foods', amount: 350, category: 'Groceries' },
//  { name: 'Cafés & takeout', amount: 230, category: 'Dining' },
//  { name: 'Train pass', amount: 145, category: 'Transport' },
//  { name: 'Streaming & phone', amount: 105, category: 'Subscriptions' },
//  { name: 'Weekend plans', amount: 100, category: 'Other' },
//]

//export const holdings = [
//  { ticker: 'VOO', qty: 5, cost: 470, price: 516.04 },
//  { ticker: 'AAPL', qty: 4, cost: 185, price: 228.5 },
//  { ticker: 'MSFT', qty: 2, cost: 390, price: 415 },
//  { ticker: 'NVDA', qty: 5, cost: 115, price: 136.2 },
//]

// export function money(x: number) {
//  return x.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
//}

export const nav = [
  ['Home', 'home'],
  ['Budget', 'wallet'],
  ['Invest', 'chart'],
  ['Learn', 'book'],
  ['Profile', 'user'],
] as const
export type Page = (typeof nav)[number][0]
export type Expense = {
  id:string
  name: string
  amount: number
  category: string
  date: string
  recurring?: boolean
}
export type Holding = { ticker: string; qty: number; cost: number }
export type Profile = {
  name: string
  income: number
  expenses: number
  savings: number
  invest: number
  goal: string
  experience: string
  risk: string
  horizon: string
}
export const defaultProfile: Profile = {
  name: 'Alex Morgan',
  income: 3250,
  expenses: 2180,
  savings: 8450,
  invest: 250,
  goal: 'Save money',
  experience: 'Just starting',
  risk: 'Balanced',
  horizon: '3–5 years',
}
export const expensesDemo: Expense[] = [
  { id: '1', name: 'Apartment rent', amount: 1250, category: 'Housing', date: '2026-12-05T09:30:00', recurring: true },
  { id: '2', name: 'Whole Foods', amount: 350, category: 'Groceries', date: '2026-12-10T09:30:00' },
  { id: '3', name: 'Cafés', amount: 230, category: 'Dining', date: '2026-12-25T09:30:00'},
  { id: '4', name: 'Train pass', amount: 145, category: 'Transport', date: '2026-12-16T09:30:00', recurring: true },
  { id: '5', name: 'Netflix', amount: 20, category: 'Subscriptions', date: '2026-12-08T09:30:00', recurring: true },
  { id: '6', name: 'Weekend plans', amount: 100, category: 'Other', date: '2026-12-26T09:30:00' },
]
export const holdingsDemo: Holding[] = [
  { ticker: 'VOO', qty: 5, cost: 470 },
  { ticker: 'AAPL', qty: 4, cost: 185 },
  { ticker: 'MSFT', qty: 2, cost: 390 },
  { ticker: 'NVDA', qty: 5, cost: 115 },
]
export const market: Record<string, { name: string; price: number; sector: string }> = {
  AAPL: { name: 'Apple', price: 228.5, sector: 'Technology' },
  MSFT: { name: 'Microsoft', price: 415, sector: 'Technology' },
  NVDA: { name: 'NVIDIA', price: 136.2, sector: 'Technology' },
  VOO: { name: 'Vanguard S&P 500 ETF', price: 516.04, sector: 'Broad market ETF' },
}
export const goals = [
  'Save money',
  'Build long-term wealth',
  'Save for a major purchase',
  'Financial independence',
  'Retirement planning',
]

export const defaultCategories = [
  'Housing',
  'Groceries',
  'Dining',
  'Transport',
  'Subscriptions',
  'Entertainment',
  'Healthcare',
  'Education',
  'Shopping',
  'Other',
] as const

export const chartColors = [
  '#3548d4',
  '#7d93ff',
  '#a68bef',
  '#37a489',
  '#e9a440',
  '#a2afc6',
]
export const lessons = [
  [
    'Stock Market Basics',
    'Understand what a stock is and why prices move.',
    'Owning a stock means owning a small share of a company. Prices change as buyers and sellers revise what they think that share is worth. You can lose money, even in a well-known company.',
    'chart',
  ],
  [
    'ETFs Explained',
    'Meet the investment that holds a little bit of everything.',
    'An exchange-traded fund is a basket of investments that trades like a stock. Broad-market ETFs can make diversification easier, but always check their holdings, fees, and risks.',
    'bank',
  ],
  [
    'Understanding Risk',
    'Find out what risk means for your goals.',
    'Risk is the chance your investment will lose value or fail to meet your needs. Money you need soon generally has less time to recover from a downturn.',
    'shield',
  ],
  [
    'Portfolio Diversification',
    'Learn why spreading investments matters.',
    'Diversification spreads your exposure across companies and asset types. It cannot eliminate losses, but can reduce dependence on any one investment.',
    'target',
  ],
  [
    'Compound Interest',
    'See how growth can build on itself over time.',
    'Compounding happens when your gains start earning gains of their own. The calculator below illustrates a steady hypothetical rate, not a prediction.',
    'chart',
  ],
  [
    'Budgeting and Saving',
    'Build a simple plan for what comes in and goes out.',
    'Start with take-home pay, subtract essential bills, and make a realistic plan for savings and flexible spending. Review and adjust as life changes.',
    'wallet',
  ],
  [
    'Long-Term Investing',
    'Think in years, not in market headlines.',
    'Time can help you ride out short-term volatility, but it does not guarantee growth. Match your investment strategy to when you will need the money.',
    'calendar',
  ],
]
export const money = (x: number, decimals = 0) =>
  x.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
export function csvRows(text: string) {
  const rows: string[][] = []
  let row: string[] = [],
    item = '',
    quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        item += '"'
        i++
      } else quoted = !quoted
    } else if (!quoted && (c === ',' || c === '\n')) {
      row.push(item.trim())
      item = ''
      if (c === '\n') {
        rows.push(row)
        row = []
      }
    } else item += c
  }
  row.push(item.trim())
  if (row.some(Boolean)) rows.push(row)
  return rows.filter((r) => r.some(Boolean))
}
export function categorize(text: string) {
  const words = [
    /rent|mortgage|apartment/i,
    /grocery|grocer|market|whole foods/i,
    /lunch|dining|coffee|cafe|pizza|restaurant|dinner/i,
    /train|uber|fuel|transit|bus/i,
    /subscription|netflix|spotify|phone|insurance/i,
  ]
  const i = words.findIndex((r) => r.test(text))
  return defaultCategories[i < 0 ? 5 : i]
}
export const positive = (str: string) => {
  const number = Number(str.replace(/[$,\s]/g, ''))
  return Number.isFinite(number) ? Math.abs(number) : 0
}
export const knownPrices = (h: Holding) => market[h.ticker]?.price ?? h.cost
export const monthLabel = new Date().toLocaleDateString('en-US', {
  month: 'long',
  year: 'numeric',
})
export const prevLabel = new Date(
  new Date().getFullYear(),
  new Date().getMonth() - 1,
  1,
).toLocaleDateString('en-US', { month: 'long' })

export const profileFields = [
  ['income', 'Monthly income'],
  ['expenses', 'Monthly expenses'],
  ['savings', 'Current savings'],
  ['goal', 'Primary financial goal'],
  ['experience', 'Investment experience'],
  ['risk', 'Risk tolerance'],
  ['horizon', 'Investment time horizon'],
] as const
export const settingsGroups = [
  {
    label: 'Account',
    items: [
      ['manage', 'user', 'Manage profile'],
      ['security', 'shield', 'Password & security'],
      ['notifications', 'bell', 'Notifications'],
    ],
  },
  {
    label: 'Preferences',
    items: [
      ['about', 'info', 'About Us'],
      ['theme', 'spark', 'Theme'],
    ],
  },
  { label: 'Support', items: [['help', 'book', 'Help center']] },
] as const
export const themes = ['Classic', 'Lavender'] as const