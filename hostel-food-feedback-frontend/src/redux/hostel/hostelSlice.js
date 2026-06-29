import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import hostelApi from '../../api/hostelApi';

export const fetchAllHostels = createAsyncThunk('hostel/fetchAll', async (_, { rejectWithValue }) => {
  try { return await hostelApi.getAllHostels(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch hostels'); }
});
export const createHostel = createAsyncThunk('hostel/create', async (data, { rejectWithValue }) => {
  try { return await hostelApi.createHostel(data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to create hostel'); }
});
export const updateHostel = createAsyncThunk('hostel/update', async ({ id, data }, { rejectWithValue }) => {
  try { return await hostelApi.updateHostel(id, data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to update hostel'); }
});
export const deleteHostel = createAsyncThunk('hostel/delete', async (id, { rejectWithValue }) => {
  try { await hostelApi.deleteHostel(id); return id; } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to delete hostel'); }
});

const hostelSlice = createSlice({
  name: 'hostel',
  initialState: { items: [], loading: false, error: null, success: false },
  reducers: { clearHostelState: (state) => { state.error = null; state.success = false; } },
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; state.success = false; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(fetchAllHostels.pending, pending)
      .addCase(fetchAllHostels.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchAllHostels.rejected, rejected)
      .addCase(createHostel.pending, pending)
      .addCase(createHostel.fulfilled, (state, action) => { state.loading = false; state.success = true; state.items.push(action.payload); })
      .addCase(createHostel.rejected, rejected)
      .addCase(updateHostel.pending, pending)
      .addCase(updateHostel.fulfilled, (state, action) => {
        state.loading = false; state.success = true;
        const idx = state.items.findIndex(h => h.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateHostel.rejected, rejected)
      .addCase(deleteHostel.pending, pending)
      .addCase(deleteHostel.fulfilled, (state, action) => { state.loading = false; state.success = true; state.items = state.items.filter(h => h.id !== action.payload); })
      .addCase(deleteHostel.rejected, rejected);
  },
});

export const { clearHostelState } = hostelSlice.actions;
export default hostelSlice.reducer;
