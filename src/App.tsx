import { useMemo, useState } from 'react'
import rawData from './data/villageData.json'
import type { Scheme, VillageDashboardData } from './types'
import {
  averageSchemeScore,
  gradeFromPercent,
  overallComposite,
} from './lib/scoring'
import { TopBar } from './components/TopBar'
import { SectorGrid } from './components/SectorGrid'
import { SectorSchemeSection } from './components/SectorSchemeSection'
import { SchemeScorecardModal } from './components/SchemeScorecardModal'
import { SchemesScoresOverview } from './components/SchemesScoresOverview'
import { VitalityRadar } from './components/VitalityRadar'
import { Leaderboard } from './components/Leaderboard'
import { GrievanceTicker } from './components/GrievanceTicker'
import { GradingScale } from './components/GradingScale'

const data = rawData as VillageDashboardData

function App() {
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)

  const allSchemeScores = useMemo(
    () => data.sectors.flatMap((s) => s.schemes.map((sc) => sc.score)),
    [],
  )

  const avgSchemes = averageSchemeScore(allSchemeScores)
  const composite = overallComposite(avgSchemes, data.vitality.totalOutOf40)
  const grade = gradeFromPercent(composite)

  return (
    <div className="flex min-h-svh w-full max-w-full flex-col overflow-x-hidden bg-[#f4f7fb] pb-8 sm:pb-10">
      <TopBar
        village={data.meta.village}
        district={data.meta.district}
        state={data.meta.state}
        financialYear={data.meta.financialYear}
        lastSynced={data.meta.lastSynced}
        households={data.meta.households}
        population={data.meta.population}
        grade={grade}
        compositeScore={composite}
      />

      <main className="w-full flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,22rem)] xl:grid-cols-[minmax(0,1fr)_24rem] 2xl:grid-cols-[minmax(0,1fr)_26rem]">
          <div className="min-w-0 space-y-6">
            <section aria-labelledby="sectors-heading">
              <h2
                id="sectors-heading"
                className="text-lg font-semibold text-[#0c2340]"
              >
                Sector navigation
              </h2>
              <p className="mt-1 max-w-3xl text-sm text-slate-600">
                Jump to a sector below. Each section lists schemes with a traffic
                light and score — click any scheme for the full Village Report
                Card parameter table.
              </p>
              <div className="mt-4">
                <SectorGrid sectors={data.sectors} />
              </div>
            </section>

            <section aria-labelledby="all-sectors-heading">
              <div className="rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#0c2340] px-4 py-4 shadow-md ring-1 ring-white/10 md:px-5 md:py-4">
                <h2
                  id="all-sectors-heading"
                  className="text-lg font-semibold tracking-tight text-white"
                >
                  Schemes by sector
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Status lights:{' '}
                  <span className="font-semibold text-emerald-300">green</span>{' '}
                  (on track),{' '}
                  <span className="font-semibold text-amber-300">yellow</span>{' '}
                  (needs attention),{' '}
                  <span className="font-semibold text-rose-300">red</span>{' '}
                  (critical). Scores are out of 100.
                </p>
              </div>
              <div className="mt-4 space-y-6">
                <SchemesScoresOverview
                  sectors={data.sectors}
                  onSelectScheme={setSelectedScheme}
                />
                {data.sectors.map((sector) => (
                  <SectorSchemeSection
                    key={sector.id}
                    sector={sector}
                    onSelectScheme={setSelectedScheme}
                  />
                ))}
              </div>
            </section>
          </div>

          <aside className="min-w-0 max-w-full space-y-6 overflow-hidden lg:sticky lg:top-4 lg:self-start">
            <VitalityRadar vitality={data.vitality} />
            <Leaderboard entries={data.leaderboard} />
            <GrievanceTicker items={data.grievances} />
            <GradingScale variant="sidebar" />
          </aside>
        </div>

        <footer className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          Village Report Card — governance view for SDO / District Collector.
          Parameter text aligned to the March 2026 report card format; replace{' '}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px]">
            villageData.json
          </code>{' '}
          when official MIS extracts are available.
        </footer>
      </main>

      <SchemeScorecardModal
        scheme={selectedScheme}
        onClose={() => setSelectedScheme(null)}
      />
    </div>
  )
}

export default App
