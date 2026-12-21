
import { useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../services/api'

interface Placement {
  id: string
  companyId: string
  companyName: string
  title: string
  description: string | null
  eligibilityCriteria: string | null
  jobRole: string | null
  packageDetails: string | null
  placementYear: number
  status: string
}

export default function PlacementsPage() {
  const [placements, setPlacements] = useState<Placement[]>([])
  const [search, setSearch] = useState('')
  const [year, setYear] = useState('ALL')
  const [status, setStatus] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadPlacements() {
      try {
        const data = await apiRequest<Placement[]>('/placements')
        setPlacements(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load placements')
      } finally {
        setLoading(false)
      }
    }

    loadPlacements()
  }, [])

  const years = useMemo(
    () => [...new Set(placements.map((p) => p.placementYear))].sort((a, b) => b - a),
    [placements]
  )

  const filteredPlacements = placements.filter((placement) => {
    const matchesSearch =
      placement.title.toLowerCase().includes(search.toLowerCase()) ||
      placement.companyName.toLowerCase().includes(search.toLowerCase()) ||
      (placement.jobRole || '').toLowerCase().includes(search.toLowerCase())

    const matchesYear = year === 'ALL' || String(placement.placementYear) === year
    const matchesStatus = status === 'ALL' || placement.status === status

    return matchesSearch && matchesYear && matchesStatus
  })

  return (
    <main className="min-h-screen px-5 py-14">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium tracking-wider text-blue-600 dark:text-blue-400">
          WCE PLACEMENT HUB
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Placement Drives
        </h1>

        <p className="mt-3 max-w-2xl text-gray-500 dark:text-gray-400">
          Explore company recruitment drives and placement opportunities
          available to WCE students.
        </p>

        <div className="mt-9 grid gap-3 md:grid-cols-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, role or drive..."
            className="rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-blue-500 dark:border-[#393B43]"
          />

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="rounded-lg border border-gray-300 bg-transparent px-4 py-3 dark:border-[#393B43]"
          >
            <option value="ALL" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
              All years
            </option>
            {years.map((item) => (
              <option key={item} value={item} className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-gray-300 bg-transparent px-4 py-3 dark:border-[#393B43]"
          >
            <option value="ALL" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
              All statuses
            </option>
            <option value="UPCOMING" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
              Upcoming
            </option>
            <option value="ONGOING" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
              Ongoing
            </option>
            <option value="COMPLETED" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
              Completed
            </option>
            <option value="CANCELLED" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
              Cancelled
            </option>
          </select>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-lg font-semibold">All placement drives</h2>
          <p className="text-sm text-gray-500">
            {filteredPlacements.length} found
          </p>
        </div>

        {loading ? (
          <p className="mt-8 text-gray-500">Loading placements...</p>
        ) : error ? (
          <p className="mt-8 text-red-500">{error}</p>
        ) : filteredPlacements.length === 0 ? (
          <div className="mt-6 rounded-xl border border-gray-200 p-10 text-center dark:border-[#292B32]">
            <h3 className="font-semibold">No placement drives found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {filteredPlacements.map((placement) => (
              <article
                key={placement.id}
                className="rounded-xl border border-gray-200 p-6 transition hover:border-blue-500 dark:border-[#292B32]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {placement.companyName}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">
                      {placement.title}
                    </h3>
                  </div>

                  <span className="rounded-full border border-gray-300 px-3 py-1 text-xs dark:border-[#393B43]">
                    {placement.status}
                  </span>
                </div>

                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                  {placement.description || 'No description provided.'}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-200 pt-4 text-sm dark:border-[#292B32]">
                  <div>
                    <p className="text-gray-500">Role</p>
                    <p className="mt-1 font-medium">
                      {placement.jobRole || 'Not specified'}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Placement year</p>
                    <p className="mt-1 font-medium">{placement.placementYear}</p>
                  </div>

                  <div className="col-span-2">
                    <p className="text-gray-500">Package</p>
                    <p className="mt-1 font-medium">
                      {placement.packageDetails || 'Not disclosed'}
                    </p>
                  </div>
                </div>

                {placement.eligibilityCriteria && (
                  <div className="mt-4 border-t border-gray-200 pt-4 dark:border-[#292B32]">
                    <p className="text-sm text-gray-500">Eligibility</p>
                    <p className="mt-1 text-sm">
                      {placement.eligibilityCriteria}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
