import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const authApi = {
  login: async (credentials) => {
    const response = await api.post(ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  },
  register: async (userData) => {
    const response = await api.post(ENDPOINTS.AUTH.REGISTER, userData);
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get(ENDPOINTS.AUTH.PROFILE);
    return response.data;
  },
};

export default authApi;
