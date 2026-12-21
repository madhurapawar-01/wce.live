
import { Link } from 'react-router-dom'

const sections = [
  {
    title: 'Companies',
    description: 'Add and manage company information.',
    icon: '🏢',
    path: '/admin/companies',
  },
  {
    title: 'Placements',
    description: 'Manage placement drives and job details.',
    icon: '💼',
    path: '/admin/placements',
  },
  {
  title: 'Experience Moderation',
  description: 'Review student experiences before publishing.',
  icon: '📋',
  path: '/admin/moderation',
},
]

function AdminDashboardPage() {
  const storedUser = localStorage.getItem('wce-user')
  const user = storedUser ? JSON.parse(storedUser) : null

  return (
    <main className="min-h-screen px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          WCE.LIVE ADMINISTRATION
        </p>

        <h1 className="mt-3 text-3xl font-semibold">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Welcome, {user?.name}.
          Manage the WCE placement experience platform.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => {
            const content = (
              <>
                <p className="text-3xl">{section.icon}</p>

                <h2 className="mt-5 text-lg font-semibold">
                  {section.title}
                </h2>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {section.description}
                </p>

                <p className="mt-5 text-xs text-blue-600 dark:text-blue-400">
                  {section.path
  ? `Manage ${section.title.toLowerCase()} →`
  : 'Coming next'}
                </p>
              </>
            )

            const className =
              'block rounded-xl border border-gray-200 p-6 transition dark:border-[#292B32] ' +
              (section.path
                ? 'hover:border-blue-500 hover:bg-gray-50 dark:hover:bg-[#181A20] cursor-pointer'
                : 'opacity-75')

            return section.path ? (
              <Link
                key={section.title}
                to={section.path}
                className={className}
              >
                {content}
              </Link>
            ) : (
              <div key={section.title} className={className}>
                {content}
              </div>
            )
          })}
        </div>

        <Link
          to="/"
          className="mt-10 inline-block text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Back to website
        </Link>
      </div>
    </main>
  )
}

export default AdminDashboardPage
