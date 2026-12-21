
import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

interface Company {
  id: string
  name: string
  description: string | null
  website: string | null
  industry: string | null
  createdAt: string
}

function AdminCompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [website, setWebsite] = useState('')
  const [industry, setIndustry] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  async function loadCompanies() {
    try {
      setError('')
      const data = await apiRequest<Company[]>('/companies')
      setCompanies(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load companies')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCompanies()
  }, [])

  function resetForm() {
    setName('')
    setDescription('')
    setWebsite('')
    setIndustry('')
    setEditingId(null)
  }

  function handleEdit(company: Company) {
    setEditingId(company.id)
    setName(company.name)
    setDescription(company.description || '')
    setWebsite(company.website || '')
    setIndustry(company.industry || '')
    setSuccess('')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      await apiRequest<Company>(
        editingId ? `/companies/${editingId}` : '/companies',
        {
          method: editingId ? 'PUT' : 'POST',
          body: JSON.stringify({
            name: name.trim(),
            description: description.trim(),
            website: website.trim(),
            industry: industry.trim(),
          }),
        }
      )

      const wasEditing = Boolean(editingId)

      resetForm()
      setSuccess(
        wasEditing
          ? 'Company updated successfully.'
          : 'Company added successfully.'
      )

      await loadCompanies()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to save company'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/admin"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Back to Admin Dashboard
        </Link>

        <div className="mt-8">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-3xl font-semibold">
            Company Management
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Add and manage companies participating in WCE placements.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Company Form */}
          <section className="h-fit rounded-xl border border-gray-200 p-6 dark:border-[#292B32]">
            <h2 className="text-xl font-semibold">
              {editingId ? 'Edit Company' : 'Add New Company'}
            </h2>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Company Name *
                </label>

                <input
                  required
                  maxLength={150}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Google"
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-blue-500 dark:border-[#363840]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Industry
                </label>

                <input
                  maxLength={100}
                  value={industry}
                  onChange={(event) => setIndustry(event.target.value)}
                  placeholder="e.g. Information Technology"
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-blue-500 dark:border-[#363840]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Website
                </label>

                <input
                  type="url"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-blue-500 dark:border-[#363840]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Brief company description"
                  className="w-full resize-y rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-blue-500 dark:border-[#363840]"
                />
              </div>

              {error && (
                <p className="text-sm text-red-500">{error}</p>
              )}

              {success && (
                <p className="text-sm text-green-600 dark:text-green-400">
                  {success}
                </p>
              )}

              <button
                type="submit"
                disabled={saving || !name.trim()}
                className="w-full rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:opacity-60"
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Save Changes'
                    : 'Add Company'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    resetForm()
                    setError('')
                    setSuccess('')
                  }}
                  className="w-full rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium transition hover:bg-gray-100 dark:border-[#363840] dark:hover:bg-[#202127]"
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </section>

          {/* Company List */}
          <section>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">All Companies</h2>

              <span className="text-sm text-gray-500">
                {companies.length} companies
              </span>
            </div>

            {loading ? (
              <p className="mt-6 text-gray-500">
                Loading companies...
              </p>
            ) : companies.length === 0 ? (
              <p className="mt-6 text-gray-500">
                No companies found.
              </p>
            ) : (
              <div className="mt-5 space-y-3">
                {companies.map((company) => (
                  <div
                    key={company.id}
                    className="rounded-xl border border-gray-200 p-5 dark:border-[#292B32]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">
                          {company.name}
                        </h3>

                        {company.industry && (
                          <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">
                            {company.industry}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleEdit(company)}
                        className="shrink-0 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                      >
                        Edit
                      </button>
                    </div>

                    {company.description && (
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        {company.description}
                      </p>
                    )}

                    {company.website && (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-block text-sm text-blue-600 hover:underline dark:text-blue-400"
                      >
                        Visit website ↗
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default AdminCompaniesPage
