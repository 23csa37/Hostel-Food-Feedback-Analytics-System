import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import feedbackApi from '../../api/feedbackApi';

export const submitFeedback = createAsyncThunk('feedback/submit', async (data, { rejectWithValue }) => {
  try { return await feedbackApi.submitFeedback(data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to submit feedback'); }
});
export const fetchMyFeedback = createAsyncThunk('feedback/fetchMy', async (_, { rejectWithValue }) => {
  try { return await feedbackApi.getMyFeedback(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch feedback'); }
});
export const fetchAllFeedback = createAsyncThunk('feedback/fetchAll', async (_, { rejectWithValue }) => {
  try { return await feedbackApi.getAllFeedback(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch all feedback'); }
});

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState: { items: [], myFeedbacks: [], loading: false, error: null, success: false },
  reducers: { clearFeedbackState: (state) => { state.error = null; state.success = false; } },
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; state.success = false; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(submitFeedback.pending, pending)
      .addCase(submitFeedback.fulfilled, (state, action) => { state.loading = false; state.success = true; state.myFeedbacks.unshift(action.payload); })
      .addCase(submitFeedback.rejected, rejected)
      .addCase(fetchMyFeedback.pending, pending)
      .addCase(fetchMyFeedback.fulfilled, (state, action) => { state.loading = false; state.myFeedbacks = action.payload; })
      .addCase(fetchMyFeedback.rejected, rejected)
      .addCase(fetchAllFeedback.pending, pending)
      .addCase(fetchAllFeedback.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchAllFeedback.rejected, rejected);
  },
});

export const { clearFeedbackState } = feedbackSlice.actions;
export default feedbackSlice.reducer;
