import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const complaintApi = {
  raiseComplaint: async (complaintData) => {
    const response = await api.post(ENDPOINTS.STUDENT.COMPLAINTS, complaintData);
    return response.data;
  },
  getMyComplaints: async () => {
    const response = await api.get(ENDPOINTS.STUDENT.MY_COMPLAINTS);
    return response.data;
  },
  getAllComplaints: async () => {
    const response = await api.get(ENDPOINTS.ADMIN.COMPLAINTS);
    return response.data;
  },
  getComplaintsByStatus: async (status) => {
    const response = await api.get(`${ENDPOINTS.ADMIN.COMPLAINTS}/status/${status}`);
    return response.data;
  },
  updateComplaintStatus: async (id, status) => {
    const response = await api.put(`${ENDPOINTS.ADMIN.COMPLAINTS}/${id}/status`, { status });
    return response.data;
  },
};

export default complaintApi;
