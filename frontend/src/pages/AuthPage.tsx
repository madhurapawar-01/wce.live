
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest } from '../services/api'

interface AuthResponse {
  id: string
  name: string
  email: string
  role: string
  status: string
  createdAt: string
}

interface LoginResponse {
  token: string
  id: string
  name: string
  email: string
  role: string
  status: string
  createdAt: string
}

function AuthPage() {
  const navigate = useNavigate()

  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (isLogin) {
        const response = await apiRequest<LoginResponse>('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        })

        localStorage.setItem('wce-token', response.token)

localStorage.setItem(
  'wce-user',
  JSON.stringify({
    id: response.id,
    name: response.name,
    email: response.email,
    role: response.role,
    status: response.status,
  })
)

navigate(
  response.role === 'ADMIN' ? '/admin' : '/'
)
      } else {
        await apiRequest<AuthResponse>('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, email, password }),
        })

        setSuccess('Registration successful! Please log in.')
        setIsLogin(true)
        setPassword('')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        <div className="text-center">
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            WCE STUDENT COMMUNITY
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h1>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            {isLogin
              ? 'Log in to continue to wce.live.'
              : 'Join the WCE placement experience community.'}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-xl border border-gray-200 p-6 dark:border-gray-700"
        >
          {!isLogin && (
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full name
              </label>

              <input
                type="text"
                required
                maxLength={100}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>

            <input
              type="password"
              required
              minLength={isLogin ? undefined : 8}
              maxLength={72}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700"
            />

            {!isLogin && (
              <p className="mt-2 text-xs text-gray-500">
                Password must contain at least 8 characters.
              </p>
            )}
          </div>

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
            disabled={loading}
            className="w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Log in'
                : 'Create account'}
          </button>

          <p className="text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin)
                setError('')
                setSuccess('')
              }}
              className="font-medium text-blue-700 hover:underline dark:text-blue-400"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-gray-500 hover:text-blue-700 dark:hover:text-blue-400"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}

export default AuthPage
