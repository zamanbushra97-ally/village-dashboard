import type { GradeBand } from '../types'
import { gradeLabel } from '../lib/scoring'

interface TopBarProps {
  village: string
  district: string
  state: string
  financialYear: string
  lastSynced: string
  households: number
  population: number
  grade: GradeBand
  compositeScore: number
}

function IconHouse({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  )
}

function IconUsers({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
  )
}

function IconAward({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
      />
    </svg>
  )
}

function IconChart({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
      />
    </svg>
  )
}

/** Top accent + surface for “Current grade” */
function gradeStatCardClass(grade: GradeBand): string {
  if (grade === 'A+')
    return 'from-amber-50 via-white to-amber-50/30 ring-amber-200/50'
  if (grade === 'A' || grade === 'A-')
    return 'from-emerald-50 via-white to-emerald-50/30 ring-emerald-200/50'
  if (grade === 'B+' || grade === 'B')
    return 'from-orange-50 via-white to-orange-50/30 ring-orange-200/50'
  return 'from-rose-50 via-white to-rose-50/30 ring-rose-200/50'
}

function gradeAccentBar(grade: GradeBand): string {
  if (grade === 'A+') return 'from-amber-500 via-amber-400 to-yellow-300'
  if (grade === 'A' || grade === 'A-')
    return 'from-emerald-600 via-emerald-500 to-teal-400'
  if (grade === 'B+' || grade === 'B')
    return 'from-orange-500 via-amber-500 to-orange-300'
  return 'from-rose-600 via-rose-500 to-rose-400'
}

function gradeIconWrap(grade: GradeBand): string {
  if (grade === 'A+') return 'bg-amber-100 text-amber-800 ring-amber-200/70'
  if (grade === 'A' || grade === 'A-')
    return 'bg-emerald-100 text-emerald-800 ring-emerald-200/70'
  if (grade === 'B+' || grade === 'B')
    return 'bg-orange-100 text-orange-900 ring-orange-200/70'
  return 'bg-rose-100 text-rose-900 ring-rose-200/70'
}

function gradeLetterClass(grade: GradeBand): string {
  if (grade === 'A+') return 'text-amber-900'
  if (grade === 'A' || grade === 'A-') return 'text-emerald-900'
  if (grade === 'B+' || grade === 'B') return 'text-orange-950'
  return 'text-rose-900'
}

function gradeSubtitleClass(grade: GradeBand): string {
  if (grade === 'A+') return 'text-amber-900/90'
  if (grade === 'A' || grade === 'A-') return 'text-emerald-900/90'
  if (grade === 'B+' || grade === 'B') return 'text-orange-900/90'
  return 'text-rose-900/90'
}

function gradeLetterBadge(grade: GradeBand): string {
  if (grade === 'A+') return 'from-amber-100 to-amber-50 ring-amber-300/60'
  if (grade === 'A' || grade === 'A-')
    return 'from-emerald-100 to-emerald-50 ring-emerald-300/60'
  if (grade === 'B+' || grade === 'B')
    return 'from-orange-100 to-orange-50 ring-orange-300/60'
  return 'from-rose-100 to-rose-50 ring-rose-300/60'
}

export function TopBar({
  village,
  district,
  state,
  financialYear,
  lastSynced,
  households,
  population,
  grade,
  compositeScore,
}: TopBarProps) {
  const synced = new Date(lastSynced).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <header className="w-full shrink-0 border-b border-slate-200 bg-white shadow-sm">
      <div className="px-4 py-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="order-2 min-w-0 flex-1 sm:order-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Village Report Card · FY {financialYear}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0c2340] md:text-3xl">
              {village}
            </h1>
            <p className="mt-0.5 text-sm text-slate-600">
              {district}, {state}
            </p>
            <p className="mt-2 text-xs text-slate-500">Last synced: {synced}</p>
          </div>
          <div className="order-1 flex w-full shrink-0 flex-col items-end gap-3 self-end sm:order-2 sm:w-auto sm:flex-row sm:items-start sm:gap-3 md:gap-4">
            <div className="max-w-[min(100%,18rem)] text-right sm:max-w-xs lg:max-w-sm">
              <p className="text-[10px] font-bold uppercase leading-tight tracking-wide text-[#0c2340] md:text-[11px]">
                GOVERNMENT OF MEGHALAYA
              </p>
              <p className="mt-1.5 text-xs font-semibold leading-snug text-slate-700 md:text-sm">
                Sub-Divisional Officer (SDO) of Patharkhmah
              </p>
              <p className="mt-0.5 text-xs leading-snug text-slate-600">
                Civil Sub-Division
              </p>
              <p className="mt-0.5 text-xs leading-snug text-slate-600">
                Ri Bhoi district of Meghalaya
              </p>
            </div>
            <img
              src="/Emblem_of_Meghalaya.svg"
              alt="Emblem of Meghalaya"
              className="h-16 w-16 shrink-0 object-contain md:h-[5.25rem] md:w-[5.25rem]"
              width={84}
              height={84}
              decoding="async"
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {/* Households */}
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-teal-50/90 via-white to-white shadow-[0_4px_20px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70 transition hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(15,23,42,0.1)]">
            <div className="h-1.5 bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-400" />
            <div className="flex min-h-[132px] flex-col px-5 pb-5 pt-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-800 shadow-sm ring-1 ring-teal-200/70">
                  <IconHouse className="h-6 w-6" />
                </div>
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Households
              </p>
              <p className="mt-2 text-[2rem] font-bold tabular-nums leading-none tracking-tight text-[#0c2340] md:text-[2.125rem]">
                {households.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Population */}
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-cyan-50/90 via-white to-white shadow-[0_4px_20px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70 transition hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(15,23,42,0.1)]">
            <div className="h-1.5 bg-gradient-to-r from-cyan-600 via-sky-500 to-teal-400" />
            <div className="flex min-h-[132px] flex-col px-5 pb-5 pt-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 shadow-sm ring-1 ring-cyan-200/60">
                <IconUsers className="h-6 w-6" />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Population
              </p>
              <p className="mt-2 text-[2rem] font-bold tabular-nums leading-none tracking-tight text-[#0c2340] md:text-[2.125rem]">
                {population.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Current grade */}
          <div
            className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br shadow-[0_4px_20px_rgba(15,23,42,0.06)] ring-1 transition hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(15,23,42,0.1)] ${gradeStatCardClass(grade)}`}
          >
            <div
              className={`h-1.5 bg-gradient-to-r ${gradeAccentBar(grade)}`}
            />
            <div className="flex min-h-[132px] flex-col px-5 pb-5 pt-4">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-sm ring-1 ${gradeIconWrap(grade)}`}
              >
                <IconAward className="h-6 w-6" />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Current grade
              </p>
              <div className="mt-3 flex flex-wrap items-end gap-3">
                <div
                  className={`flex h-[3.25rem] min-w-[3.25rem] items-center justify-center rounded-2xl bg-gradient-to-br px-3 shadow-inner ring-1 ${gradeLetterBadge(grade)}`}
                >
                  <span
                    className={`text-3xl font-bold tabular-nums leading-none ${gradeLetterClass(grade)}`}
                  >
                    {grade}
                  </span>
                </div>
                <p
                  className={`min-w-0 flex-1 pb-0.5 text-sm font-semibold leading-snug ${gradeSubtitleClass(grade)}`}
                >
                  {gradeLabel(grade)}
                </p>
              </div>
            </div>
          </div>

          {/* Composite score */}
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-100/90 via-white to-white shadow-[0_4px_20px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70 transition hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(15,23,42,0.1)]">
            <div className="h-1.5 bg-gradient-to-r from-[#1e3a5f] to-[#0c2340]" />
            <div className="flex min-h-[132px] flex-col px-5 pb-5 pt-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200/90 text-[#0c2340] shadow-sm ring-1 ring-slate-300/70">
                <IconChart className="h-6 w-6" />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Composite score
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-[2rem] font-bold tabular-nums leading-none text-[#0c2340] md:text-[2.125rem]">
                  {compositeScore}
                </span>
                <span className="text-lg font-semibold text-slate-400 md:text-xl">
                  /100
                </span>
              </div>
              <div className="mt-3">
                <div className="h-2 overflow-hidden rounded-full bg-slate-200/90 ring-1 ring-slate-200/80">
                  <div
                    className="h-full rounded-full bg-[#1e3a5f] transition-[width] duration-500"
                    style={{
                      width: `${Math.min(100, Math.max(0, compositeScore))}%`,
                    }}
                  />
                </div>
                <p className="mt-2.5 text-[11px] font-medium leading-snug text-slate-600">
                  Schemes + community vitality (weighted)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
