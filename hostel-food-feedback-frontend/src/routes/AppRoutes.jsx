import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { ROLES } from '../utils/roles';
import Loader from '../components/common/Loader';

// Auth
const Login = lazy(() => import('../pages/auth/Login'));
const Register = lazy(() => import('../pages/auth/Register'));

// Layouts
const AuthLayout = lazy(() => import('../layouts/AuthLayout'));
const StudentLayout = lazy(() => import('../layouts/StudentLayout'));
const AdminLayout = lazy(() => import('../layouts/AdminLayout'));
const ManagementLayout = lazy(() => import('../layouts/ManagementLayout'));

// Student pages
const StudentDashboard = lazy(() => import('../pages/student/Dashboard'));
const MenuView = lazy(() => import('../pages/student/MenuView'));
const SubmitFeedback = lazy(() => import('../pages/student/SubmitFeedback'));
const MyFeedbacks = lazy(() => import('../pages/student/MyFeedbacks'));
const RaiseComplaint = lazy(() => import('../pages/student/RaiseComplaint'));
const MyComplaints = lazy(() => import('../pages/student/MyComplaints'));
const Profile = lazy(() => import('../pages/student/Profile'));

// Admin pages
const AdminDashboard = lazy(() => import('../pages/admin/Dashboard'));
const Students = lazy(() => import('../pages/admin/Students'));
const Hostels = lazy(() => import('../pages/admin/Hostels'));
const Menus = lazy(() => import('../pages/admin/Menus'));
const Feedbacks = lazy(() => import('../pages/admin/Feedbacks'));
const AdminComplaints = lazy(() => import('../pages/admin/Complaints'));
const AdminReports = lazy(() => import('../pages/admin/Reports'));

// Management pages
const AnalyticsDashboard = lazy(() => import('../pages/management/AnalyticsDashboard'));
const FoodQualityAnalytics = lazy(() => import('../pages/management/FoodQualityAnalytics'));
const ComplaintAnalytics = lazy(() => import('../pages/management/ComplaintAnalytics'));
const TrendAnalysis = lazy(() => import('../pages/management/TrendAnalysis'));
const ManagementReports = lazy(() => import('../pages/management/Reports'));

// Shared
const Unauthorized = lazy(() => import('../pages/shared/Unauthorized'));
const NotFound = lazy(() => import('../components/common/NotFound'));

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader fullScreen />}>
        <Routes>
          {/* Public Auth routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Student protected routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
            <Route element={<StudentLayout />}>
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/student/menu" element={<MenuView />} />
              <Route path="/student/feedback/submit" element={<SubmitFeedback />} />
              <Route path="/student/feedback/my" element={<MyFeedbacks />} />
              <Route path="/student/complaints/raise" element={<RaiseComplaint />} />
              <Route path="/student/complaints/my" element={<MyComplaints />} />
              <Route path="/student/profile" element={<Profile />} />
            </Route>
          </Route>

          {/* Admin protected routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/students" element={<Students />} />
              <Route path="/admin/hostels" element={<Hostels />} />
              <Route path="/admin/menus" element={<Menus />} />
              <Route path="/admin/feedback" element={<Feedbacks />} />
              <Route path="/admin/complaints" element={<AdminComplaints />} />
              <Route path="/admin/reports" element={<AdminReports />} />
            </Route>
          </Route>

          {/* Management protected routes */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.MANAGEMENT]} />}>
            <Route element={<ManagementLayout />}>
              <Route path="/management/dashboard" element={<AnalyticsDashboard />} />
              <Route path="/management/analytics/quality" element={<FoodQualityAnalytics />} />
              <Route path="/management/analytics/complaints" element={<ComplaintAnalytics />} />
              <Route path="/management/analytics/trends" element={<TrendAnalysis />} />
              <Route path="/management/reports" element={<ManagementReports />} />
            </Route>
          </Route>

          {/* Shared routes */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
