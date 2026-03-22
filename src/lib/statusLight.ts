import type { StatusLight } from '../types'

/** Traffic light from scheme score: green >90, yellow 60–89, red <60 */
export function statusLightFromScore(score: number): StatusLight {
  if (score > 90) return 'green'
  if (score >= 60) return 'yellow'
  return 'red'
}

export function statusLightEmoji(light: StatusLight): string {
  switch (light) {
    case 'green':
      return '🟢'
    case 'yellow':
      return '🟡'
    case 'red':
      return '🔴'
    default:
      return '⚪'
  }
}

export function statusLightClasses(light: StatusLight): string {
  switch (light) {
    case 'green':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200'
    case 'yellow':
      return 'bg-amber-50 text-amber-900 border-amber-200'
    case 'red':
      return 'bg-rose-50 text-rose-900 border-rose-200'
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200'
  }
}

/** Short label for traffic-light status */
export function statusLightLabel(light: StatusLight): string {
  switch (light) {
    case 'green':
      return 'On track'
    case 'yellow':
      return 'Needs attention'
    case 'red':
      return 'Critical intervention required'
    default:
      return 'Unknown'
  }
}

/**
 * Solid “near real-time” status control — green &gt;90, yellow 60–89, red &lt;60
 */
export function statusSolidButtonClasses(light: StatusLight): string {
  switch (light) {
    case 'green':
      return 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 focus-visible:ring-emerald-500'
    case 'yellow':
      return 'bg-amber-500 text-white shadow-sm hover:bg-amber-600 focus-visible:ring-amber-400'
    case 'red':
      return 'bg-rose-600 text-white shadow-sm hover:bg-rose-700 focus-visible:ring-rose-500'
    default:
      return 'bg-slate-500 text-white shadow-sm hover:bg-slate-600 focus-visible:ring-slate-400'
  }
}
