import type { Dispatch,  ReactNode, SetStateAction } from 'react'
import { money, goals, prevLabel, type Profile, profileFields } from '../data'
import {
  Icon,
  Tile,
  Field,
  Progress,
  Trend,
  field,
  panel,
  title,
  solid,
  ghost,
  link,
} from './ui'

export function PageIntro({
  eyebrow,
  heading,
  desc,
  action,
}: {
  eyebrow: string
  heading: string
  desc: string
  action?: ReactNode
}) {
  return (
    <div className="mb-5 grid justify-items-start gap-3">
      <div>
        <p className="mb-1.5 text-xs font-extrabold tracking-[.13em] uppercase text-brand">
          {eyebrow}
        </p>
        <h1 className="font-display text-[32px] font-extrabold leading-tight tracking-[-.055em] text-navy">
          {heading}
        </h1>
        <p className="mt-1.5 text-sm leading-5 text-muted">{desc}</p>
      </div>
      {action}
    </div>
  )
}

export function Tabs({
  items,
  active,
  onPick,
}: {
  items: string[]
  active: string
  onPick: (value: string) => void
}) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Views">
      {items.map((item) => (
        <button
          type="button"
          key={item}
          aria-pressed={active === item}
          onClick={() => onPick(item)}
          className={`${active === item ? solid : ghost}`}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

export type Metric = {
  label: string
  val: number
  icon: string
  tone?: string
  caption: string
  positive?: boolean
  action?: () => void
  decimals?: number
}

export function Metrics({ items }: { items: Metric[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {items.map((m, i) => {
        const wide = items.length % 2 === 1 && i === items.length - 1
        return (
          <button
            key={m.label}
            onClick={m.action}
            disabled={!m.action}
            className={`${panel} min-w-0 p-3 text-left @min-[380px]/phone:p-3.5 ${wide ? 'col-span-2 flex flex-wrap items-center gap-x-3' : ''} ${m.action ? 'hover:border-[#abb7ff]' : ''}`}
          >
            <span className="flex items-center justify-between gap-1">
              <Tile icon={m.icon} tone={m.tone} />
              {m.action && (
                <span className="text-muted">
                  <Icon name="up" size={15} />
                </span>
              )}
            </span>
            <span className={`block min-w-0 ${wide ? '' : 'mt-2.5'}`}>
              <span className="block text-sm font-semibold text-muted">{m.label}</span>
              <strong className="mt-0.5 block break-words font-display text-[23px] font-extrabold leading-tight tracking-[-.055em] text-navy">
                {money(m.val, m.decimals)}
              </strong>
              <span
                className={`mt-1 block text-sm font-medium ${m.positive ? 'text-mint' : 'text-muted'}`}
              >
                {m.caption}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function getDaysRemaining(targetDate: string) {
  if (!targetDate) return null

  const [year, month, day] = targetDate.split('-').map(Number)

  const target = Date.UTC(year, month - 1, day)

  const today = new Date()
  const todayUTC = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  )

  return Math.round(
    (target - todayUTC) / (1000 * 60 * 60 * 24),
  )
}

export function ProgressGoal({
  profile,
  savingsGoal,
  targetDate,
  onEdit,
}: {
  profile: Profile
  savingsGoal: number
  targetDate: string
  onEdit: () => void
}) {
  const daysRemaining = getDaysRemaining(targetDate)

  const formattedDate = targetDate
    ? new Date(
        Number(targetDate.split('-')[0]),
        Number(targetDate.split('-')[1]) - 1,
        Number(targetDate.split('-')[2]),
      ).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Not set'

  const percentage =
    savingsGoal > 0
      ? Math.min(
          100,
          Math.round((profile.savings / savingsGoal) * 100),
        )
      : 0

  return (
    <div className={`${panel} p-5 sm:p-6`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className={title}>Financial goals</h2>
        <button className={link} onClick={onEdit}>
          Edit goal <Icon name="chevron" size={15} />
        </button>
      </div>

      <div className="my-3 flex items-start gap-3">
        <Tile icon="target" tone="blue" />

        <div className="min-w-0 flex-1">
          <div className="font-bold">{profile.goal}</div>
          <div className="mt-1 text-xs text-muted">
            Target date: {formattedDate}
          </div>
        </div>

        <div className="ml-auto flex shrink-0 flex-col items-end">
          <strong className="font-display text-2xl font-extrabold leading-tight tracking-tight text-brand">
            {daysRemaining === null
              ? '—'
              : Math.abs(daysRemaining)}
          </strong>

          <span className="text-xs font-medium text-muted">
            {daysRemaining === null
              ? 'days remaining'
              : daysRemaining < 0
                ? 'days overdue'
                : daysRemaining === 0
                  ? 'goal day!'
                  : 'days remaining'}
          </span>

          <strong className="mt-2 text-sm text-brand">
            {percentage}%
          </strong>
        </div>
      </div>

      <div className="mb-2 flex items-center">
        <span className="text-sm text-muted">
          {money(profile.savings)} of {money(savingsGoal)} target
        </span>
      </div>

      <Progress value={percentage} />
    </div>
  )
}

export function Insight({
  dining,
  savingIdea,
  onCoach,
}: {
  dining: number
  savingIdea: number
  onCoach: () => void
}) {
  return (
    <section className={`${panel} p-5 sm:p-6`}>
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-[#eef0ff] text-brand">
          <Icon name="spark" size={17} />
        </span>
        <h2 className={title}>Your Financial Insights</h2>
      </div>
      <p className="mt-1.5 text-sm text-muted">A little clarity goes a long way.</p>
      <div className="mt-4 rounded-xl border border-[#e3e7ff] bg-[#f4f5ff] p-3.5">
        <div className="flex items-center gap-2.5 font-bold text-navy">
          <span className="text-brand">
            <Icon name="cup" size={18} />
          </span>
          {dining > 200
            ? 'Dining spend is trending up'
            : 'Take a closer look at spending'}
        </div>
        <p className="mt-2 text-sm leading-6 text-[#394661]">
          {dining > 200 ? (
            <>
              Dining is up {Math.round((dining / 200 - 1) * 100)}% from the {prevLabel}{' '}
              sample. Cutting back {money(savingIdea)}/month could free up{' '}
              <strong>{money(savingIdea * 12)} a year.</strong>
            </>
          ) : (
            <>
              You’ve logged {money(dining)} in dining this month. Review your recurring
              expenses for other ways to save.
            </>
          )}
        </p>
      </div>
      <button className={`${link} mt-1`} onClick={onCoach}>
        Explore with your coach <Icon name="arrow" size={16} />
      </button>
    </section>
  )
}

type ChartProps = {
  income: number
  spend: number
  period: string
  setPeriod: (value: string) => void
  portfolio?: boolean
  benchmark?: boolean
}

export function ChartCard({
  income,
  spend,
  period,
  setPeriod,
  portfolio = false,
  benchmark = false,
}: ChartProps) {
  return (
    <section className={`${panel} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h2 className={title}>
            {portfolio ? 'Portfolio performance' : 'Cash flow overview'}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {portfolio
              ? 'Illustrative trend based on your demo holdings.'
              : 'See what’s coming in and going out.'}
          </p>
        </div>
        <select
          aria-label="Chart period"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="min-h-11 rounded-lg border border-line bg-white px-2.5 text-sm font-bold text-ink"
        >
          <option>6 months</option>
          <option>12 months</option>
        </select>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-muted">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-brand" />
          {portfolio ? 'Portfolio' : 'Income'}
        </span>
        {(!portfolio || benchmark) && (
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#7d93ee]" />
            {portfolio ? 'S&P 500 (illustrative)' : 'Expenses'}
          </span>
        )}
      </div>
      <div className="mt-3">
        <Trend
          income={income}
          spend={spend}
          period={period}
          portfolio={portfolio}
          benchmark={benchmark}
        />
      </div>
    </section>
  )
}
export type InputProps = {
  profile: Profile
  profileDraft: Profile
  setProfileDraft: Dispatch<SetStateAction<Profile>>
  update: <K extends keyof Profile>(key: K, value: Profile[K]) => void
  applyExpenses: (amount: number) => void
}
export function ProfileInputs({
  keys,
  mode = 'setup',
  profile,
  profileDraft,
  setProfileDraft,
  update,
  applyExpenses,
}: InputProps & {
  keys: (typeof profileFields)[number][0][]
  mode?: 'setup' | 'draft' | 'inline'
}) {
  return (
    <div
      className={`grid gap-3 ${mode === 'inline' ? 'grid-cols-2 [&>label]:min-w-0 [&>label]:content-end [&>label:has(input[data-full-row])]:col-span-2' : ''}`}
    >
      {keys.map((key) => {
        const values = mode === 'draft' ? profileDraft : profile
        const change = (value: string | number) =>
          mode === 'draft'
            ? setProfileDraft((p) => ({ ...p, [key]: value }))
            : update(key, value)
        const options: Partial<Record<keyof Profile, string[]>> = {
          goal: goals,
          experience: ['Just starting', 'Some experience', 'Experienced'],
          risk: ['Cautious', 'Balanced', 'Comfortable with ups and downs'],
          horizon: ['Under 3 years', '3–5 years', '5–10 years', '10+ years'],
        }
        return (
          <Field key={key} label={profileFields.find(([id]) => id === key)?.[1] ?? key}>
            {options[key] ? (
              <select
                className={`${field} ${mode === 'inline' ? 'min-w-0 truncate bg-paper' : ''}`}
                value={values[key]}
                onChange={(e) => change(e.target.value)}
              >
                {options[key].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : mode === 'inline' ? (
              <span className="relative block">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                >
                  $
                </span>
                <input
                  key={values[key]}
                  data-full-row={key === 'savings' ? true : undefined}
                  className={`${field} min-w-0 bg-paper pl-8 tabular-nums`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.01"
                  defaultValue={values[key]}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur()
                  }}
                  onBlur={(e) => {
                    const amount = e.currentTarget.valueAsNumber
                    if (!Number.isFinite(amount) || !e.currentTarget.validity.valid) {
                      e.currentTarget.value = String(values[key])
                      return
                    }
                    if (amount !== values[key]) {
                      change(amount)
                      if (key === 'expenses') applyExpenses(amount)
                    }
                  }}
                />
              </span>
            ) : (
              <input
                className={field}
                type="number"
                min={0}
                step="0.01"
                value={values[key]}
                onChange={(e) => change(Math.max(0, Number(e.target.value)))}
              />
            )}
          </Field>
        )
      })}
    </div>
  )
}
