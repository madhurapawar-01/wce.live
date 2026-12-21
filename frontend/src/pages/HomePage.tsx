
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'
import HeroActions from '../components/HeroActions'

interface Company {
  id: string
  name: string
  industry: string | null
  description: string | null
}

interface Placement {
  id: string
  companyId: string
  companyName: string
  title: string
  placementYear: number | null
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

const features = [
  {
    number: '01',
    title: 'Real Experiences',
    description:
      'Learn from students who have participated in actual campus recruitment processes.',
    icon: '✳',
  },
  {
    number: '02',
    title: 'Round by Round',
    description:
      'Understand aptitude tests, technical interviews and every stage of recruitment.',
    icon: '↗',
  },
  {
    number: '03',
    title: 'Student Insights',
    description:
      'Discover preparation strategies and practical advice from the WCE community.',
    icon: '◎',
  },
  {
    number: '04',
    title: 'Company Insights',
    description:
      'Explore company profiles, placement drives and recruitment opportunities.',
    icon: '⌘',
  },
]

function HomePage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [placements, setPlacements] = useState<Placement[]>([])
  const [experiences, setExperiences] = useState<Experience[]>([])

  const [loadingCompanies, setLoadingCompanies] = useState(true)
  const [loadingExperiences, setLoadingExperiences] = useState(true)

  const [companyError, setCompanyError] = useState('')
  const [experienceError, setExperienceError] = useState('')

  const [selectedCompany, setSelectedCompany] = useState('All')

  useEffect(() => {
    apiRequest<Company[]>('/companies')
      .then(setCompanies)
      .catch((error: Error) => setCompanyError(error.message))
      .finally(() => setLoadingCompanies(false))

    async function loadExperiences() {
      try {
        const placementData = await apiRequest<Placement[]>('/placements')
        setPlacements(placementData)

        const results = await Promise.all(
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

        const allExperiences = results
          .flat()
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() -
              new Date(a.createdAt).getTime()
          )

        setExperiences(allExperiences)
      } catch (error) {
        setExperienceError(
          error instanceof Error
            ? error.message
            : 'Unable to load experiences.'
        )
      } finally {
        setLoadingExperiences(false)
      }
    }

    loadExperiences()
  }, [])

  const companyNames = useMemo(
    () => ['All', ...new Set(experiences.map((item) => item.companyName))],
    [experiences]
  )

  const filteredExperiences = useMemo(() => {
    if (selectedCompany === 'All') return experiences

    return experiences.filter(
      (experience) => experience.companyName === selectedCompany
    )
  }, [experiences, selectedCompany])

  const featuredExperiences = filteredExperiences.slice(0, 3)
  const recentExperiences = filteredExperiences.slice(0, 6)

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  function getOutcomeLabel(outcome: string) {
    const labels: Record<string, string> = {
      SELECTED: 'Selected',
      REJECTED: 'Not selected',
      IN_PROGRESS: 'In progress',
      WITHDREW: 'Withdrew',
    }

    return labels[outcome] || outcome
  }

  return (
    <main className="overflow-hidden bg-[#F8F8F7] text-[#191A1D] transition-colors dark:bg-[#101114] dark:text-white">

      {/* HERO */}
      <section className="relative border-b border-gray-200 dark:border-white/10">
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">

          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2 dark:border-white/10 dark:bg-white/[0.04]">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="text-xs font-medium tracking-wide text-gray-600 dark:text-gray-300">
                WALCHAND COLLEGE OF ENGINEERING
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Prepare Better.
              <span className="block text-[#315EEB] dark:text-[#4775FF]">
                Perform
              </span>
              Confidently.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg">
              Real interview experiences from the WCE student community.
              Explore placement journeys, understand recruitment rounds
              and prepare with confidence.
            </p>

            

            <HeroActions />
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative rounded-[32px] border border-gray-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-[#191B21] sm:p-7">

              <div className="flex items-center justify-between border-b border-gray-200 pb-5 dark:border-white/10">
                <div>
                  <p className="text-xs font-semibold tracking-widest text-gray-500">
                    THE INTERVIEW ROOM
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    Student experiences
                  </p>
                </div>

                <span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  WCE COMMUNITY
                </span>
              </div>

              <div className="py-9">
                <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-blue-100 dark:bg-[#263F85]">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-300/30 bg-[#315EEB] text-5xl text-white shadow-xl">
                    ✦
                  </div>
                </div>

                <h3 className="mt-7 text-center text-2xl font-bold tracking-tight">
                  Every interview
                  <span className="block text-blue-600 dark:text-blue-400">
                    has a story.
                  </span>
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-center text-sm leading-6 text-gray-600 dark:text-gray-400">
                  Learn from the experiences of students who have been
                  through the placement process.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <p className="text-xs text-gray-500">Explore</p>
                  <p className="mt-2 font-semibold">Interview rounds</p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <p className="text-xs text-gray-500">Discover</p>
                  <p className="mt-2 font-semibold">Student stories</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-xl dark:border-white/10 dark:bg-[#242731] sm:-left-8">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Built for
              </p>
              <p className="mt-1 text-sm font-semibold">WCE Students</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-b border-gray-200 bg-white dark:border-white/10 dark:bg-[#15161A]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="mb-12 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
              WHY WCE.LIVE
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to prepare better.
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
              A student-driven platform to learn from real placement journeys.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-2xl border border-gray-200 bg-[#FAFAF9] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400 dark:border-white/10 dark:bg-[#1B1D22] dark:hover:border-blue-500/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {feature.number}
                  </span>
                  <span className="text-2xl text-blue-600 dark:text-blue-400">
                    {feature.icon}
                  </span>
                </div>

                <h3 className="mt-10 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED INTERVIEWS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
              FEATURED INTERVIEWS
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Stories worth reading.
            </h2>

            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 sm:text-base">
              Explore interview journeys shared by the WCE community.
            </p>
          </div>

          <Link
            to="/experiences"
            className="text-sm font-semibold text-blue-600 transition hover:text-blue-500 dark:text-blue-400"
          >
            View all stories →
          </Link>
        </div>

        <div className="mt-10">
          {loadingExperiences && (
            <p className="text-sm text-gray-500">
              Loading interview experiences...
            </p>
          )}

          {!loadingExperiences && experienceError && (
            <p className="text-sm text-red-500">
              Unable to load experiences: {experienceError}
            </p>
          )}

          {!loadingExperiences &&
            !experienceError &&
            featuredExperiences.length === 0 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-9 dark:border-white/10 dark:bg-[#191B21]">
                <h3 className="text-lg font-semibold">
                  Your community's stories start here.
                </h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  No approved interview experiences are available yet.
                </p>
                <Link
                  to="/submit-experience"
                  className="mt-5 inline-flex text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Share your experience →
                </Link>
              </div>
            )}

          {!loadingExperiences && featuredExperiences.length > 0 && (
            <div className="grid gap-5 md:grid-cols-3">
              {featuredExperiences.map((experience) => (
                <article
                  key={experience.id}
                  className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-400 dark:border-white/10 dark:bg-[#191B21] dark:hover:border-blue-500/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                      {experience.companyName}
                    </span>

                    <span className="text-xs text-gray-500">
                      {formatDate(experience.createdAt)}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold leading-7">
                    {experience.placementTitle}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Round {experience.roundNumber}: {experience.roundName}
                  </p>

                  <p className="mt-4 line-clamp-4 flex-1 text-sm leading-7 text-gray-600 dark:text-gray-400">
                    {experience.experienceText}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 dark:border-white/10">
                    <span className="text-xs text-gray-500">
                      {experience.authorName}
                    </span>

                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {getOutcomeLabel(experience.outcome)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DISCOVER EXPERIENCES */}
      <section className="border-y border-gray-200 bg-white dark:border-white/10 dark:bg-[#15161A]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
              DISCOVER EXPERIENCES
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Find experiences that match your goal.
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
              Start with a company and explore the interview journeys
              available from its placement drives.
            </p>
          </div>

          <div className="mt-9">
            <p className="mb-4 text-sm font-semibold">Filter by company</p>

            <div className="flex flex-wrap gap-2">
              {companyNames.map((company) => (
                <button
                  key={company}
                  onClick={() => setSelectedCompany(company)}
                  className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                    selectedCompany === company
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-blue-400 dark:border-white/10 dark:bg-[#1B1D22] dark:text-gray-300 dark:hover:border-blue-500'
                  }`}
                >
                  {company}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-600 dark:border-white/10 dark:text-gray-300">
              {placements.length} placement drives
            </span>

            <span className="rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-600 dark:border-white/10 dark:text-gray-300">
              {filteredExperiences.length} available experiences
            </span>
          </div>

          <div className="mt-9">
            {filteredExperiences.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredExperiences.slice(0, 6).map((experience) => (
                  <article
                    key={experience.id}
                    className="rounded-2xl border border-gray-200 bg-[#FAFAF9] p-5 dark:border-white/10 dark:bg-[#1B1D22]"
                  >
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {experience.companyName}
                    </p>

                    <h3 className="mt-3 font-semibold">
                      {experience.placementTitle}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      Round {experience.roundNumber}: {experience.roundName}
                    </p>

                    <p className="mt-4 text-xs text-gray-500">
                      {getOutcomeLabel(experience.outcome)} · {formatDate(experience.createdAt)}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-gray-200 p-7 text-sm text-gray-500 dark:border-white/10 dark:text-gray-400">
                {loadingExperiences
                  ? 'Loading experiences...'
                  : 'No experiences found for this company yet.'}
              </p>
            )}
          </div>

          <Link
            to="/experiences"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Explore all experiences →
          </Link>
        </div>
      </section>

      {/* RECENT STORIES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
              COMMUNITY STORIES
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Latest experiences.
            </h2>

            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Recently shared interview journeys.
            </p>
          </div>

          <Link
            to="/experiences"
            className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            View all →
          </Link>
        </div>

        <div className="mt-9 divide-y divide-gray-200 border-y border-gray-200 dark:divide-white/10 dark:border-white/10">
          {loadingExperiences && (
            <p className="py-7 text-sm text-gray-500">
              Loading stories...
            </p>
          )}

          {!loadingExperiences && recentExperiences.length === 0 && (
            <p className="py-7 text-sm text-gray-500">
              No recent stories available yet.
            </p>
          )}

          {!loadingExperiences &&
            recentExperiences.map((experience, index) => (
              <article
                key={experience.id}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-5">
                  <span className="pt-1 text-sm font-semibold text-gray-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {experience.companyName}
                    </p>

                    <h3 className="mt-2 font-semibold leading-6">
                      {experience.placementTitle}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      {experience.roundName} · {experience.authorName}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 sm:pl-8">
                  <span className="text-xs text-gray-500">
                    {formatDate(experience.createdAt)}
                  </span>

                  <Link
                    to="/experiences"
                    className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Explore →
                  </Link>
                </div>
              </article>
            ))}
        </div>
      </section>

      {/* COMPANY DIRECTORY */}
      <section className="border-y border-gray-200 bg-white dark:border-white/10 dark:bg-[#15161A]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
                COMPANY DIRECTORY
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Explore companies.
              </h2>

              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                Discover companies participating in campus placements.
              </p>
            </div>

            <Link
              to="/companies"
              className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              View all companies →
            </Link>
          </div>

          <div className="mt-10">
            {loadingCompanies && (
              <p className="text-sm text-gray-500">Loading companies...</p>
            )}

            {!loadingCompanies && companyError && (
              <p className="text-sm text-red-500">
                Unable to load companies: {companyError}
              </p>
            )}

            {!loadingCompanies && !companyError && companies.length === 0 && (
              <p className="rounded-2xl border border-gray-200 bg-[#FAFAF9] p-8 text-sm text-gray-500 dark:border-white/10 dark:bg-[#191B21] dark:text-gray-400">
                No companies have been added yet.
              </p>
            )}

            {!loadingCompanies && !companyError && companies.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {companies.slice(0, 6).map((company) => (
                  <Link
                    key={company.id}
                    to={`/companies/${company.id}`}
                    className="group rounded-2xl border border-gray-200 bg-[#FAFAF9] p-6 transition hover:border-blue-400 dark:border-white/10 dark:bg-[#191B21] dark:hover:border-blue-500/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-700 dark:bg-[#252B39] dark:text-blue-400">
                        {company.name.charAt(0).toUpperCase()}
                      </div>

                      <span className="text-lg text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-500">
                        ↗
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-semibold">
                      {company.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      {company.industry || 'Industry not specified'}
                    </p>

                    <div className="mt-6 border-t border-gray-200 pt-4 dark:border-white/10">
                      <span className="text-xs font-medium text-gray-500">
                        View company profile
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#E9EDFA] dark:bg-[#151B2B]">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-700 dark:text-blue-400">
              YOUR STORY MATTERS
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Your experience could help someone get their first opportunity.
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
              Share your placement journey with fellow WCE students.
              Every experience can make someone's preparation better.
            </p>
          </div>

          <Link
            to="/submit-experience"
            className="shrink-0 rounded-full bg-[#2855E8] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Share Your Experience →
          </Link>
        </div>
      </section>

    </main>
  )
}

export default HomePage
