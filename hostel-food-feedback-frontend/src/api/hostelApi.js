import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const hostelApi = {
  createHostel: async (hostelData) => {
    const response = await api.post(ENDPOINTS.ADMIN.HOSTELS, hostelData);
    return response.data;
  },
  getHostelById: async (id) => {
    const response = await api.get(`${ENDPOINTS.ADMIN.HOSTELS}/${id}`);
    return response.data;
  },
  getAllHostels: async () => {
    const response = await api.get(ENDPOINTS.ADMIN.HOSTELS);
    return response.data;
  },
  updateHostel: async (id, hostelData) => {
    const response = await api.put(`${ENDPOINTS.ADMIN.HOSTELS}/${id}`, hostelData);
    return response.data;
  },
  deleteHostel: async (id) => {
    const response = await api.delete(`${ENDPOINTS.ADMIN.HOSTELS}/${id}`);
    return response.data;
  },
};

export default hostelApi;
