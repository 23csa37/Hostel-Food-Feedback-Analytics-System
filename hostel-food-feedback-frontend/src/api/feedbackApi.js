import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const feedbackApi = {
  submitFeedback: async (feedbackData) => {
    const response = await api.post(ENDPOINTS.STUDENT.FEEDBACK, feedbackData);
    return response.data;
  },
  getMyFeedback: async () => {
    const response = await api.get(ENDPOINTS.STUDENT.MY_FEEDBACK);
    return response.data;
  },
  getAllFeedback: async () => {
    const response = await api.get(ENDPOINTS.ADMIN.FEEDBACK);
    return response.data;
  },
  getFeedbackByMenuId: async (menuId) => {
    const response = await api.get(`${ENDPOINTS.ADMIN.FEEDBACK}/menu/${menuId}`);
    return response.data;
  },
};

export default feedbackApi;
