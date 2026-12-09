import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Permission } from './auth/permissions';
import { AuthProvider } from './auth/AuthContext';
import { RequireAuth, RequirePermission } from './auth/RequireAuth';
import Layout from './components/Layout';
import { ToastProvider } from './components/Toast';
import { ThemeProvider } from './theme';
import Announcements from './pages/Announcements';
import Attendance from './pages/Attendance';
import Dashboard from './pages/Dashboard';
import DocumentDetail from './pages/DocumentDetail';
import Documents from './pages/Documents';
import EmployeeDetail from './pages/EmployeeDetail';
import Employees from './pages/Employees';
import Forbidden from './pages/Forbidden';
import Leaves from './pages/Leaves';
import Login from './pages/Login';
import Holidays from './pages/Holidays';
import Notifications from './pages/Notifications';
import Organization from './pages/Organization';
import Overtime from './pages/Overtime';
import Payroll from './pages/Payroll';
import Performance from './pages/Performance';
import Profile from './pages/Profile';
import Reports from './pages/Reports';
import Roles from './pages/Roles';
import Settings from './pages/Settings';
import Users from './pages/Users';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              element={
                <RequireAuth>
                  <Layout />
                </RequireAuth>
              }
            >
              <Route
                path="/"
                element={
                  <RequirePermission permission={Permission.DASHBOARD_VIEW}>
                    <Dashboard />
                  </RequirePermission>
                }
              />
              <Route
                path="/employees"
                element={
                  <RequirePermission permission={Permission.EMPLOYEES_DIRECTORY}>
                    <Employees />
                  </RequirePermission>
                }
              />
              <Route
                path="/employees/:id"
                element={
                  <RequirePermission permission={Permission.EMPLOYEES_VIEW}>
                    <EmployeeDetail />
                  </RequirePermission>
                }
              />
              <Route
                path="/leaves"
                element={
                  <RequirePermission permission={Permission.LEAVES_VIEW}>
                    <Leaves />
                  </RequirePermission>
                }
              />
              <Route
                path="/attendance"
                element={
                  <RequirePermission permission={Permission.ATTENDANCE_VIEW}>
                    <Attendance />
                  </RequirePermission>
                }
              />
              <Route
                path="/payroll"
                element={
                  <RequirePermission permission={Permission.PAYROLL_VIEW}>
                    <Payroll />
                  </RequirePermission>
                }
              />
              <Route
                path="/documents"
                element={
                  <RequirePermission permission={Permission.DOCUMENTS_VIEW}>
                    <Documents />
                  </RequirePermission>
                }
              />
              <Route
                path="/documents/:id"
                element={
                  <RequirePermission permission={Permission.DOCUMENTS_VIEW}>
                    <DocumentDetail />
                  </RequirePermission>
                }
              />
              <Route
                path="/performance"
                element={
                  <RequirePermission permission={Permission.PERFORMANCE_VIEW}>
                    <Performance />
                  </RequirePermission>
                }
              />
              <Route
                path="/organization"
                element={
                  <RequirePermission permission={Permission.ORGANIZATION_VIEW}>
                    <Organization />
                  </RequirePermission>
                }
              />
              <Route
                path="/departments"
                element={
                  <RequirePermission permission={Permission.ORGANIZATION_VIEW}>
                    <Organization />
                  </RequirePermission>
                }
              />
              <Route
                path="/overtime"
                element={
                  <RequirePermission permission={Permission.OVERTIME_VIEW}>
                    <Overtime />
                  </RequirePermission>
                }
              />
              <Route
                path="/holidays"
                element={
                  <RequirePermission permission={Permission.HOLIDAYS_VIEW}>
                    <Holidays />
                  </RequirePermission>
                }
              />
              <Route
                path="/reports"
                element={
                  <RequirePermission permission={Permission.REPORTS_VIEW}>
                    <Reports />
                  </RequirePermission>
                }
              />
              <Route
                path="/users"
                element={
                  <RequirePermission permission={Permission.USERS_WRITE}>
                    <Users />
                  </RequirePermission>
                }
              />
              <Route
                path="/roles"
                element={
                  <RequirePermission permission={Permission.ROLES_VIEW}>
                    <Roles />
                  </RequirePermission>
                }
              />
              <Route path="/profile" element={<Profile />} />
              <Route
                path="/notifications"
                element={
                  <RequirePermission permission={Permission.NOTIFICATIONS_VIEW}>
                    <Notifications />
                  </RequirePermission>
                }
              />
              <Route
                path="/announcements"
                element={
                  <RequirePermission permission={Permission.ANNOUNCEMENTS_VIEW}>
                    <Announcements />
                  </RequirePermission>
                }
              />
              <Route
                path="/settings"
                element={
                  <RequirePermission permission={Permission.SETTINGS_VIEW}>
                    <Settings />
                  </RequirePermission>
                }
              />
              <Route path="/forbidden" element={<Forbidden />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
