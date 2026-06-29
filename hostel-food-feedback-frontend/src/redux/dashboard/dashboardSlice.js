import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import dashboardApi from '../../api/dashboardApi';

export const fetchAdminDashboard = createAsyncThunk('dashboard/fetchAdmin', async (_, { rejectWithValue }) => {
  try { return await dashboardApi.getAdminDashboard(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch dashboard'); }
});
export const fetchManagementDashboard = createAsyncThunk('dashboard/fetchManagement', async (_, { rejectWithValue }) => {
  try { return await dashboardApi.getManagementDashboard(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch dashboard'); }
});

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: { data: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; };
    const fulfilled = (state, action) => { state.loading = false; state.data = action.payload; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(fetchAdminDashboard.pending, pending)
      .addCase(fetchAdminDashboard.fulfilled, fulfilled)
      .addCase(fetchAdminDashboard.rejected, rejected)
      .addCase(fetchManagementDashboard.pending, pending)
      .addCase(fetchManagementDashboard.fulfilled, fulfilled)
      .addCase(fetchManagementDashboard.rejected, rejected);
  },
});

export default dashboardSlice.reducer;
