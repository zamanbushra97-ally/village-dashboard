import type { GradeBand } from '../types'

type GradeRow = {
  grade: GradeBand
  range: string
  /** Card + legend swatch */
  swatch: string
  headline: string
  description: string
}

const GRADING: GradeRow[] = [
  {
    grade: 'A+',
    range: '90 – 100%',
    swatch: 'bg-emerald-600',
    headline: 'Exceptional',
    description: 'National-level benchmark performance',
  },
  {
    grade: 'A',
    range: '80 – 89%',
    swatch: 'bg-teal-600',
    headline: 'Excellent',
    description: 'Comprehensive and high-quality development',
  },
  {
    grade: 'A-',
    range: '70 – 79%',
    swatch: 'bg-blue-700',
    headline: 'Very Good',
    description: 'Strong performance with minor improvement areas',
  },
  {
    grade: 'B+',
    range: '60 – 69%',
    swatch: 'bg-sky-500',
    headline: 'Good',
    description: 'Solid foundation with clear pathways for advancement',
  },
  {
    grade: 'B',
    range: '50 – 59%',
    swatch: 'bg-violet-600',
    headline: 'Average',
    description: 'Basic coverage achieved; quality improvement needed',
  },
  {
    grade: 'C',
    range: '40 – 49%',
    swatch: 'bg-amber-500',
    headline: 'Below Average',
    description: 'Significant gaps in scheme delivery',
  },
  {
    grade: 'D',
    range: 'Below 40%',
    swatch: 'bg-orange-600',
    headline: 'Critical',
    description: 'Urgent intervention and capacity building required',
  },
]

export type GradingScaleVariant = 'banner' | 'sidebar'

interface GradingScaleProps {
  /** `sidebar`: compact card for the right column; `banner`: full-width strip */
  variant?: GradingScaleVariant
}

export function GradingScale({ variant = 'banner' }: GradingScaleProps) {
  const sidebar = variant === 'sidebar'

  return (
    <section
      className={
        sidebar
          ? 'w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#0a1628] via-[#0c2340] to-[#0a1628] shadow-lg ring-1 ring-white/5'
          : 'w-full border-b border-[#1e3a5f]/80 bg-gradient-to-b from-[#0a1628] via-[#0c2340] to-[#0a1628]'
      }
      aria-labelledby="grading-scale-heading"
    >
      <div
        className={
          sidebar
            ? 'px-3 py-5 sm:px-4 sm:py-6'
            : 'mx-auto max-w-[1600px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 xl:px-10 2xl:px-12'
        }
      >
        <h2
          id="grading-scale-heading"
          className={
            sidebar
              ? 'text-lg font-bold tracking-tight text-white'
              : 'text-xl font-bold tracking-tight text-white sm:text-2xl'
          }
        >
          Grading Scale
        </h2>
        <p
          className={
            sidebar
              ? 'mt-1.5 text-xs leading-relaxed text-slate-300'
              : 'mt-2 max-w-3xl text-sm leading-relaxed text-slate-300'
          }
        >
          Composite and headline grades use these bands (percentage points out of
          100).
        </p>

        <div
          className={
            sidebar
              ? 'mt-5 grid grid-cols-2 gap-2'
              : 'mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 lg:gap-4'
          }
        >
          {GRADING.map((row) => (
            <div
              key={row.grade}
              className={`flex flex-col justify-center rounded-lg px-2 py-3 text-center shadow-md ring-1 ring-white/10 ${
                sidebar ? 'min-h-[4.25rem]' : 'min-h-[5.5rem] rounded-xl px-3 py-4 shadow-lg sm:min-h-[6rem] sm:px-4'
              } ${row.swatch}`}
            >
              <p
                className={
                  sidebar
                    ? 'text-lg font-bold tabular-nums leading-none text-white'
                    : 'text-2xl font-bold tabular-nums leading-none text-white sm:text-[1.65rem]'
                }
              >
                {row.grade}
              </p>
              <p
                className={
                  sidebar
                    ? 'mt-1 text-[10px] font-medium leading-tight text-white/95'
                    : 'mt-2 text-[11px] font-medium leading-tight text-white/95 sm:text-xs'
                }
              >
                {row.range}
              </p>
            </div>
          ))}
        </div>

        <ul
          className={
            sidebar
              ? 'mt-5 space-y-2.5 border-t border-white/10 pt-5'
              : 'mt-10 max-w-4xl space-y-4 border-t border-white/10 pt-8'
          }
          role="list"
        >
          {GRADING.map((row) => (
            <li key={row.grade} className={sidebar ? 'flex gap-2.5' : 'flex gap-3 sm:gap-4'}>
              <span
                className={`mt-0.5 shrink-0 rounded-sm shadow-sm ring-1 ring-white/20 ${
                  sidebar ? 'h-3.5 w-3.5' : 'h-4 w-4 sm:h-[18px] sm:w-[18px]'
                } ${row.swatch}`}
                aria-hidden
              />
              <p
                className={
                  sidebar
                    ? 'min-w-0 text-[11px] leading-snug text-white sm:text-xs'
                    : 'min-w-0 text-sm leading-relaxed text-white sm:text-[15px]'
                }
              >
                <span className="font-medium text-white">{row.headline}</span>
                <span className="text-slate-300"> — </span>
                <em className="italic text-slate-200">{row.description}</em>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
