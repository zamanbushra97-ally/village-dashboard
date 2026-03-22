import type { Scheme } from '../types'
import type { SectorTheme } from '../lib/sectorThemes'
import { getSectorTheme } from '../lib/sectorThemes'
import {
  statusLightFromScore,
  statusLightLabel,
  statusSolidButtonClasses,
} from '../lib/statusLight'

interface SchemeGridCardsProps {
  schemes: Scheme[]
  onSelectScheme: (scheme: Scheme) => void
  theme?: SectorTheme
}

function gridClass(count: number): string {
  if (count <= 1) {
    return 'grid-cols-1 max-w-lg mx-auto w-full'
  }
  if (count === 2) {
    return 'grid-cols-1 sm:grid-cols-2'
  }
  return 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
}

export function SchemeGridCards({
  schemes,
  onSelectScheme,
  theme: themeProp,
}: SchemeGridCardsProps) {
  const n = schemes.length
  const theme = themeProp ?? getSectorTheme('employment')

  return (
    <div className={`grid gap-4 p-4 md:p-5 ${gridClass(n)}`}>
      {schemes.map((scheme) => {
        const light = statusLightFromScore(scheme.score)

        return (
          <button
            key={scheme.id}
            type="button"
            onClick={() => onSelectScheme(scheme)}
            className={`flex flex-col rounded-xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a5f] focus-visible:ring-offset-2 ${theme.schemeCard} ${theme.schemeCardHover}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-[#0c2340]">
                  {scheme.shortName}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-600">
                  {scheme.name}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-bold tabular-nums tracking-tight text-[#0c2340]">
                {scheme.score}
              </span>
              <span className="text-lg font-medium text-slate-400">/100</span>
            </div>
            <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">
              Scheme score
            </p>

            <div className="mt-4">
              <span
                className={`inline-flex w-full items-center justify-center rounded-lg px-3 py-2.5 text-center text-xs font-semibold leading-tight transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${statusSolidButtonClasses(light)}`}
                aria-label={`Status: ${statusLightLabel(light)}`}
              >
                {statusLightLabel(light)}
              </span>
            </div>

            <p className="mt-3 text-center text-[11px] font-medium text-[#1e3a5f]">
              Open full scorecard
            </p>
          </button>
        )
      })}
    </div>
  )
}
