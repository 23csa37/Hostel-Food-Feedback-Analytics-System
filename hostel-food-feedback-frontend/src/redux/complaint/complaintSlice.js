import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import complaintApi from '../../api/complaintApi';

export const raiseComplaint = createAsyncThunk('complaint/raise', async (data, { rejectWithValue }) => {
  try { return await complaintApi.raiseComplaint(data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to raise complaint'); }
});
export const fetchMyComplaints = createAsyncThunk('complaint/fetchMy', async (_, { rejectWithValue }) => {
  try { return await complaintApi.getMyComplaints(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch complaints'); }
});
export const fetchAllComplaints = createAsyncThunk('complaint/fetchAll', async (_, { rejectWithValue }) => {
  try { return await complaintApi.getAllComplaints(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch all complaints'); }
});
export const updateComplaintStatus = createAsyncThunk('complaint/updateStatus', async ({ id, status }, { rejectWithValue }) => {
  try { return await complaintApi.updateComplaintStatus(id, status); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to update complaint status'); }
});

const complaintSlice = createSlice({
  name: 'complaint',
  initialState: { items: [], myComplaints: [], loading: false, error: null, success: false },
  reducers: { clearComplaintState: (state) => { state.error = null; state.success = false; } },
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; state.success = false; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(raiseComplaint.pending, pending)
      .addCase(raiseComplaint.fulfilled, (state, action) => { state.loading = false; state.success = true; state.myComplaints.unshift(action.payload); })
      .addCase(raiseComplaint.rejected, rejected)
      .addCase(fetchMyComplaints.pending, pending)
      .addCase(fetchMyComplaints.fulfilled, (state, action) => { state.loading = false; state.myComplaints = action.payload; })
      .addCase(fetchMyComplaints.rejected, rejected)
      .addCase(fetchAllComplaints.pending, pending)
      .addCase(fetchAllComplaints.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchAllComplaints.rejected, rejected)
      .addCase(updateComplaintStatus.pending, pending)
      .addCase(updateComplaintStatus.fulfilled, (state, action) => {
        state.loading = false; state.success = true;
        const idx = state.items.findIndex(c => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateComplaintStatus.rejected, rejected);
  },
});

export const { clearComplaintState } = complaintSlice.actions;
export default complaintSlice.reducer;
