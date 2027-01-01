import { type ChangeEvent, type ReactNode, type RefObject } from 'react'
import { type InputProps, PageIntro, ProfileInputs } from '../components/shared'
import { Icon, Tile, link, panel, title } from '../components/ui'
import { type Profile, profileFields, settingsGroups } from '../data'

type Props = {
  profile: Profile
  open: (modal: string, tab?: string) => void
  photoInput: RefObject<HTMLInputElement | null>
  changePhoto: (event: ChangeEvent<HTMLInputElement>) => void
  avatar: (size: string) => ReactNode
  photoError: string
  inputProps: InputProps
  theme: string
  notifications: boolean
  profileCreated: boolean
  demoSignedIn: boolean
}

export default function ProfilePage({
  profile,
  open,
  photoInput,
  changePhoto,
  avatar,
  photoError,
  inputProps,
  theme,
  notifications,
  profileCreated,
  demoSignedIn,
}: Props) {
  return (
    <>
      <PageIntro
        eyebrow={'YOUR ACCOUNT'}
        heading={'Profile'}
        desc={'Your financial details and app settings.'}
      />
      <div className="mb-5 grid gap-5">
        <section
          aria-label="Profile identity"
          className={`${panel} flex flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-5`}
        >
          <input
            ref={photoInput}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={changePhoto}
          />
          <button
            type="button"
            aria-label="Change profile picture"
            className="relative shrink-0 rounded-full ring-brand/25 hover:ring-4"
            onClick={() => photoInput.current?.click()}
          >
            {avatar('size-20 font-display text-2xl')}
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 grid size-7 place-items-center rounded-full border-2 border-white bg-brand text-white"
            >
              <Icon name="image" size={14} />
            </span>
          </button>
          <h2 className={`${title} min-w-0 flex-1 break-words text-[23px]`}>
            {profile.name}
          </h2>
          {photoError && (
            <p role="alert" className="basis-full text-sm font-bold text-[#ac3844]">
              {photoError}
            </p>
          )}
        </section>
        <section aria-labelledby="financial-profile" className={`${panel} p-4`}>
          <h2 id="financial-profile" className={`${title} flex items-center gap-2.5`}>
            <Tile icon="wallet" /> Financial profile
          </h2>
          <p className="mt-1 mb-4 text-sm text-muted">
            Tap any field to update it. Changes apply in this demo session.
          </p>
          <ProfileInputs
            keys={profileFields.map(([key]) => key)}
            mode="inline"
            {...inputProps}
          />
        </section>
        {settingsGroups.map((group) => (
          <section key={group.label} aria-label={group.label}>
            <h2 className={`${title} mb-2 px-1`}>{group.label}</h2>
            <div className={`${panel} divide-y divide-line px-3`}>
              {group.items.map(([id, icon, label]) => (
                <button
                  key={id}
                  className="flex min-h-13 w-full items-center gap-3 rounded-lg px-1 py-1.5 text-left text-sm font-bold hover:text-brand"
                  onClick={() => open(id)}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-paper text-brand">
                    <Icon name={icon} size={17} />
                  </span>
                  <span className="flex-1">{label}</span>
                  {id === 'theme' && (
                    <span className="font-medium text-muted">{theme}</span>
                  )}
                  {id === 'notifications' && (
                    <span className="font-medium text-muted">
                      {notifications ? 'On' : 'Off'}
                    </span>
                  )}
                  <span className="text-muted">
                    <Icon name="chevron" size={17} />
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
        {!profileCreated && (
          <div className="flex flex-wrap gap-x-4 px-1">
            <button
              className={link}
              onClick={() => {
                if (demoSignedIn) open('createProfile')
                else open('auth', 'Signup')
              }}
            >
              Create demo profile
            </button>
            {!demoSignedIn && (
              <button className={link} onClick={() => open('auth', 'Login')}>
                Demo sign in
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}
