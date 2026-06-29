import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import reportApi from '../../api/reportApi';

export const fetchAdminReports = createAsyncThunk('report/fetchAdmin', async (_, { rejectWithValue }) => {
  try { return await reportApi.getAdminReports(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch reports'); }
});
export const fetchManagementReports = createAsyncThunk('report/fetchManagement', async (_, { rejectWithValue }) => {
  try { return await reportApi.getManagementReports(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch reports'); }
});

const reportSlice = createSlice({
  name: 'report',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(fetchAdminReports.pending, pending)
      .addCase(fetchAdminReports.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchAdminReports.rejected, rejected)
      .addCase(fetchManagementReports.pending, pending)
      .addCase(fetchManagementReports.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchManagementReports.rejected, rejected);
  },
});

export default reportSlice.reducer;
