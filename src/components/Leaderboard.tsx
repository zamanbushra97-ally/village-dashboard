import type { LeaderBadgeTone, LeaderEntry } from '../types'

interface LeaderboardProps {
  entries: LeaderEntry[]
}

function badgeToneClasses(tone: LeaderBadgeTone): string {
  switch (tone) {
    case 'purple':
      return 'bg-violet-100 text-violet-900 ring-1 ring-violet-200/80'
    case 'teal':
      return 'bg-teal-100 text-teal-900 ring-1 ring-teal-200/80'
    case 'blue':
      return 'bg-sky-100 text-sky-900 ring-1 ring-sky-200/80'
    case 'rose':
      return 'bg-rose-100 text-rose-900 ring-1 ring-rose-200/80'
    case 'amber':
      return 'bg-amber-100 text-amber-950 ring-1 ring-amber-300/80'
    default:
      return 'bg-slate-100 text-slate-800 ring-1 ring-slate-200/80'
  }
}

function TrophyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 text-orange-600"
      fill="currentColor"
      aria-hidden
    >
      <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
    </svg>
  )
}

export function Leaderboard({ entries }: LeaderboardProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-[#f4f7fb] p-4 shadow-sm">
      <h2 className="border-b border-slate-200/90 pb-3 text-lg font-semibold text-[#0c2340]">
        Recognition Wall
      </h2>
      <p className="mt-2 text-xs text-slate-600">
        Village honours — outstanding households, frontline workers, and community
        groups (FY 2025-26).
      </p>

      <ul className="mt-4 flex flex-col gap-4">
        {entries.map((entry) => (
          <li key={entry.id}>
            <article className="flex gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100"
                aria-hidden
              >
                <TrophyIcon />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold leading-snug text-[#0c2340]">
                  {entry.name}
                </h3>
                <span
                  className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${badgeToneClasses(entry.badgeTone)}`}
                >
                  {entry.category}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {entry.detail}
                </p>
                {entry.updatedAt && (
                  <p className="mt-2 text-[11px] text-slate-400">
                    Updated{' '}
                    {new Date(entry.updatedAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
