import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { ProjectsPage } from './pages/projects/ProjectsPage';
import { MainLayout } from './components/common/MainLayout';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { NotificationContainer } from './components/common/NotificationContainer';
import { useAuthStore } from './stores/authStore';
import { useUIStore } from './stores/uiStore';

function App() {
  const { initializeAuth } = useAuthStore();
  const { theme } = useUIStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <NotificationContainer />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="tickets" element={<div className="text-gray-900 dark:text-white">Tickets Page - Coming Soon</div>} />
          <Route path="team" element={<div className="text-gray-900 dark:text-white">Team Page - Coming Soon</div>} />
          <Route path="reports" element={<div className="text-gray-900 dark:text-white">Reports Page - Coming Soon</div>} />
          <Route path="settings" element={<div className="text-gray-900 dark:text-white">Settings Page - Coming Soon</div>} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
