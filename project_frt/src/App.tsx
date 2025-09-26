import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Protected Route component
function ProtectedRoute({ children, requiredRole }: { children: React.ReactNode; requiredRole?: string }) {
  const { state } = useAuth();
  
  if (!state.user) {
    return <Navigate to="/auth/login" replace />;
  }
  
  if (requiredRole && state.user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

// Placeholder components for dashboards
function HospitalDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          Hospital Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Dashboard coming soon...
        </p>
      </div>
    </div>
  );
}

function AmbulanceDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          Ambulance Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Dashboard coming soon...
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <AuthProvider>
        <DataProvider>
          <Router>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/auth/login" element={<LoginPage />} />
              <Route path="/auth/register" element={<RegisterPage />} />
              <Route
                path="/hospital"
                element={
                  <ProtectedRoute requiredRole="hospital">
                    <HospitalDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/ambulance"
                element={
                  <ProtectedRoute requiredRole="ambulance">
                    <AmbulanceDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </DataProvider>
      </AuthProvider>
    </div>
  );
}

export default App;