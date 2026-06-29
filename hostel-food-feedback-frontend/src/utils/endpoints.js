export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    REFRESH_TOKEN: '/api/auth/refresh-token',
    PROFILE: '/api/auth/profile',
  },
  STUDENT: {
    FEEDBACK: '/api/student/feedback',
    MY_FEEDBACK: '/api/student/feedback/my',
    COMPLAINTS: '/api/student/complaints',
    MY_COMPLAINTS: '/api/student/complaints/my',
    TODAY_MENU: '/api/student/menu/today',
    ALL_MENUS: '/api/student/menu/all',
  },
  ADMIN: {
    STUDENTS: '/api/admin/students',
    USERS: '/api/admin/users',
    HOSTELS: '/api/admin/hostels',
    MENUS: '/api/admin/menus',
    FEEDBACK: '/api/admin/feedback',
    COMPLAINTS: '/api/admin/complaints',
    REPORTS: '/api/admin/reports',
    DASHBOARD: '/api/admin/dashboard',
  },
  MANAGEMENT: {
    DASHBOARD: '/api/management/dashboard',
    ANALYTICS: {
      QUALITY: '/api/management/analytics/quality',
      COMPLAINTS: '/api/management/analytics/complaints',
      TRENDS: '/api/management/analytics/trends',
    },
    REPORTS: '/api/management/reports',
  },
};
