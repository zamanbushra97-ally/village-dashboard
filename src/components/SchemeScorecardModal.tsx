import { useEffect, useId } from 'react'
import type { Scheme, StatusLight } from '../types'
import {
  statusLightEmoji,
  statusLightFromScore,
  statusLightLabel,
} from '../lib/statusLight'

interface SchemeScorecardModalProps {
  scheme: Scheme | null
  onClose: () => void
}

function IconClose() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  )
}

function IconExternalLink() {
  return (
    <svg
      className="h-4 w-4 shrink-0 opacity-70"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  )
}

function SchemeHexIcon({ onDark }: { onDark?: boolean }) {
  return (
    <div
      className={
        onDark
          ? 'flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20'
          : 'flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#1e3a5f] text-white shadow-inner'
      }
      aria-hidden
    >
      <svg viewBox="0 0 48 48" className="h-8 w-8" fill="currentColor">
        <path d="M24 4l18 10v20L24 44 6 34V14L24 4z" opacity="0.15" />
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          d="M24 4l18 10v20L24 44 6 34V14L24 4z"
        />
        <path
          d="M22 16h4v4h-4v8h4v4h-8V16h4zm2 0v-2a2 2 0 114 0v2"
          fill="currentColor"
        />
      </svg>
    </div>
  )
}

function statusHeaderPill(light: StatusLight): string {
  switch (light) {
    case 'green':
      return 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-50'
    case 'yellow':
      return 'border border-amber-400/35 bg-amber-500/15 text-amber-50'
    case 'red':
      return 'border border-rose-400/35 bg-rose-500/15 text-rose-50'
    default:
      return 'border border-white/20 bg-white/10 text-white'
  }
}

export function SchemeScorecardModal({
  scheme,
  onClose,
}: SchemeScorecardModalProps) {
  const titleId = useId()
  const open = scheme !== null

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!scheme) return null

  const totalMax = scheme.reportParameters.reduce((a, r) => a + r.maxScore, 0)
  const light = statusLightFromScore(scheme.score)

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-slate-950/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[min(100dvh,920px)] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-slate-200/90 bg-white shadow-2xl ring-1 ring-black/5 sm:my-4 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative shrink-0 bg-gradient-to-br from-[#0a1f33] via-[#0c2340] to-[#1a4a6e] px-5 pb-6 pt-5 text-white sm:px-7 sm:pb-7">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            aria-label="Close scorecard"
          >
            <IconClose />
          </button>

          <div className="flex items-start gap-4 pr-10 sm:gap-5 sm:pr-12">
            <SchemeHexIcon onDark />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-100/80">
                Scheme scorecard
              </p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <h2
                  id={titleId}
                  className="text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  {scheme.shortName}
                </h2>
                <span
                  className="inline-flex items-baseline gap-1 rounded-lg bg-white/10 px-2.5 py-0.5 tabular-nums text-xl font-bold text-white ring-1 ring-white/15 sm:text-2xl"
                  aria-label={`Score ${scheme.score} out of 100`}
                >
                  {scheme.score}
                  <span className="text-base font-semibold text-white/70">
                    /100
                  </span>
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/90">
                {scheme.name}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusHeaderPill(light)}`}
                >
                  <span aria-hidden>{statusLightEmoji(light)}</span>
                  {statusLightLabel(light)}
                </span>
                <span className="text-xs text-sky-200/75">
                  Village Report Card parameters
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="overflow-x-auto px-3 pb-2 pt-4 sm:px-6">
            <table className="w-full min-w-[min(100%,640px)] border-collapse text-left text-sm">
              <thead>
                <tr className="sticky top-0 z-10 border-b border-slate-200 bg-white shadow-[0_1px_0_0_rgba(15,23,42,0.06)]">
                  <th className="w-[24%] px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Dimension
                  </th>
                  <th className="px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    What it measures
                  </th>
                  <th className="w-[min(200px,28%)] px-3 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Score / max
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scheme.reportParameters.map((row, i) => {
                  const pct =
                    row.maxScore > 0 ? (row.score / row.maxScore) * 100 : 0
                  const zebra = i % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'
                  return (
                    <tr
                      key={row.id}
                      className={`${zebra} transition-colors hover:bg-sky-50/80`}
                    >
                      <td className="align-top px-0 py-3 pl-1">
                        <div className="border-l-[3px] border-[#1e3a5f] pl-3">
                          <span className="font-semibold leading-snug text-[#0c2340]">
                            {row.dimension}
                          </span>
                        </div>
                      </td>
                      <td className="align-top px-3 py-3 text-slate-600">
                        <span className="leading-relaxed">{row.whatItMeasures}</span>
                      </td>
                      <td className="align-top px-3 py-3">
                        <div className="flex flex-col items-end gap-2">
                          <div className="h-2 w-full max-w-[11rem] overflow-hidden rounded-full bg-slate-200/90">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#1e3a5f] to-[#2563a8]"
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold tabular-nums text-[#0c2340]">
                            <span className="text-[#1e3a5f]">{row.score}</span>
                            <span className="text-slate-400">/</span>
                            {row.maxScore}
                          </span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#0c2340]/15 bg-gradient-to-r from-slate-100 to-slate-50">
                  <td
                    colSpan={2}
                    className="px-4 py-4 text-sm font-bold uppercase tracking-wide text-[#0c2340]"
                  >
                    Total
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span className="text-2xl font-bold tabular-nums text-[#0c2340]">
                      {scheme.score}
                    </span>
                    <span className="text-base font-semibold text-slate-500">
                      {' '}
                      / {totalMax}
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Data sources */}
          <div className="border-t border-slate-200 bg-slate-50/90 px-5 py-5 sm:px-7">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
              Data sources &amp; MIS links
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-1">
              {scheme.dataSources.map((ds) => (
                <li key={ds.url}>
                  <a
                    href={ds.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-sm font-medium text-[#0c2340] shadow-sm transition hover:border-[#1e3a5f]/35 hover:bg-sky-50/50 hover:shadow-md"
                  >
                    <span className="min-w-0 leading-snug group-hover:text-[#1e3a5f]">
                      {ds.label}
                    </span>
                    <IconExternalLink />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
