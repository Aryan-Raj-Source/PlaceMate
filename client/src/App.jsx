import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './app/AuthContext.jsx';
import { ThemeProvider } from './app/ThemeContext.jsx';
import Layout from './app/Layout.jsx';
import ProtectedRoute from './app/ProtectedRoute.jsx';
import { HomePage } from './features/home/HomePage.jsx';
import { LoginPage, RegisterPage } from './features/auth/AuthPages.jsx';
import DashboardPage from './features/DashboardPage.jsx';
import { DriveDetailPage, DrivesPage } from './features/DrivesPage.jsx';
import ApplicantPage from './features/ApplicantPage.jsx';
import ProfilePage from './features/ProfilePage.jsx';

function AppRoutes() {
  const { user } = useAuth();
  return <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <HomePage />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/drives" element={<DrivesPage />} />
        <Route path="/drives/:id" element={<DriveDetailPage />} />
        <Route element={<ProtectedRoute roles={['recruiter', 'placement_officer']} />}>
          <Route path="/drives/:id/applicants" element={<ApplicantPage />} />
        </Route>
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>;
}

export default function App() {
  return <ThemeProvider><AuthProvider><AppRoutes /></AuthProvider></ThemeProvider>;
}
