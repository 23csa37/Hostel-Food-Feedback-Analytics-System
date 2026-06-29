import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const dashboardApi = {
  getAdminDashboard: async () => {
    const response = await api.get(ENDPOINTS.ADMIN.DASHBOARD);
    return response.data;
  },
  getManagementDashboard: async () => {
    const response = await api.get(ENDPOINTS.MANAGEMENT.DASHBOARD);
    return response.data;
  },
};

export default dashboardApi;
