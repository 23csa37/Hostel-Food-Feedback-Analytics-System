import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import studentApi from '../../api/studentApi';

export const fetchAllStudents = createAsyncThunk('student/fetchAll', async (_, { rejectWithValue }) => {
  try { return await studentApi.getAllStudents(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch students'); }
});
export const fetchStudentById = createAsyncThunk('student/fetchById', async (id, { rejectWithValue }) => {
  try { return await studentApi.getStudentById(id); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch student'); }
});
export const createStudent = createAsyncThunk('student/create', async (data, { rejectWithValue }) => {
  try { return await studentApi.createStudent(data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to create student'); }
});
export const updateStudent = createAsyncThunk('student/update', async ({ id, data }, { rejectWithValue }) => {
  try { return await studentApi.updateStudent(id, data); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to update student'); }
});
export const deleteStudent = createAsyncThunk('student/delete', async (id, { rejectWithValue }) => {
  try { await studentApi.deleteStudent(id); return id; } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to delete student'); }
});

/**
 * Fetches registered Users that do NOT yet have a Student profile.
 * Used to populate the "Select User" dropdown in the Admin → Add Student dialog.
 */
export const fetchUnassignedUsers = createAsyncThunk('student/fetchUnassignedUsers', async (_, { rejectWithValue }) => {
  try { return await studentApi.getUnassignedUsers(); } catch (e) { return rejectWithValue(e.response?.data?.message || 'Failed to fetch users'); }
});

const studentSlice = createSlice({
  name: 'student',
  initialState: {
    items: [],
    currentItem: null,
    loading: false,
    error: null,
    success: false,
    unassignedUsers: [],          // users with no student profile yet
    unassignedUsersLoading: false,
  },
  reducers: {
    clearStudentState: (state) => { state.error = null; state.success = false; state.currentItem = null; },
  },
  extraReducers: (builder) => {
    const pending = (state) => { state.loading = true; state.error = null; state.success = false; };
    const rejected = (state, action) => { state.loading = false; state.error = action.payload; };
    builder
      .addCase(fetchAllStudents.pending, pending)
      .addCase(fetchAllStudents.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchAllStudents.rejected, rejected)
      .addCase(fetchStudentById.pending, pending)
      .addCase(fetchStudentById.fulfilled, (state, action) => { state.loading = false; state.currentItem = action.payload; })
      .addCase(fetchStudentById.rejected, rejected)
      .addCase(createStudent.pending, pending)
      .addCase(createStudent.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.items.push(action.payload);
        if (action.payload && action.payload.userId) {
          state.unassignedUsers = state.unassignedUsers.filter(u => u.id !== action.payload.userId);
        }
      })
      .addCase(createStudent.rejected, rejected)
      .addCase(updateStudent.pending, pending)
      .addCase(updateStudent.fulfilled, (state, action) => {
        state.loading = false; state.success = true;
        const idx = state.items.findIndex(s => s.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateStudent.rejected, rejected)
      .addCase(deleteStudent.pending, pending)
      .addCase(deleteStudent.fulfilled, (state, action) => { state.loading = false; state.success = true; state.items = state.items.filter(s => s.id !== action.payload); })
      .addCase(deleteStudent.rejected, rejected)
      // Unassigned users for the "Select User" dropdown
      .addCase(fetchUnassignedUsers.pending, (state) => { state.unassignedUsersLoading = true; })
      .addCase(fetchUnassignedUsers.fulfilled, (state, action) => { state.unassignedUsersLoading = false; state.unassignedUsers = action.payload; })
      .addCase(fetchUnassignedUsers.rejected, (state) => { state.unassignedUsersLoading = false; });
  },
});

export const { clearStudentState } = studentSlice.actions;
export default studentSlice.reducer;
