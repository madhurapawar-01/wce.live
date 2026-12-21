
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiRequest } from '../services/api'

interface Company {
  id: string
  name: string
  industry: string | null
  description: string | null
  website: string | null
}

interface Placement {
  id: string
  companyId: string
  companyName: string
  title: string
  description: string | null
  eligibilityCriteria: string | null
  jobRole: string | null
  packageDetails: string | null
  placementYear: number | null
  status: string
  createdAt: string
  updatedAt: string
}

interface Experience {
  id: string
  placementId: string
  companyName: string
  placementTitle: string
  roundName: string
  roundNumber: number
  experienceText: string
  outcome: string
  authorName: string
  displayAnonymously: boolean
  createdAt: string
}

function CompanyProfilePage() {
  const { id } = useParams()

  const [company, setCompany] = useState<Company | null>(null)
  const [placements, setPlacements] = useState<Placement[]>([])
  const [experiences, setExperiences] = useState<
    Record<string, Experience[]>
  >({})

  const [loading, setLoading] = useState(true)
  const [placementsLoading, setPlacementsLoading] = useState(true)
  const [error, setError] = useState('')
  const [placementError, setPlacementError] = useState('')

  useEffect(() => {
    if (!id) return

    setLoading(true)
    setPlacementsLoading(true)
    setError('')
    setPlacementError('')
    setCompany(null)
    setPlacements([])
    setExperiences({})

    apiRequest<Company>(`/companies/${id}`)
      .then(setCompany)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))

    apiRequest<Placement[]>(`/placements/company/${id}`)
      .then(async (data) => {
        setPlacements(data)

        const results = await Promise.all(
          data.map(async (placement) => {
            try {
              const items = await apiRequest<Experience[]>(
                `/experiences/placement/${placement.id}`
              )

              return [placement.id, items] as const
            } catch {
              return [placement.id, []] as const
            }
          })
        )

        setExperiences(Object.fromEntries(results))
      })
      .catch((err: Error) => setPlacementError(err.message))
      .finally(() => setPlacementsLoading(false))
  }, [id])

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-16">
        Loading company...
      </main>
    )
  }

  if (error || !company) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-red-500">
          {error || 'Company not found.'}
        </p>

        <Link
          to="/companies"
          className="mt-5 inline-block text-blue-600 hover:underline"
        >
          ← Back to companies
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-16 sm:px-8">
      <Link
        to="/companies"
        className="text-sm text-blue-700 hover:underline dark:text-blue-400"
      >
        ← All companies
      </Link>

      {/* Company information */}
      <div className="mt-8 border-b border-gray-200 pb-8 dark:border-gray-700">
        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
          COMPANY PROFILE
        </p>

        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
          {company.name}
        </h1>

        <p className="mt-3 text-gray-500 dark:text-gray-400">
          {company.industry || 'Industry not specified'}
        </p>

        {company.description && (
          <p className="mt-5 max-w-2xl leading-7 text-gray-600 dark:text-gray-300">
            {company.description}
          </p>
        )}

        {company.website && (
          <a
            href={company.website}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block text-sm text-blue-700 hover:underline dark:text-blue-400"
          >
            Visit company website ↗
          </a>
        )}
      </div>

      {/* Placement drives */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">
              Placement drives
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Recruitment opportunities at WCE.
            </p>
          </div>

          {!placementsLoading && (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {placements.length} drives
            </span>
          )}
        </div>

        {placementsLoading && (
          <p className="mt-6 text-sm text-gray-500">
            Loading placement drives...
          </p>
        )}

        {placementError && (
          <p className="mt-6 text-sm text-red-500">
            {placementError}
          </p>
        )}

        {!placementsLoading &&
          !placementError &&
          placements.length === 0 && (
            <p className="mt-6 rounded-lg border border-gray-200 p-6 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
              No placement drives available for this company yet.
            </p>
          )}

        {!placementsLoading &&
          !placementError &&
          placements.length > 0 && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {placements.map((placement) => (
                <article
                  key={placement.id}
                  className="rounded-lg border border-gray-200 p-6 transition hover:border-blue-400 dark:border-gray-700 dark:hover:border-blue-500"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
                      {placement.placementYear || 'Year not specified'}
                    </span>

                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                      {placement.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold">
                    {placement.title}
                  </h3>

                  {placement.jobRole && (
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      Role: {placement.jobRole}
                    </p>
                  )}

                  {placement.packageDetails && (
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      Package: {placement.packageDetails}
                    </p>
                  )}

                  {placement.description && (
                    <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">
                      {placement.description}
                    </p>
                  )}

                  {placement.eligibilityCriteria && (
                    <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-700">
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        ELIGIBILITY
                      </p>

                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                        {placement.eligibilityCriteria}
                      </p>
                    </div>
                  )}

                  {/* Interview experiences */}
                  <div className="mt-6 border-t border-gray-100 pt-5 dark:border-gray-700">
                    <h4 className="font-semibold">
                      Interview experiences
                    </h4>

                    {(experiences[placement.id] ?? []).length === 0 ? (
                      <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        No approved experiences yet.
                      </p>
                    ) : (
                      <div className="mt-4 space-y-4">
                        {(experiences[placement.id] ?? []).map(
                          (experience) => (
                            <div
                              key={experience.id}
                              className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800"
                            >
                              <div className="flex flex-wrap justify-between gap-2">
                                <p className="font-medium">
                                  Round {experience.roundNumber}:{' '}
                                  {experience.roundName}
                                </p>

                                <span className="text-xs text-blue-700 dark:text-blue-400">
                                  {experience.outcome}
                                </span>
                              </div>

                              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                {experience.experienceText}
                              </p>

                              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                                Shared by {experience.authorName}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
      </section>
    </main>
  )
}

export default CompanyProfilePage
