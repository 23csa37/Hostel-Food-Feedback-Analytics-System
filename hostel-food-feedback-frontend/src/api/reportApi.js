import api from './axiosConfig';

const reportApi = {
  getAdminReports: async () => {
    const response = await api.get('/api/admin/reports');
    return response.data;
  },
  downloadAdminReport: (type, format = 'pdf') => {
    return `/api/admin/reports/download/${type}?format=${format}`;
  },
  getManagementReports: async () => {
    const response = await api.get('/api/management/reports');
    return response.data;
  },
  downloadManagementReport: (type, format = 'pdf') => {
    return `/api/management/reports/download/${type}?format=${format}`;
  },
  downloadReportWithToken: async (url) => {
    const token = localStorage.getItem('token');
    const response = await api.get(url, {
      responseType: 'blob',
      headers: { Authorization: `Bearer ${token}` },
    });
    return response;
  },
};

export default reportApi;
