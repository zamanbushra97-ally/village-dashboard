/**
 * Light-theme colours: sector panel (tinted) vs scheme cards (white, contrasting border).
 */
export interface SectorTheme {
  /** Outer section: tinted background */
  panel: string
  /** Header bottom border */
  headerBorder: string
  /** “Sector score” pill */
  sectorScoreBox: string
  /** Individual scheme card base */
  schemeCard: string
  schemeCardHover: string
}

const fallback: SectorTheme = {
  panel: 'border-slate-200 bg-gradient-to-br from-slate-50/90 to-white',
  headerBorder: 'border-slate-200/80',
  sectorScoreBox: 'border-slate-200 bg-white/95',
  schemeCard:
    'border-slate-200 bg-white shadow-sm ring-1 ring-slate-200/40',
  schemeCardHover:
    'hover:border-slate-300 hover:shadow-md hover:ring-slate-300/50',
}

const themes: Record<string, SectorTheme> = {
  employment: {
    panel:
      'border-amber-200/90 bg-gradient-to-br from-amber-50/95 via-orange-50/50 to-amber-50/60',
    headerBorder: 'border-amber-200/70',
    sectorScoreBox: 'border-amber-200/90 bg-white/95 shadow-sm',
    schemeCard:
      'border-amber-200/80 bg-white shadow-sm ring-1 ring-amber-200/35',
    schemeCardHover:
      'hover:border-amber-300/90 hover:shadow-md hover:ring-amber-300/45',
  },
  infrastructure: {
    panel:
      'border-sky-200/90 bg-gradient-to-br from-sky-50/95 via-blue-50/45 to-sky-50/55',
    headerBorder: 'border-sky-200/70',
    sectorScoreBox: 'border-sky-200/90 bg-white/95 shadow-sm',
    schemeCard:
      'border-sky-200/80 bg-white shadow-sm ring-1 ring-sky-200/35',
    schemeCardHover:
      'hover:border-sky-300/90 hover:shadow-md hover:ring-sky-300/45',
  },
  health: {
    panel:
      'border-violet-200/90 bg-gradient-to-br from-violet-50/90 via-indigo-50/40 to-violet-50/55',
    headerBorder: 'border-violet-200/70',
    sectorScoreBox: 'border-violet-200/90 bg-white/95 shadow-sm',
    schemeCard:
      'border-violet-200/80 bg-white shadow-sm ring-1 ring-violet-200/35',
    schemeCardHover:
      'hover:border-violet-300/90 hover:shadow-md hover:ring-violet-300/45',
  },
  sanitation: {
    panel:
      'border-emerald-200/90 bg-gradient-to-br from-emerald-50/95 via-teal-50/40 to-emerald-50/55',
    headerBorder: 'border-emerald-200/70',
    sectorScoreBox: 'border-emerald-200/90 bg-white/95 shadow-sm',
    schemeCard:
      'border-emerald-200/80 bg-white shadow-sm ring-1 ring-emerald-200/35',
    schemeCardHover:
      'hover:border-emerald-300/90 hover:shadow-md hover:ring-emerald-300/45',
  },
}

export function getSectorTheme(sectorId: string): SectorTheme {
  return themes[sectorId] ?? fallback
}
