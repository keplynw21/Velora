import { useState } from 'react'
import { panel, title } from './styles'

const x = [52, 128, 204, 280, 356, 432]

export default function CashFlowChart({ income, spend }: { income: number; spend: number }) {
  const [period, setPeriod] = useState('6 months')
  const step = period === '6 months' ? 1 : 2
  const unit = Math.max(1000, Math.ceil(Math.max(income, spend) / 4000) * 1000)
  const today = new Date()
  const months = x.map((_, i) =>
    new Date(today.getFullYear(), today.getMonth() - (5 - i) * step, 1).toLocaleDateString('en-US', { month: 'short' }),
  )

  function toPoints(ratios: number[], amount: number, offset: number) {
    return ratios.map((ratio, i) => {
      let value = ratio * amount
      if (period === '12 months' && i < 5) value *= 0.78 + i * 0.043 + offset
      return [x[i], 170 - (value / (unit * 4)) * 148]
    })
  }

  function toCurve(points: number[][]) {
    return points
      .map(([a, b], i) => {
        if (i === 0) return `M${a} ${b}`
        const [c, d] = points[i - 1]
        return `C${(a + c) / 2} ${d},${(a + c) / 2} ${b},${a} ${b}`
      })
      .join(' ')
  }

  const incomePoints = toPoints([0.69, 0.81, 0.74, 0.94, 0.89, 1], income, 0)
  const spendPoints = toPoints([0.74, 0.87, 0.74, 0.91, 0.84, 1], spend, 0.02)

  return (
    <section className={`${panel} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className={title}>Cash flow overview</h2>
          <p className="mt-1 text-sm text-muted">See what’s coming in and going out.</p>
        </div>
        <select aria-label="Chart period" value={period} onChange={(e) => setPeriod(e.target.value)} className="min-h-11 rounded-lg border border-line bg-white px-2.5 text-sm font-bold">
          <option>6 months</option>
          <option>12 months</option>
        </select>
      </div>
      <div className="mt-3 flex gap-4 text-sm font-semibold text-muted">
        <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-brand" />Income</span>
        <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#7d93ee]" />Expenses</span>
      </div>
      <svg viewBox="0 0 452 200" className="mt-3 h-auto w-full overflow-visible" role="img" aria-label="Illustrative cash flow">
        {[22, 59, 96, 133, 170].map((y, i) => (
          <g key={y}>
            <line x1="51" x2="432" y1={y} y2={y} stroke="#e7ebf4" strokeDasharray="4 4" />
            <text x="0" y={y + 4} fill="#56647a" fontSize="12">{i === 4 ? '$0' : `$${(unit * (4 - i)) / 1000}k`}</text>
          </g>
        ))}
        <path d={`${toCurve(incomePoints)} L432 170 H52 Z`} fill="#6374f4" fillOpacity=".1" />
        <path d={toCurve(spendPoints)} fill="none" stroke="#7d93ee" strokeWidth="2.5" strokeDasharray="5 4" />
        <path d={toCurve(incomePoints)} fill="none" stroke="#3548da" strokeWidth="3" />
        {incomePoints.map(([a, b]) => <circle key={a} cx={a} cy={b} r="3" fill="white" stroke="#3548da" strokeWidth="2" />)}
        {months.map((month, i) => <text key={i} x={x[i]} y="194" textAnchor="middle" fill="#56647a" fontSize="12">{month}</text>)}
      </svg>
    </section>
  )
}
