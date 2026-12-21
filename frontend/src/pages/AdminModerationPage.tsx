
import { useCallback, useEffect, useState } from 'react'
import { apiRequest } from '../services/api'

interface Experience {
  id: string
  placementId: string
  companyName: string
  placementTitle: string
  roundName: string
  roundNumber: number | null
  experienceText: string
  outcome: string
  authorName: string
  authorEmail: string
  createdAt: string
}

function AdminModerationPage() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [processingId, setProcessingId] = useState('')

  const loadExperiences = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await apiRequest<Experience[]>(
        '/moderation/experiences'
      )
      setExperiences(data)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load experiences.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadExperiences()
  }, [loadExperiences])

  async function moderateExperience(
    id: string,
    action: 'approve' | 'reject'
  ) {
    setProcessingId(id)
    setError('')
    setMessage('')

    try {
      await apiRequest<Experience>(
        `/moderation/experiences/${id}/${action}`,
        { method: 'POST' }
      )

      setMessage(
        action === 'approve'
          ? 'Experience approved successfully.'
          : 'Experience rejected successfully.'
      )

      await loadExperiences()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Moderation action failed.'
      )
    } finally {
      setProcessingId('')
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            ADMINISTRATION
          </p>
          <h1 className="mt-2 text-3xl font-semibold">
            Experience Moderation
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Review student submissions before publishing.
          </p>
        </div>

        <button
          onClick={loadExperiences}
          disabled={loading}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          Refresh
        </button>
      </div>

      {message && (
        <p className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-700 dark:bg-green-950 dark:text-green-300">
          {message}
        </p>
      )}

      {error && (
        <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      )}

      {loading ? (
        <p className="mt-8 text-sm text-gray-500">
          Loading pending experiences...
        </p>
      ) : experiences.length === 0 ? (
        <div className="mt-8 rounded-xl border border-gray-200 p-10 text-center dark:border-gray-700">
          <h2 className="text-lg font-semibold">
            No pending experiences
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            All submitted experiences have been reviewed.
          </p>
        </div>
      ) : (
        <>
          <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
            {experiences.length} pending submission(s)
          </p>

          <div className="mt-5 space-y-5">
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="rounded-xl border border-gray-200 p-6 dark:border-gray-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">
                      {experience.companyName}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {experience.placementTitle}
                    </p>
                  </div>

                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300">
                    Pending review
                  </span>
                </div>

                <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                  <p>
                    <span className="text-gray-500">Round: </span>
                    {experience.roundNumber ?? '—'} - {experience.roundName}
                  </p>
                  <p>
                    <span className="text-gray-500">Outcome: </span>
                    {experience.outcome}
                  </p>
                  <p>
                    <span className="text-gray-500">Author: </span>
                    {experience.authorName}
                  </p>
                  <p>
                    <span className="text-gray-500">Email: </span>
                    {experience.authorEmail}
                  </p>
                  <p className="sm:col-span-2">
                    <span className="text-gray-500">Submitted: </span>
                    {new Date(experience.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="mt-5 rounded-lg bg-gray-50 p-5 dark:bg-gray-800">
                  <p className="mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                    STUDENT EXPERIENCE
                  </p>
                  <p className="whitespace-pre-wrap text-sm leading-7 text-gray-700 dark:text-gray-300">
                    {experience.experienceText}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap justify-end gap-3">
                  <button
                    onClick={() =>
                      moderateExperience(experience.id, 'reject')
                    }
                    disabled={processingId === experience.id}
                    className="rounded-lg border border-red-300 px-5 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-800 dark:hover:bg-red-950"
                  >
                    {processingId === experience.id
                      ? 'Processing...'
                      : 'Reject'}
                  </button>

                  <button
                    onClick={() =>
                      moderateExperience(experience.id, 'approve')
                    }
                    disabled={processingId === experience.id}
                    className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    {processingId === experience.id
                      ? 'Processing...'
                      : 'Approve'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  )
}

export default AdminModerationPage
