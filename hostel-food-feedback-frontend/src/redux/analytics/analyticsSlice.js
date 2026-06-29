import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import analyticsApi from '../../api/analyticsApi';

export const fetchQualityAnalytics = createAsyncThunk('analytics/fetchQuality', async (role = 'management', { rejectWithValue }) => {
  try {
    return role === 'admin'
      ? await analyticsApi.getAdminQualityAnalytics()
      : await analyticsApi.getManagementQualityAnalytics();
  } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch quality analytics'); }
});
export const fetchComplaintAnalytics = createAsyncThunk('analytics/fetchComplaints', async (role = 'management', { rejectWithValue }) => {
  try {
    return role === 'admin'
      ? await analyticsApi.getAdminComplaintAnalytics()
      : await analyticsApi.getManagementComplaintAnalytics();
  } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch complaint analytics'); }
});
export const fetchTrendAnalytics = createAsyncThunk('analytics/fetchTrends', async (role = 'management', { rejectWithValue }) => {
  try {
    return role === 'admin'
      ? await analyticsApi.getAdminTrendAnalytics()
      : await analyticsApi.getManagementTrendAnalytics();
  } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch trend analytics'); }
});

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: { quality: null, complaints: null, trends: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(fetchQualityAnalytics.pending, pending)
      .addCase(fetchQualityAnalytics.fulfilled, (state, action) => { state.loading = false; state.quality = action.payload; })
      .addCase(fetchQualityAnalytics.rejected, rejected)
      .addCase(fetchComplaintAnalytics.pending, pending)
      .addCase(fetchComplaintAnalytics.fulfilled, (state, action) => { state.loading = false; state.complaints = action.payload; })
      .addCase(fetchComplaintAnalytics.rejected, rejected)
      .addCase(fetchTrendAnalytics.pending, pending)
      .addCase(fetchTrendAnalytics.fulfilled, (state, action) => { state.loading = false; state.trends = action.payload; })
      .addCase(fetchTrendAnalytics.rejected, rejected);
  },
});

export default analyticsSlice.reducer;
