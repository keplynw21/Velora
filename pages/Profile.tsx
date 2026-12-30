import { type Profile } from '../data'
import { Icon, panel, title, solid } from '../components/ui'
import { PageIntro, ProgressGoal, ProfileInputs } from '../components/shared'

type Props = {
  profile: Profile
  savingsGoal: number
  initials: string
  notifications: boolean
  setNotifications: (value: boolean) => void
  update: <K extends keyof Profile>(key: K, value: Profile[K]) => void
  open: (modal: string, tab?: string) => void
  goalTargetDate: string
}

export default function ProfilePage({
  profile,
  savingsGoal,
  initials,
  notifications,
  setNotifications,
  update,
  open,
  goalTargetDate,
}: Props) {
  return (
    <>
      <PageIntro
        eyebrow={'MAKE VELORA YOURS'}
        heading={'Profile & settings'}
        desc={'Manage your financial goals, demo preferences, and data.'}
        action={
          <button className={solid} onClick={() => open('auth', 'Signup')}>
            Start demo signup <Icon name="arrow" size={17} />
          </button>
        }
      />
      <div className="mb-8 grid gap-4">
        <section className={`${panel} p-5 sm:p-6`}>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-[#edf0ff] font-bold text-brand">
              {initials}
            </span>
            <div>
              <h2 className={title}>{profile.name || 'Demo user'}</h2>
              <p className="text-sm text-muted">Personal financial profile</p>
            </div>
          </div>
          <ProfileInputs
            keys={[
              'name',
              'income',
              'savings',
              'invest',
              'goal',
              'experience',
              'risk',
              'horizon',
            ]}
            profile={profile}
            update={update}
          />
          <p className="mt-4 text-sm text-muted">
            Changes update this demo immediately and are not saved after refresh.
          </p>
        </section>
        <div className="grid content-start gap-4">
          <ProgressGoal
            profile={profile}
            savingsGoal={savingsGoal}
            targetDate={goalTargetDate}
            onEdit={() => open('goal')}
          />
          <section className={`${panel} p-5 sm:p-6`}>
            <h2 className={title}>Account settings</h2>
            <div className="mt-2 grid">
              <button
                className="flex min-h-11 items-center justify-between gap-2 text-sm font-bold hover:text-brand"
                onClick={() => open('auth', 'Login')}
              >
                Demo sign in <Icon name="chevron" size={17} />
              </button>
              <label className="flex min-h-11 items-center justify-between gap-2 text-sm font-bold">
                Demo notifications
                <input
                  className="size-5 accent-brand"
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                />
              </label>
              <button
                className="flex min-h-11 items-center justify-between gap-2 text-sm font-bold hover:text-brand"
                onClick={() => open('privacy')}
              >
                Privacy, security & data <Icon name="chevron" size={17} />
              </button>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
