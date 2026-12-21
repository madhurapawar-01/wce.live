
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import CompanyProfilePage from './pages/CompanyProfilePage'
import MainLayout from './layouts/MainLayout'
import CompaniesPage from './pages/CompaniesPage'
import ExperiencesPage from './pages/ExperiencesPage'
import NotFoundPage from './pages/NotFoundPage'
import AuthPage from './pages/AuthPage'
import SubmitExperiencePage from './pages/SubmitExperiencePage'
import ComingSoonPage from './pages/ComingSoonPage'
import ProtectedRoute from './components/ProtectedRoute'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminCompaniesPage from './pages/AdminCompaniesPage'

import AdminPlacementsPage from './pages/AdminPlacementsPage'
import PlacementsPage from './pages/PlacementsPage'
import AdminModerationPage from './pages/AdminModerationPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/companies/:id" element={<CompanyProfilePage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/tales" element={<ComingSoonPage title="Tales" />} />
          <Route path="/placements" element={<PlacementsPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/submit-experience" element={<SubmitExperiencePage />} />

          <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
<Route path="/admin/companies" element={<AdminCompaniesPage />} />
           <Route path="/admin/placements" element={<AdminPlacementsPage />} />
           <Route path="/admin/moderation" element={<AdminModerationPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
