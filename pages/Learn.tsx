import { lessons } from '../data'
import { Icon, Tile, Badge, panel, title } from '../components/ui'
import { PageIntro } from '../components/shared'

type Props = {
  learned: number[]
  setLesson: (index: number) => void
  open: (modal: string, tab?: string) => void
}

export default function LearnPage({ learned, setLesson, open }: Props) {
  return (
    <>
      <PageIntro
        eyebrow={'SMALL LESSONS, BIG CONFIDENCE'}
        heading={'Learning center'}
        desc={'Short, jargon-free lessons for the money decisions you make every day.'}
        action={
          <Badge>
            {learned.length} of {lessons.length} complete
          </Badge>
        }
      />
      <div className="mb-8 grid gap-2.5">
        {lessons.map(([label, desc, , icon], i) => (
          <button
            key={label}
            className={`${panel} flex min-h-20 items-center gap-3 p-3.5 text-left hover:border-brand`}
            onClick={() => {
              setLesson(i)
              open('lesson')
            }}
          >
            <Tile icon={icon} tone={i % 2 ? 'green' : 'indigo'} />
            <span className="min-w-0 flex-1">
              <span className={`${title} block`}>{label}</span>
              <span className="mt-0.5 block text-sm text-muted">{desc}</span>
              {learned.includes(i) && (
                <Badge>
                  <Icon name="check" size={13} /> Complete
                </Badge>
              )}
            </span>
            <span className="text-brand">
              <Icon name="chevron" size={17} />
            </span>
          </button>
        ))}
      </div>
    </>
  )
}
