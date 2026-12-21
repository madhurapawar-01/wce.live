
import { Link } from 'react-router-dom'

const benefits = [
  'Real Experiences',
  'Student Community',
  'Interview Insights',
]

export default function HeroActions() {
  return (
    <>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          to="/experiences"
          className="inline-flex items-center gap-3 rounded-full bg-[#2855E8] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Read Stories <span>→</span>
        </Link>

        <Link
          to="/submit-experience"
          className="inline-flex items-center gap-3 rounded-full border border-gray-300 bg-white px-7 py-4 text-sm font-semibold text-gray-900 transition hover:bg-gray-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
        >
          Share Your Story <span>↗</span>
        </Link>

        <Link
          to="/placements"
          className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-4 text-sm font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-white/15 dark:text-gray-300 dark:hover:text-blue-400"
        >
          Placement Stats <span>↗</span>
        </Link>
      </div>

      <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4">
        {benefits.map((item) => (
          <div key={item} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-sm text-blue-600 dark:text-blue-400">
              ✓
            </span>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300 sm:text-sm">
              {item}
            </span>
          </div>
        ))}
      </div>
    </>
  )
}
