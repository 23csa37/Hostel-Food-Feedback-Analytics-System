import api from './axiosConfig';
import { ENDPOINTS } from '../utils/endpoints';

const menuApi = {
  createMenu: async (menuData) => {
    const response = await api.post(ENDPOINTS.ADMIN.MENUS, menuData);
    return response.data;
  },
  getMenuById: async (id) => {
    const response = await api.get(`${ENDPOINTS.ADMIN.MENUS}/${id}`);
    return response.data;
  },
  getAllMenus: async () => {
    const response = await api.get(ENDPOINTS.ADMIN.MENUS);
    return response.data;
  },
  updateMenu: async (id, menuData) => {
    const response = await api.put(`${ENDPOINTS.ADMIN.MENUS}/${id}`, menuData);
    return response.data;
  },
  deleteMenu: async (id) => {
    const response = await api.delete(`${ENDPOINTS.ADMIN.MENUS}/${id}`);
    return response.data;
  },
  getTodayMenu: async () => {
    const response = await api.get(ENDPOINTS.STUDENT.TODAY_MENU);
    return response.data;
  },
  /**
   * Returns ALL menus accessible by students (uses /api/student/menu/all,
   * NOT the admin endpoint). Used to populate the Select Menu dropdown in
   * the Submit Feedback form.
   */
  getAllMenusForStudent: async () => {
    const response = await api.get(ENDPOINTS.STUDENT.ALL_MENUS);
    return response.data;
  },
};

export default menuApi;
