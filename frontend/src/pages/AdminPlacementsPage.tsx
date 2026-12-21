
import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

interface Company {
  id: string
  name: string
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
  placementYear: number
  status: string
}

const emptyForm = {
  companyId: '',
  title: '',
  description: '',
  eligibilityCriteria: '',
  jobRole: '',
  packageDetails: '',
  placementYear: new Date().getFullYear(),
  status: 'UPCOMING',
}

export default function AdminPlacementsPage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [placements, setPlacements] = useState<Placement[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function loadData() {
    try {
      setLoading(true)
      const [companyData, placementData] = await Promise.all([
        apiRequest<Company[]>('/companies'),
        apiRequest<Placement[]>('/placements'),
      ])
      setCompanies(companyData)
      setPlacements(placementData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setForm((previous) => ({
      ...previous,
      [name]: name === 'placementYear' ? Number(value) : value,
    }))
  }

  function handleEdit(placement: Placement) {
    setEditingId(placement.id)
    setForm({
      companyId: placement.companyId,
      title: placement.title,
      description: placement.description || '',
      eligibilityCriteria: placement.eligibilityCriteria || '',
      jobRole: placement.jobRole || '',
      packageDetails: placement.packageDetails || '',
      placementYear: placement.placementYear,
      status: placement.status,
    })
    setError('')
    setSuccess('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      setSaving(true)

      const { companyId, ...placementData } = form
      const endpoint = editingId
        ? `/placements/${editingId}?companyId=${companyId}`
        : `/placements?companyId=${companyId}`

      await apiRequest<Placement>(endpoint, {
        method: editingId ? 'PUT' : 'POST',
        body: JSON.stringify(placementData),
      })

      setSuccess(editingId ? 'Placement updated successfully.' : 'Placement created successfully.')
      resetForm()
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <Link to="/admin" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
          ← Admin Dashboard
        </Link>

        <h1 className="mt-5 text-3xl font-semibold">Manage Placements</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Create and update company placement drives.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-xl border border-gray-200 p-6 dark:border-[#292B32]"
        >
          <h2 className="text-xl font-semibold">
            {editingId ? 'Edit Placement' : 'Add New Placement'}
          </h2>

          <div>
            <label className="mb-2 block text-sm">Company</label>
            <select
              name="companyId"
              value={form.companyId}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
            >
              <option value="" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">
  Select company
</option>
{companies.map((company) => (
  <option
    key={company.id}
    value={company.id}
    className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white"
  >
    {company.name}
  </option>
))}
              
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm">Placement title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              maxLength={150}
              placeholder="e.g. Campus Recruitment 2027"
              className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm">Job role</label>
              <input
                name="jobRole"
                value={form.jobRole}
                onChange={handleChange}
                placeholder="Software Engineer"
                className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">Package details</label>
              <input
                name="packageDetails"
                value={form.packageDetails}
                onChange={handleChange}
                placeholder="e.g. As announced by company"
                className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm">Placement year</label>
              <input
                type="number"
                name="placementYear"
                value={form.placementYear}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
              >
                <option value="UPCOMING" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">Upcoming</option>
<option value="ONGOING" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">Ongoing</option>
<option value="COMPLETED" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">Completed</option>
<option value="CANCELLED" className="bg-white text-gray-900 dark:bg-[#101114] dark:text-white">Cancelled</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Eligibility criteria</label>
            <textarea
              name="eligibilityCriteria"
              value={form.eligibilityCriteria}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-lg border border-gray-300 bg-transparent p-3 dark:border-[#393B43]"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}
          {success && <p className="text-sm text-green-600">{success}</p>}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving || companies.length === 0}
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Placement'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-5 py-3 text-sm dark:border-[#393B43]"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <section className="mt-12">
          <h2 className="text-xl font-semibold">Existing Placements</h2>

          {loading ? (
            <p className="mt-5 text-gray-500">Loading placements...</p>
          ) : placements.length === 0 ? (
            <p className="mt-5 text-gray-500">No placements added yet.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {placements.map((placement) => (
                <div
                  key={placement.id}
                  className="rounded-xl border border-gray-200 p-5 dark:border-[#292B32]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{placement.title}</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {placement.companyName} · {placement.placementYear}
                      </p>
                      <p className="mt-2 text-sm text-gray-500">
                        {placement.jobRole || 'Role not specified'} · {placement.status}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleEdit(placement)}
                      className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:border-blue-500 dark:border-[#393B43]"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
