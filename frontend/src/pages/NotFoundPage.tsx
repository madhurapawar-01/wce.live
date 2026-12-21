import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-3 text-gray-500">
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="mt-6 text-blue-700 hover:underline dark:text-blue-400">
        Return home
      </Link>
    </main>
  )
}

export default NotFoundPage