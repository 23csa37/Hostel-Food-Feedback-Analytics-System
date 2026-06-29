import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import menuApi from '../../api/menuApi';

export const fetchAllMenus = createAsyncThunk('menu/fetchAll', async (_, { rejectWithValue }) => {
  try { return await menuApi.getAllMenus(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch menus'); }
});
export const fetchTodayMenu = createAsyncThunk('menu/fetchToday', async (_, { rejectWithValue }) => {
  try { return await menuApi.getTodayMenu(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch today menu'); }
});
/**
 * Fetches all menus via the student-accessible endpoint (/api/student/menu/all).
 * Used by SubmitFeedback so that ROLE_STUDENT can load the menu dropdown
 * without hitting the admin-only endpoint.
 */
export const fetchAllMenusForStudent = createAsyncThunk('menu/fetchAllForStudent', async (_, { rejectWithValue }) => {
  try { return await menuApi.getAllMenusForStudent(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch menus'); }
});
export const createMenu = createAsyncThunk('menu/create', async (data, { rejectWithValue }) => {
  try { return await menuApi.createMenu(data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to create menu'); }
});
export const updateMenu = createAsyncThunk('menu/update', async ({ id, data }, { rejectWithValue }) => {
  try { return await menuApi.updateMenu(id, data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to update menu'); }
});
export const deleteMenu = createAsyncThunk('menu/delete', async (id, { rejectWithValue }) => {
  try { await menuApi.deleteMenu(id); return id; } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to delete menu'); }
});

const menuSlice = createSlice({
  name: 'menu',
  initialState: { items: [], todayMenus: [], loading: false, error: null, success: false },
  reducers: { clearMenuState: (state) => { state.error = null; state.success = false; } },
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; state.success = false; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(fetchAllMenus.pending, pending)
      .addCase(fetchAllMenus.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchAllMenus.rejected, rejected)
      .addCase(fetchTodayMenu.pending, pending)
      .addCase(fetchTodayMenu.fulfilled, (state, action) => { state.loading = false; state.todayMenus = action.payload; })
      .addCase(fetchTodayMenu.rejected, rejected)
      .addCase(fetchAllMenusForStudent.pending, pending)
      .addCase(fetchAllMenusForStudent.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchAllMenusForStudent.rejected, rejected)
      .addCase(createMenu.pending, pending)
      .addCase(createMenu.fulfilled, (state, action) => { state.loading = false; state.success = true; state.items.push(action.payload); })
      .addCase(createMenu.rejected, rejected)
      .addCase(updateMenu.pending, pending)
      .addCase(updateMenu.fulfilled, (state, action) => {
        state.loading = false; state.success = true;
        const idx = state.items.findIndex(m => m.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateMenu.rejected, rejected)
      .addCase(deleteMenu.pending, pending)
      .addCase(deleteMenu.fulfilled, (state, action) => { state.loading = false; state.success = true; state.items = state.items.filter(m => m.id !== action.payload); })
      .addCase(deleteMenu.rejected, rejected);
  },
});

export const { clearMenuState } = menuSlice.actions;
export default menuSlice.reducer;
