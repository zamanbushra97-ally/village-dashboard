import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Scheme, Sector } from '../types'
import { statusLightFromScore } from '../lib/statusLight'

interface SchemesScoresOverviewProps {
  sectors: Sector[]
  onSelectScheme?: (scheme: Scheme) => void
}

function barFill(score: number): string {
  const light = statusLightFromScore(score)
  if (light === 'green') return '#059669'
  if (light === 'yellow') return '#d97706'
  return '#e11d48'
}

type ChartRow = {
  id: string
  shortName: string
  score: number
  sectorName: string
  scheme: Scheme
}

function buildRows(sectors: Sector[]): ChartRow[] {
  return sectors.flatMap((sector) =>
    sector.schemes.map((scheme) => ({
      id: scheme.id,
      shortName: scheme.shortName,
      score: scheme.score,
      sectorName: sector.name,
      scheme,
    })),
  )
}

function computeInsights(rows: ChartRow[]) {
  if (rows.length === 0) {
    return {
      maxScore: 0,
      minScore: 0,
      leaders: [] as ChartRow[],
      laggards: [] as ChartRow[],
      allEqual: true,
    }
  }
  const scores = rows.map((r) => r.score)
  const maxScore = Math.max(...scores)
  const minScore = Math.min(...scores)
  const leaders = rows.filter((r) => r.score === maxScore)
  const laggards = rows.filter((r) => r.score === minScore)
  const allEqual = maxScore === minScore
  return { maxScore, minScore, leaders, laggards, allEqual }
}

export function SchemesScoresOverview({
  sectors,
  onSelectScheme,
}: SchemesScoresOverviewProps) {
  const rows = useMemo(() => buildRows(sectors), [sectors])
  const { maxScore, minScore, leaders, laggards, allEqual } = useMemo(
    () => computeInsights(rows),
    [rows],
  )

  const chartData = useMemo(
    () => rows.map((r) => ({ ...r })),
    [rows],
  )

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(260px,20rem)] lg:items-stretch xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70 sm:p-5">
        <h3 className="text-sm font-semibold text-[#0c2340]">
          All schemes — score out of 100
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Each bar is a scheme (order follows sectors below). Colours match status
          lights: green (on track), yellow (needs attention), red (critical).
        </p>
        <div className="mt-4 h-[min(420px,55vh)] w-full min-w-0 sm:h-[380px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 28, right: 8, left: 4, bottom: 4 }}
              barCategoryGap="18%"
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
                vertical={false}
              />
              <XAxis
                dataKey="shortName"
                tick={{ fontSize: 11, fill: '#475569' }}
                tickLine={{ stroke: '#94a3b8' }}
                axisLine={{ stroke: '#64748b' }}
                angle={-38}
                textAnchor="end"
                height={72}
                interval={0}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                tick={{ fontSize: 11, fill: '#334155' }}
                tickLine={{ stroke: '#64748b' }}
                axisLine={{ stroke: '#0f172a', strokeWidth: 1 }}
                label={{
                  value: 'Score',
                  angle: -90,
                  position: 'insideLeft',
                  offset: 8,
                  style: { fill: '#0f172a', fontSize: 11, fontWeight: 600 },
                }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(12, 35, 64, 0.06)' }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null
                  const d = payload[0].payload as ChartRow
                  return (
                    <div className="max-w-xs rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-lg">
                      <p className="font-semibold text-[#0c2340]">
                        {d.shortName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{d.sectorName}</p>
                      <p className="mt-2 font-mono text-base font-bold tabular-nums text-[#0c2340]">
                        {d.score}
                        <span className="text-slate-500">/100</span>
                      </p>
                      {onSelectScheme && (
                        <p className="mt-2 border-t border-slate-100 pt-2 text-[10px] text-slate-500">
                          Click the bar to open the full scorecard
                        </p>
                      )}
                    </div>
                  )
                }}
              />
              <Bar
                dataKey="score"
                radius={[5, 5, 0, 0]}
                maxBarSize={52}
                onClick={(rect) => {
                  const row = rect?.payload as ChartRow | undefined
                  if (row?.scheme && onSelectScheme) onSelectScheme(row.scheme)
                }}
                className={onSelectScheme ? 'cursor-pointer' : undefined}
              >
                <LabelList
                  dataKey="score"
                  position="top"
                  offset={6}
                  fill="#0f172a"
                  fontSize={12}
                  fontWeight={700}
                />
                {chartData.map((entry) => (
                  <Cell key={entry.id} fill={barFill(entry.score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {onSelectScheme && (
          <p className="mt-2 text-center text-[11px] text-slate-500">
            Tip: click a bar to open that scheme&apos;s Village Report Card.
          </p>
        )}
      </div>

      <aside className="flex min-w-0 flex-col rounded-xl border border-slate-200/90 bg-gradient-to-b from-slate-50 to-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/70">
        <h3 className="text-sm font-semibold text-[#0c2340]">At a glance</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          Best and lowest performers by total scheme score (ties listed together).
        </p>

        {rows.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No scheme data.</p>
        ) : allEqual ? (
          <div className="mt-5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
            All {rows.length} schemes share the same score ({maxScore}/100), so
            there is no separate leader or laggard in this snapshot.
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-800">
                Leading
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-700">
                {maxScore}
                <span className="text-base font-semibold text-emerald-600/80">
                  /100
                </span>
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                {leaders.map((r) => (
                  <li
                    key={r.id}
                    className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="min-w-0 font-medium leading-snug">
                      {r.shortName}
                    </span>
                    <span className="shrink-0 text-xs text-slate-500">
                      {r.sectorName}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-rose-800">
                Lowest
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-rose-700">
                {minScore}
                <span className="text-base font-semibold text-rose-600/80">
                  /100
                </span>
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                {laggards.map((r) => (
                  <li
                    key={r.id}
                    className="flex items-baseline justify-between gap-2 border-b border-slate-100 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="min-w-0 font-medium leading-snug">
                      {r.shortName}
                    </span>
                    <span className="shrink-0 text-xs text-slate-500">
                      {r.sectorName}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
