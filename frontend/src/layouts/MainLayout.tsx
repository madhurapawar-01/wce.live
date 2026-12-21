
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F7] text-[#191A1D] transition-colors dark:bg-[#101114] dark:text-white">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 px-5 py-8 dark:border-[#292B32]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold">wce.live</p>

          <p className="text-gray-500 dark:text-gray-400">
            Built for the WCE student community.
          </p>

          <p className="text-gray-400 dark:text-gray-500">
            Walchand College of Engineering, Sangli
          </p>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
