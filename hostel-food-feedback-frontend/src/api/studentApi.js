import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const studentApi = {
  createStudent: async (studentData) => {
    const response = await api.post(ENDPOINTS.ADMIN.STUDENTS, studentData);
    return response.data;
  },
  getStudentById: async (id) => {
    const response = await api.get(`${ENDPOINTS.ADMIN.STUDENTS}/${id}`);
    return response.data;
  },
  getAllStudents: async () => {
    const response = await api.get(ENDPOINTS.ADMIN.STUDENTS);
    return response.data;
  },
  updateStudent: async (id, studentData) => {
    const response = await api.put(`${ENDPOINTS.ADMIN.STUDENTS}/${id}`, studentData);
    return response.data;
  },
  deleteStudent: async (id) => {
    const response = await api.delete(`${ENDPOINTS.ADMIN.STUDENTS}/${id}`);
    return response.data;
  },
  /**
   * Returns users that do NOT yet have a Student profile.
   * Used to populate the "Select User" dropdown in the Admin → Add Student form.
   */
  getUnassignedUsers: async () => {
    const response = await api.get(ENDPOINTS.ADMIN.USERS);
    return response.data;
  },
};

export default studentApi;
