
import { useEffect, useState, type FormEvent } from 'react'
import { apiRequest } from '../services/api'

interface Placement {
  id: string
  companyName: string
  title: string
  placementYear: number | null
}

function SubmitExperiencePage() {
  const [placements, setPlacements] = useState<Placement[]>([])
  const [placementId, setPlacementId] = useState('')
  const [roundName, setRoundName] = useState('')
  const [roundNumber, setRoundNumber] = useState('1')
  const [experienceText, setExperienceText] = useState('')
  const [outcome, setOutcome] = useState('IN_PROGRESS')
  const [displayAnonymously, setDisplayAnonymously] = useState(true)

  const [loading, setLoading] = useState(false)
  const [loadingPlacements, setLoadingPlacements] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    apiRequest<Placement[]>('/placements')
      .then((data) => {
        setPlacements(data)
        if (data.length > 0) {
          setPlacementId(data[0].id)
        }
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoadingPlacements(false))
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await apiRequest('/experiences', {
        method: 'POST',
        body: JSON.stringify({
          placementId,
          roundName,
          roundNumber: Number(roundNumber),
          experienceText,
          outcome,
          displayAnonymously,
        }),
      })

      setSuccess('Your experience has been submitted for moderation.')
      setRoundName('')
      setRoundNumber('1')
      setExperienceText('')
      setOutcome('IN_PROGRESS')
      setDisplayAnonymously(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto min-h-[75vh] max-w-3xl px-5 py-14 sm:px-8">
      <div>
        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
          COMMUNITY CONTRIBUTION
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Share your experience
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
          Help fellow WCE students prepare by sharing your placement journey.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-9 space-y-6 rounded-xl border border-gray-200 p-6 dark:border-gray-700"
      >
        <div>
          <label className="mb-2 block text-sm font-medium">
            Company and placement drive
          </label>

          <select
            required
            value={placementId}
            onChange={(event) => setPlacementId(event.target.value)}
            disabled={loadingPlacements || placements.length === 0}
            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm dark:border-gray-700"
          >
            <option value="">
              {loadingPlacements ? 'Loading drives...' : 'Select a placement drive'}
            </option>

            {placements.map((placement) => (
              <option key={placement.id} value={placement.id}>
                {placement.companyName} — {placement.title}
                {placement.placementYear ? ` (${placement.placementYear})` : ''}
              </option>
            ))}
          </select>

          {!loadingPlacements && placements.length === 0 && (
            <p className="mt-2 text-sm text-gray-500">
              No placement drives are available yet.
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Interview round
            </label>

            <input
              required
              maxLength={100}
              value={roundName}
              onChange={(event) => setRoundName(event.target.value)}
              placeholder="e.g. Technical Interview"
              className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm dark:border-gray-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Round number
            </label>

            <input
              type="number"
              required
              min={1}
              max={20}
              value={roundNumber}
              onChange={(event) => setRoundNumber(event.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm dark:border-gray-700"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Your experience
          </label>

          <textarea
            required
            minLength={20}
            maxLength={10000}
            rows={7}
            value={experienceText}
            onChange={(event) => setExperienceText(event.target.value)}
            placeholder="Describe the interview process, topics discussed, preparation tips, and your experience..."
            className="w-full resize-y rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm leading-6 dark:border-gray-700"
          />

          <p className="mt-2 text-xs text-gray-500">
            20–10,000 characters. Do not include personal or confidential information.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Your outcome
          </label>

          <select
            value={outcome}
            onChange={(event) => setOutcome(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm dark:border-gray-700"
          >
            <option value="IN_PROGRESS">Process ongoing</option>
            <option value="SELECTED">Selected</option>
            <option value="REJECTED">Not selected</option>
            <option value="WITHDREW">Withdrew</option>
          </select>
        </div>

        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={displayAnonymously}
            onChange={(event) => setDisplayAnonymously(event.target.checked)}
            className="mt-1"
          />

          <span>
            <span className="font-medium">Share anonymously</span>
            <span className="mt-1 block text-gray-500 dark:text-gray-400">
              Your name will not be displayed publicly.
            </span>
          </span>
        </label>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
            {error}
          </p>
        )}

        {success && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/30 dark:text-green-400">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || loadingPlacements || placements.length === 0}
          className="w-full rounded-lg bg-blue-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Submitting...' : 'Submit experience'}
        </button>

        <p className="text-center text-xs text-gray-500">
          Your contribution will be reviewed before it becomes public.
        </p>
      </form>
    </main>
  )
}

export default SubmitExperiencePage
