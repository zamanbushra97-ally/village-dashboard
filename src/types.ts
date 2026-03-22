export type StatusLight = 'green' | 'yellow' | 'red'

export type GradeBand =
  | 'A+'
  | 'A'
  | 'A-'
  | 'B+'
  | 'B'
  | 'C'
  | 'D'

export interface DataSourceLink {
  label: string
  url: string
}

/** Row from the Village Report Card (DIMENSION / WHAT IT MEASURES / score vs max) */
export interface ReportParameter {
  id: string
  dimension: string
  whatItMeasures: string
  score: number
  maxScore: number
}

export interface Scheme {
  id: string
  name: string
  shortName: string
  /** Total points earned (out of 100 when max points sum to 100) */
  score: number
  reportParameters: ReportParameter[]
  dataSources: DataSourceLink[]
}

export interface Sector {
  id: string
  name: string
  description: string
  schemes: Scheme[]
}

export interface VitalityRadarAxis {
  id: string
  label: string
  shortLabel: string
  score: number
  maxScore: number
}

export interface Vitality {
  social: number
  cultural: number
  environmental: number
  innovation: number
  radar: VitalityRadarAxis[]
  totalOutOf40: number
}

/** Pill colour theme for Recognition Wall category badges */
export type LeaderBadgeTone = 'purple' | 'teal' | 'blue' | 'rose' | 'amber'

export interface LeaderEntry {
  id: string
  name: string
  /** Short label on the badge, e.g. BEST PMAY-G HOUSE */
  category: string
  detail: string
  badgeTone: LeaderBadgeTone
  updatedAt?: string
}

export interface GrievanceFeedItem {
  id: string
  scheme: string
  open: number
  resolved: number
  lastUpdated: string
  highlight?: string
}

export interface VillageDashboardData {
  meta: {
    village: string
    district: string
    state: string
    financialYear: string
    lastSynced: string
    households: number
    population: number
  }
  sectors: Sector[]
  vitality: Vitality
  leaderboard: LeaderEntry[]
  grievances: GrievanceFeedItem[]
}
