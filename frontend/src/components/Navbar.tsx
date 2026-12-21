
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

type Theme = 'light' | 'dark' | 'system'

const tabs = [
  ['/', 'Home'],
  ['/experiences', 'Interviews'],
  ['/tales', 'Tales'],
  ['/companies', 'Companies'],
  ['/placements', 'Placements'],
]

const themes: Theme[] = ['light', 'dark', 'system']

function savedTheme(): Theme {
  const value = localStorage.getItem('wce-theme')
  return value === 'light' || value === 'dark' || value === 'system'
    ? value
    : 'system'
}

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>(savedTheme)
  const [themeOpen, setThemeOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const applyTheme = () => {
      document.documentElement.classList.toggle(
        'dark',
        theme === 'dark' || (theme === 'system' && media.matches)
      )
    }

    applyTheme()
    localStorage.setItem('wce-theme', theme)

    media.addEventListener('change', applyTheme)
    return () => media.removeEventListener('change', applyTheme)
  }, [theme])

  const renderLinks = () =>
    tabs.map(([to, label]) => (
      <NavLink
        key={to}
        to={to}
        end={to === '/'}
        onClick={() => setMenuOpen(false)}
        className={({ isActive }) =>
          `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
            isActive
              ? 'bg-blue-600/10 text-blue-700 dark:text-blue-400'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
          }`
        }
      >
        {label}
      </NavLink>
    ))

  const buttonClass =
    'rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-white/15 dark:hover:bg-white/[0.06]'

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 text-gray-900 backdrop-blur-xl dark:border-white/10 dark:bg-[#101114]/95 dark:text-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-xl font-bold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          WCE<span className="text-blue-600 dark:text-blue-400">.live</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {renderLinks()}
        </nav>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Theme selector */}
          <div className="relative">
            <button
              type="button"
              className={`${buttonClass} capitalize`}
              aria-expanded={themeOpen}
              aria-label="Select appearance theme"
              onClick={() => setThemeOpen(!themeOpen)}
            >
              {theme} <span className="ml-1 text-xs">▾</span>
            </button>

            {themeOpen && (
              <div className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl dark:border-white/10 dark:bg-[#1B1D22]">
                {themes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm capitalize transition hover:bg-gray-100 dark:hover:bg-white/10"
                    onClick={() => {
                      setTheme(option)
                      setThemeOpen(false)
                    }}
                  >
                    {option}
                    {theme === option && (
                      <span className="text-blue-600 dark:text-blue-400">✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Login */}
          <Link
            to="/login"
            className={`${buttonClass} hidden sm:inline-flex`}
          >
            Login
          </Link>

          {/* Primary CTA */}
          <Link
            to="/submit-experience"
            className="hidden rounded-lg bg-[#2855E8] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:inline-flex"
          >
            Share Experience <span className="ml-2">↗</span>
          </Link>

          {/* Mobile menu */}
          <button
            type="button"
            className={`${buttonClass} lg:hidden`}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => {
              setMenuOpen(!menuOpen)
              setThemeOpen(false)
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-gray-200 px-5 py-4 dark:border-white/10 lg:hidden">
          {renderLinks()}

          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3.5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/[0.06]"
          >
            Login
          </Link>

          <Link
            to="/submit-experience"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-lg bg-[#2855E8] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Share Experience ↗
          </Link>
        </nav>
      )}
    </header>
  )
}
