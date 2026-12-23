// 示範資料：之後其他頁面也可以共用
export const profile = {
  name: 'Alex Morgan',
  income: 3250,
  savings: 8450,
  savingsGoal: 10000,
  goal: 'Save money',
}

export const expenses = [
  { name: 'Apartment rent', amount: 1250, category: 'Housing' },
  { name: 'Whole Foods', amount: 350, category: 'Groceries' },
  { name: 'Cafés & takeout', amount: 230, category: 'Dining' },
  { name: 'Train pass', amount: 145, category: 'Transport' },
  { name: 'Streaming & phone', amount: 105, category: 'Subscriptions' },
  { name: 'Weekend plans', amount: 100, category: 'Other' },
]

export const holdings = [
  { ticker: 'VOO', qty: 5, cost: 470, price: 516.04 },
  { ticker: 'AAPL', qty: 4, cost: 185, price: 228.5 },
  { ticker: 'MSFT', qty: 2, cost: 390, price: 415 },
  { ticker: 'NVDA', qty: 5, cost: 115, price: 136.2 },
]

export function money(x: number) {
  return x.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}
