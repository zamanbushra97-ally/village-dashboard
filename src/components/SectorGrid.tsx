import type { Sector } from '../types'
import { sectorScore } from '../lib/scoring'

interface SectorGridProps {
  sectors: Sector[]
}

function scrollToSector(id: string) {
  document.getElementById(`sector-${id}`)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

export function SectorGrid({ sectors }: SectorGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {sectors.map((sector) => {
        const scores = sector.schemes.map((s) => s.score)
        const secScore = sectorScore(scores)

        return (
          <button
            key={sector.id}
            type="button"
            onClick={() => scrollToSector(sector.id)}
            className="group flex flex-col rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition hover:border-slate-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a5f] focus-visible:ring-offset-2"
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Go to sector
            </span>
            <span className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-[#0c2340]">
              {sector.name}
            </span>
            <span className="mt-2 text-xs text-slate-600">
              {sector.schemes.length} scheme
              {sector.schemes.length !== 1 ? 's' : ''}
            </span>
            <span className="mt-3 inline-flex items-baseline gap-1 text-2xl font-bold tabular-nums text-[#0c2340]">
              {secScore}
              <span className="text-sm font-medium text-slate-500">/100</span>
            </span>
            <span className="mt-0.5 text-[11px] text-slate-500">
              Sector score (mean of schemes)
            </span>
          </button>
        )
      })}
    </div>
  )
}
