import type { Scheme, Sector } from '../types'
import { getSectorTheme } from '../lib/sectorThemes'
import { sectorScore } from '../lib/scoring'
import { SchemeGridCards } from './SchemeGridCards'

interface SectorSchemeSectionProps {
  sector: Sector
  onSelectScheme: (scheme: Scheme) => void
}

export function SectorSchemeSection({
  sector,
  onSelectScheme,
}: SectorSchemeSectionProps) {
  const secScore = sectorScore(sector.schemes.map((s) => s.score))
  const theme = getSectorTheme(sector.id)

  return (
    <section
      id={`sector-${sector.id}`}
      className={`scroll-mt-4 rounded-xl border shadow-sm ${theme.panel}`}
    >
      <header
        className={`flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-5 ${theme.headerBorder}`}
      >
        <div>
          <h2 className="text-lg font-semibold text-[#0c2340]">{sector.name}</h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">
            {sector.description}
          </p>
        </div>
        <div
          className={`rounded-lg border px-4 py-2 text-right ${theme.sectorScoreBox}`}
        >
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Sector score
          </p>
          <p className="text-2xl font-bold tabular-nums text-[#0c2340]">
            {secScore}
            <span className="text-base font-medium text-slate-500">/100</span>
          </p>
        </div>
      </header>
      <SchemeGridCards
        schemes={sector.schemes}
        theme={theme}
        onSelectScheme={onSelectScheme}
      />
    </section>
  )
}
