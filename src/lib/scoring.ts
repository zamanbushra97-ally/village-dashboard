import type { GradeBand } from '../types'

/** Grade from percentage (0–100) per specification */
export function gradeFromPercent(pct: number): GradeBand {
  if (pct >= 90) return 'A+'
  if (pct >= 80) return 'A'
  if (pct >= 70) return 'A-'
  if (pct >= 60) return 'B+'
  if (pct >= 50) return 'B'
  if (pct >= 40) return 'C'
  return 'D'
}

export function gradeLabel(grade: GradeBand): string {
  const map: Record<GradeBand, string> = {
    'A+': 'Exceptional',
    A: 'Excellent',
    'A-': 'Very Good',
    'B+': 'Good',
    B: 'Average',
    C: 'Needs Improvement',
    D: 'Critical — Urgent Intervention',
  }
  return map[grade]
}

/** Sector score: mean of scheme scores */
export function sectorScore(schemeScores: number[]): number {
  if (schemeScores.length === 0) return 0
  return (
    Math.round(
      (schemeScores.reduce((a, b) => a + b, 0) / schemeScores.length) * 10,
    ) / 10
  )
}

/**
 * Composite: blend scheme performance (0–100) with vitality (0–40 scaled to 0–100).
 * Weights: 72% schemes + 28% vitality (emphasizes delivery KPIs while keeping community lens).
 */
export function overallComposite(
  averageSchemeScore: number,
  vitalityOutOf40: number,
): number {
  const vitalityPct = (vitalityOutOf40 / 40) * 100
  const raw = averageSchemeScore * 0.72 + vitalityPct * 0.28
  return Math.round(raw * 10) / 10
}

export function averageSchemeScore(allSchemeScores: number[]): number {
  if (allSchemeScores.length === 0) return 0
  return (
    Math.round(
      (allSchemeScores.reduce((a, b) => a + b, 0) / allSchemeScores.length) *
        10,
    ) / 10
  )
}
