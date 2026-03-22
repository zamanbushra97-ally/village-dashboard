import type { GrievanceFeedItem } from '../types'

interface GrievanceTickerProps {
  items: GrievanceFeedItem[]
}

export function GrievanceTicker({ items }: GrievanceTickerProps) {
  const rows = items

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-[#0c2340] text-white shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <h2 className="text-sm font-semibold tracking-tight">
          Grievance monitor
        </h2>
        <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/90">
          MGNREGA · PDS
        </span>
      </div>
      <div className="relative h-[200px] overflow-hidden">
        <div className="animate-ticker absolute inset-x-0 top-0 flex flex-col">
          {[...rows, ...rows].map((g, idx) => (
            <div
              key={`${g.id}-${idx}`}
              className="flex items-start gap-3 border-b border-white/10 px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-white/15 px-2 py-0.5 text-[11px] font-semibold">
                    {g.scheme}
                  </span>
                  <span className="text-[11px] text-white/70">
                    {new Date(g.lastUpdated).toLocaleString('en-IN', {
                      dateStyle: 'short',
                      timeStyle: 'short',
                    })}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium">
                  Open{' '}
                  <span className="tabular-nums text-amber-200">{g.open}</span>
                  {' · '}
                  Resolved{' '}
                  <span className="tabular-nums text-emerald-200">
                    {g.resolved}
                  </span>
                </p>
                {g.highlight && (
                  <p className="mt-1 text-xs text-white/80">{g.highlight}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
