import { Fragment, type CSSProperties } from 'react'
import type { Vitality } from '../types'

interface VitalityRadarProps {
  vitality: Vitality
}

const BAR_ORDER = ['inclusion', 'env', 'edu'] as const

const BAR_FILLS = ['#0d9488', '#0891b2', '#4f46e5'] as const

const AXIS_TICKS = [0, 25, 50, 75, 100] as const

function tickStyle(t: number): CSSProperties {
  if (t === 0) return { left: '0%', transform: 'translateX(0)' }
  if (t === 100) return { left: '100%', transform: 'translateX(-100%)' }
  return { left: `${t}%`, transform: 'translateX(-50%)' }
}

export function VitalityRadar({ vitality }: VitalityRadarProps) {
  const barData = BAR_ORDER.flatMap((id, i) => {
    const r = vitality.radar.find((x) => x.id === id)
    if (!r) return []
    return [
      {
        name: r.label,
        score: r.score,
        fill: BAR_FILLS[i % BAR_FILLS.length]!,
      },
    ]
  })

  const dims = [
    { key: 'social' as const, label: 'Social' },
    { key: 'cultural' as const, label: 'Cultural' },
    { key: 'environmental' as const, label: 'Environmental' },
    { key: 'innovation' as const, label: 'Innovation' },
  ]

  return (
    <section className="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-300/55 bg-gradient-to-br from-slate-100/95 to-slate-200/80 p-3 shadow-[0_2px_14px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/60 sm:p-4">
      <div className="min-w-0 max-w-full border-b border-slate-200/70 pb-3">
        <h2 className="break-words text-base font-semibold leading-snug text-[#0c2340] sm:text-lg">
          Community vitality
        </h2>
        <p className="mt-1.5 max-w-full break-words text-xs leading-relaxed text-slate-600">
          Co-curricular &amp; vitality score:{' '}
          <span className="font-semibold tabular-nums text-[#0c2340]">
            {vitality.totalOutOf40}/40
          </span>{' '}
          — Social, cultural, environmental, and innovation dimensions (max 10
          each).
        </p>
      </div>

      <div className="mt-3 min-w-0 max-w-full overflow-hidden">
        <p className="mb-4 max-w-full break-words text-[11px] font-medium leading-snug text-slate-600">
          Vitality indicators — horizontal bar chart on a 0–100 score axis (tick
          marks and labels in black).
        </p>

        {/* Chart grid: label column | plot | score */}
        <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)_minmax(3.25rem,auto)] sm:items-center">
          {barData.map((row) => (
            <Fragment key={row.name}>
              <p className="min-w-0 text-sm font-medium leading-snug text-slate-800">
                {row.name}
              </p>
              <div className="relative h-9 min-w-0 overflow-hidden rounded-r-md border-l-[3px] border-black bg-white/75">
                <div className="pointer-events-none absolute inset-y-0 left-1/4 z-[1] border-l border-slate-300" />
                <div className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] border-l border-slate-300" />
                <div className="pointer-events-none absolute inset-y-0 left-3/4 z-[1] border-l border-slate-300" />
                <div
                  className="absolute left-0 top-0 z-[2] h-full rounded-r-md shadow-sm"
                  style={{
                    width: `${row.score}%`,
                    backgroundColor: row.fill,
                  }}
                  role="presentation"
                />
              </div>
              <span className="text-right text-sm font-semibold tabular-nums text-black sm:pl-1">
                {row.score}/100
              </span>
            </Fragment>
          ))}

          {/* Value axis aligned under plot column */}
          <div className="col-span-1 min-w-0 pt-1 sm:col-span-1 sm:col-start-2">
            <div className="relative min-h-[2.75rem]">
              <div className="absolute left-0 right-0 top-0 border-t-[2px] border-black" />
              {AXIS_TICKS.map((t) => (
                <div
                  key={t}
                  className="absolute top-0 flex flex-col items-center"
                  style={tickStyle(t)}
                >
                  <div className="h-2 w-[2px] bg-black" aria-hidden />
                  <span className="mt-0.5 text-[11px] font-semibold tabular-nums text-black">
                    {t}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-1 text-center text-[11px] font-semibold text-black">
              Score
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-full break-words text-[11px] leading-relaxed text-slate-600">
          The three bars above track{' '}
          <span className="font-medium text-slate-700">
            social inclusion (arts &amp; sports participation)
          </span>
          ,{' '}
          <span className="font-medium text-slate-700">
            environmental sustainability (e.g. jhum cessation)
          </span>
          , and{' '}
          <span className="font-medium text-slate-700">
            education (school attendance)
          </span>
          , each on a 0–100 scale.
        </p>

        <div className="mt-6 min-w-0 max-w-full border-t border-slate-200/70 pt-4">
          <h3 className="text-sm font-semibold text-[#0c2340]">
            Dimensional breakdown (/10)
          </h3>
          <p className="mt-1.5 max-w-full break-words text-[11px] leading-relaxed text-slate-600">
            Four co-curricular dimensions (max 10 each) that sum to the composite{' '}
            <span className="font-semibold tabular-nums text-[#0c2340]">
              {vitality.totalOutOf40}/40
            </span>{' '}
            score in the header — separate from the three 0–100 indicator bars.
          </p>
          <ul
            className="mt-3 grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2"
            role="list"
          >
            {dims.map((d) => (
              <li
                key={d.key}
                className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-slate-200/90 bg-white/55 px-3 py-2.5 sm:min-h-[3rem]"
              >
                <span className="min-w-0 shrink text-sm font-medium text-slate-800">
                  {d.label}
                </span>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-black">
                  {vitality[d.key]}
                  <span className="font-medium text-slate-600">/10</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
