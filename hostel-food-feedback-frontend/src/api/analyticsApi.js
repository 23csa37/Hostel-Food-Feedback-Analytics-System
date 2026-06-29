import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const analyticsApi = {
  // Admin analytics
  getAdminQualityAnalytics: async () => {
    const response = await api.get('/api/admin/analytics/quality');
    return response.data;
  },
  getAdminComplaintAnalytics: async () => {
    const response = await api.get('/api/admin/analytics/complaints');
    return response.data;
  },
  getAdminTrendAnalytics: async () => {
    const response = await api.get('/api/admin/analytics/trends');
    return response.data;
  },
  // Management analytics
  getManagementQualityAnalytics: async () => {
    const response = await api.get(ENDPOINTS.MANAGEMENT.ANALYTICS.QUALITY);
    return response.data;
  },
  getManagementComplaintAnalytics: async () => {
    const response = await api.get(ENDPOINTS.MANAGEMENT.ANALYTICS.COMPLAINTS);
    return response.data;
  },
  getManagementTrendAnalytics: async () => {
    const response = await api.get(ENDPOINTS.MANAGEMENT.ANALYTICS.TRENDS);
    return response.data;
  },
};

export default analyticsApi;
