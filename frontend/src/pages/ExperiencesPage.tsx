
import { useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../services/api'

interface Placement {
  id: string
  companyId: string
  companyName: string
  title: string
  placementYear: number
}

interface Experience {
  id: string
  placementId: string
  companyName: string
  placementTitle: string
  roundName: string
  roundNumber: number
  experienceText: string
  outcome: 'SELECTED' | 'REJECTED' | 'IN_PROGRESS' | 'WITHDREW'
  authorName: string
  displayAnonymously: boolean
  createdAt: string
}

type OutcomeFilter = 'ALL' | Experience['outcome']

const outcomeLabels: Record<Experience['outcome'], string> = {
  SELECTED: 'Selected',
  REJECTED: 'Not selected',
  IN_PROGRESS: 'In progress',
  WITHDREW: 'Withdrew',
}

function ExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [placements, setPlacements] = useState<Placement[]>([])
  const [search, setSearch] = useState('')
  const [companyFilter, setCompanyFilter] = useState('ALL')
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadExperiences() {
      try {
        setLoading(true)
        setError('')

        const placementData = await apiRequest<Placement[]>('/placements')

        const experienceGroups = await Promise.all(
          placementData.map(async (placement) => {
            try {
              return await apiRequest<Experience[]>(
                `/experiences/placement/${placement.id}`
              )
            } catch {
              return []
            }
          })
        )

        if (!active) return

        setPlacements(placementData)
        setExperiences(
          experienceGroups
            .flat()
            .sort(
              (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
            )
        )
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load interview experiences.'
          )
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadExperiences()

    return () => {
      active = false
    }
  }, [])

  const companies = useMemo(
    () =>
      [...new Set(placements.map((placement) => placement.companyName))]
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b)),
    [placements]
  )

  const filteredExperiences = useMemo(() => {
    const query = search.trim().toLowerCase()

    return experiences.filter((experience) => {
      const matchesSearch =
        !query ||
        experience.companyName?.toLowerCase().includes(query) ||
        experience.placementTitle?.toLowerCase().includes(query) ||
        experience.roundName?.toLowerCase().includes(query) ||
        experience.experienceText?.toLowerCase().includes(query)

      const matchesCompany =
        companyFilter === 'ALL' ||
        experience.companyName === companyFilter

      const matchesOutcome =
        outcomeFilter === 'ALL' ||
        experience.outcome === outcomeFilter

      return matchesSearch && matchesCompany && matchesOutcome
    })
  }, [experiences, search, companyFilter, outcomeFilter])

  const outcomeStyle = (outcome: Experience['outcome']) => {
    switch (outcome) {
      case 'SELECTED':
        return 'bg-green-500/10 text-green-700 dark:text-green-400'
      case 'REJECTED':
        return 'bg-red-500/10 text-red-700 dark:text-red-400'
      case 'IN_PROGRESS':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-400'
      case 'WITHDREW':
        return 'bg-gray-500/10 text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <main className="min-h-screen bg-[#F8F8F7] px-5 py-14 text-[#191A1D] dark:bg-[#101114] dark:text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
            Student stories
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Interview experiences
          </h1>

          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-400 sm:text-lg">
            Learn from real placement experiences shared by WCE students.
            Explore interview rounds, preparation journeys and outcomes.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-[#17191E] sm:p-5">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search company, role or experience..."
              className="w-full rounded-lg border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-blue-500 dark:border-white/15"
            />

            <select
              value={companyFilter}
              onChange={(event) => setCompanyFilter(event.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-white/15 dark:bg-[#17191E]"
            >
              <option value="ALL">All companies</option>
              {companies.map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
            </select>

            <select
              value={outcomeFilter}
              onChange={(event) =>
                setOutcomeFilter(event.target.value as OutcomeFilter)
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-white/15 dark:bg-[#17191E]"
            >
              <option value="ALL">All outcomes</option>
              <option value="SELECTED">Selected</option>
              <option value="REJECTED">Not selected</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="WITHDREW">Withdrew</option>
            </select>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Shared experiences</h2>
            {!loading && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {filteredExperiences.length}{' '}
                {filteredExperiences.length === 1 ? 'experience' : 'experiences'}
              </p>
            )}
          </div>

          {loading ? (
            <div className="rounded-xl border border-gray-200 bg-white px-5 py-12 text-center text-sm text-gray-500 dark:border-white/10 dark:bg-[#17191E] dark:text-gray-400">
              Loading interview experiences...
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-10 text-center dark:border-red-500/20 dark:bg-red-500/5">
              <p className="font-medium text-red-700 dark:text-red-400">
                Couldn't load experiences
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {error}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Try again
              </button>
            </div>
          ) : filteredExperiences.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white px-5 py-14 text-center dark:border-white/10 dark:bg-[#17191E]">
              <h3 className="font-semibold">No experiences found</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Try changing your search or filters.
              </p>
              <button
                onClick={() => {
                  setSearch('')
                  setCompanyFilter('ALL')
                  setOutcomeFilter('ALL')
                }}
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div
  className={`grid gap-4 ${
    filteredExperiences.length === 1
      ? 'grid-cols-1'
      : 'grid-cols-1 lg:grid-cols-2'
  }`}
>
              {filteredExperiences.map((experience) => (
                <article
                  key={experience.id}
                  className={`rounded-xl border border-gray-200 bg-white p-5 transition hover:border-gray-300 dark:border-white/10 dark:bg-[#17191E] dark:hover:border-white/20 sm:p-6 ${
  filteredExperiences.length === 1 ? 'max-w-4xl' : ''
}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {experience.companyName}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {experience.placementTitle}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${outcomeStyle(experience.outcome)}`}
                    >
                      {outcomeLabels[experience.outcome] ?? experience.outcome}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 text-xs text-gray-600 dark:text-gray-300">
                    <span className="rounded-md bg-gray-100 px-3 py-1.5 dark:bg-white/5">
                      Round {experience.roundNumber}
                    </span>
                    <span className="rounded-md bg-gray-100 px-3 py-1.5 dark:bg-white/5">
                      {experience.roundName}
                    </span>
                  </div>

                  <p className="mt-5 whitespace-pre-line text-sm leading-7 text-gray-700 dark:text-gray-300">
                    {experience.experienceText}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400">
                    <span>
                      Shared by{' '}
                      {experience.displayAnonymously
                        ? 'Anonymous Student'
                        : experience.authorName || 'WCE Student'}
                    </span>
                    <time dateTime={experience.createdAt}>
                      {new Date(experience.createdAt).toLocaleDateString(
                        'en-IN',
                        {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        }
                      )}
                    </time>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default ExperiencesPage
