
import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'
import { Link } from 'react-router-dom'

interface Company {
  id: string
  name: string
  industry: string | null
  description: string | null
}

function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    apiRequest<Company[]>('/companies')
      .then(setCompanies)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const filteredCompanies = companies.filter((company) =>
    `${company.name} ${company.industry ?? ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-16 sm:px-8">
      <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
        PLACEMENT DIRECTORY
      </p>

      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Explore companies
      </h1>

      <p className="mt-3 text-gray-500 dark:text-gray-400">
        Discover companies visiting Walchand College of Engineering.
      </p>

      <div className="mt-8 max-w-xl">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search companies or industries..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-[#1b2535]"
        />
      </div>

      <div className="mt-8">
        {loading && <p className="text-sm text-gray-500">Loading companies...</p>}

        {error && <p className="text-sm text-red-500">{error}</p>}

        {!loading && !error && filteredCompanies.length === 0 && (
          <p className="text-sm text-gray-500">
            {search ? 'No matching companies found.' : 'No companies available yet.'}
          </p>
        )}

        {!loading && !error && filteredCompanies.length > 0 && (
          <>
            <p className="mb-4 text-sm text-gray-500">
              {filteredCompanies.length} companies found
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCompanies.map((company) => (
                <Link
  key={company.id}
  to={`/companies/${company.id}`}
  className="block rounded-lg border border-gray-200 p-6 transition hover:border-blue-400 hover:shadow-sm dark:border-gray-700 dark:hover:border-blue-500"
>
  <h2 className="text-lg font-semibold">{company.name}</h2>

  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
    {company.industry || 'Industry not specified'}
  </p>

  {company.description && (
    <p className="mt-4 text-sm leading-6 text-gray-500 dark:text-gray-400">
      {company.description}
    </p>
  )}

  <div className="mt-6 border-t border-gray-100 pt-4 dark:border-gray-700">
    <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
      View company profile →
    </span>
  </div>
</Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default CompaniesPage
