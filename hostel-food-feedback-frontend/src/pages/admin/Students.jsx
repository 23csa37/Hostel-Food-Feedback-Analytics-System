import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Button, IconButton, Tooltip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, TextField,
  FormControl, InputLabel, Select, MenuItem, FormHelperText, Skeleton, Alert, Chip,
  CircularProgress,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  fetchAllStudents, createStudent, updateStudent, deleteStudent, clearStudentState,
  fetchUnassignedUsers,
} from '../../redux/student/studentSlice';
import { fetchAllHostels } from '../../redux/hostel/hostelSlice';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import SearchBar from '../../components/common/SearchBar';
import { toast } from 'react-toastify';
import PeopleIcon from '@mui/icons-material/People';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

// Validation schema — no username/password; userId is required only on create
const schema = yup.object({
  registerNumber: yup.string().required('Required').max(50),
  name: yup.string().required('Required').max(100),
  email: yup.string().required('Required').email('Invalid email'),
  phone: yup.string().required('Required').matches(/^\+?[0-9]{10,15}$/, 'Invalid phone'),
  roomNumber: yup.string().required('Required').max(20),
  yearOfStudy: yup.number().min(1).max(5).required('Required').typeError('Must be a number'),
  department: yup.string().required('Required').max(100),
  hostelId: yup.number().required('Required').typeError('Select a hostel'),
  userId: yup.number().when('$isEdit', {
    is: false,
    then: (s) => s.required('Select a user').typeError('Select a user'),
    otherwise: (s) => s.optional().nullable(),
  }),
});

const Students = () => {
  const dispatch = useDispatch();
  const { items, loading, error, success, unassignedUsers, unassignedUsersLoading } = useSelector((s) => s.student);
  const { items: hostels } = useSelector((s) => s.hostel);
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const isEdit = !!editItem;

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    context: { isEdit },
    defaultValues: {
      registerNumber: '', name: '', email: '', phone: '',
      roomNumber: '', yearOfStudy: '', department: '',
      hostelId: '', userId: '',
    },
  });

  useEffect(() => {
    dispatch(fetchAllStudents());
    dispatch(fetchAllHostels());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      toast.success(isEdit ? 'Student updated!' : 'Student created!');
      setFormOpen(false); reset(); setEditItem(null);
      dispatch(clearStudentState());
    }
  }, [success, isEdit, dispatch, reset]);

  const filtered = items.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.registerNumber?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenCreate = () => {
    setEditItem(null);
    reset({
      registerNumber: '', name: '', email: '', phone: '',
      roomNumber: '', yearOfStudy: '', department: '',
      hostelId: '', userId: '',
    });
    // Load unassigned users fresh every time the dialog opens
    dispatch(fetchUnassignedUsers());
    setFormOpen(true);
  };

  const handleOpenEdit = (student) => {
    setEditItem(student);
    reset({
      ...student,
      hostelId: student.hostelId || '',
      userId: student.userId || '',  // keep existing userId (read-only in edit mode)
    });
    setFormOpen(true);
  };

  const onSubmit = (data) => {
    if (isEdit) {
      // On update, never change the linked user — strip userId from payload
      const { userId, ...updateData } = data;
      dispatch(updateStudent({ id: editItem.id, data: updateData }));
    } else {
      dispatch(createStudent(data));
    }
  };

  return (
    <Box className="fade-in">
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <PeopleIcon color="primary" sx={{ fontSize: 28 }} />
            <Typography variant="h4" fontWeight={700}>Students</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">{items.length} total students</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search students..." />
          <Button id="student-add-btn" variant="contained" startIcon={<AddIcon />} onClick={handleOpenCreate} sx={{ borderRadius: 2 }}>
            Add Student
          </Button>
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? <Box sx={{ p: 3 }}>{[1,2,3,4,5].map(i => <Skeleton key={i} height={56} sx={{ mb: 0.5 }} />)}</Box>
            : filtered.length === 0
            ? <Alert severity="info" sx={{ m: 3, borderRadius: 2 }}>No students found.</Alert>
            : (
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                      <TableCell>#</TableCell>
                      <TableCell>Reg. No</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Phone</TableCell>
                      <TableCell>Room</TableCell>
                      <TableCell>Hostel</TableCell>
                      <TableCell>Year</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filtered.map((s, i) => (
                      <TableRow key={s.id} hover>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell><Chip label={s.registerNumber} size="small" variant="outlined" /></TableCell>
                        <TableCell><Typography variant="body2" fontWeight={500}>{s.name}</Typography></TableCell>
                        <TableCell><Typography variant="body2">{s.email}</Typography></TableCell>
                        <TableCell>{s.phone}</TableCell>
                        <TableCell>{s.roomNumber}</TableCell>
                        <TableCell>{s.hostelName}</TableCell>
                        <TableCell>{s.yearOfStudy}</TableCell>
                        <TableCell>
                          <Tooltip title="Edit">
                            <IconButton id={`student-edit-${s.id}`} size="small" color="primary" onClick={() => handleOpenEdit(s)}>
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton id={`student-delete-${s.id}`} size="small" color="error" onClick={() => setDeleteId(s.id)}>
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
        </CardContent>
      </Card>

      {/* Form Dialog */}
      <Dialog open={formOpen} onClose={() => { setFormOpen(false); reset(); }} maxWidth="md" fullWidth>
        <DialogTitle fontWeight={700}>{isEdit ? 'Edit Student' : 'Add New Student'}</DialogTitle>
        <DialogContent dividers>
          <Box component="form" id="student-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} sx={{ mt: 0 }}>
              {[
                { name: 'registerNumber', label: 'Register Number' },
                { name: 'name', label: 'Full Name' },
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'phone', label: 'Phone' },
                { name: 'roomNumber', label: 'Room Number' },
                { name: 'yearOfStudy', label: 'Year of Study', type: 'number' },
                { name: 'department', label: 'Department' },
              ].map(({ name, label, type = 'text' }) => (
                <Grid item xs={12} sm={6} key={name}>
                  <Controller name={name} control={control} render={({ field }) => (
                    <TextField {...field} label={label} type={type} fullWidth size="small"
                      error={!!errors[name]} helperText={errors[name]?.message}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                  )} />
                </Grid>
              ))}

              {/* Hostel selector */}
              <Grid item xs={12} sm={6}>
                <Controller name="hostelId" control={control} render={({ field }) => (
                  <FormControl fullWidth size="small" error={!!errors.hostelId}>
                    <InputLabel>Hostel</InputLabel>
                    <Select {...field} label="Hostel" sx={{ borderRadius: 2 }}>
                      {hostels.map((h) => <MenuItem key={h.id} value={h.id}>{h.hostelName}</MenuItem>)}
                    </Select>
                    {errors.hostelId && <FormHelperText>{errors.hostelId.message}</FormHelperText>}
                  </FormControl>
                )} />
              </Grid>

              {/* User selector — only shown on create; on edit the link cannot be changed */}
              {!isEdit && (
                <Grid item xs={12} sm={6}>
                  <Controller name="userId" control={control} render={({ field }) => (
                    <FormControl fullWidth size="small" error={!!errors.userId}>
                      <InputLabel>Select User</InputLabel>
                      <Select
                        {...field}
                        label="Select User"
                        sx={{ borderRadius: 2 }}
                        disabled={unassignedUsersLoading}
                        startAdornment={unassignedUsersLoading ? <CircularProgress size={16} sx={{ mr: 1 }} /> : null}
                      >
                        {unassignedUsers.length === 0 && !unassignedUsersLoading && (
                          <MenuItem disabled value="">No unlinked users available</MenuItem>
                        )}
                        {unassignedUsers.map((u) => (
                          <MenuItem key={u.id} value={u.id}>
                            {u.username} — {u.email}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.userId && <FormHelperText>{errors.userId.message}</FormHelperText>}
                      <FormHelperText>
                        Only registered users without a student profile are listed.
                      </FormHelperText>
                    </FormControl>
                  )} />
                </Grid>
              )}
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button onClick={() => { setFormOpen(false); reset(); }} variant="outlined">Cancel</Button>
          <Button id="student-form-submit" form="student-form" type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={20} color="inherit" /> : (isEdit ? 'Update' : 'Create')}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={!!deleteId}
        title="Delete Student"
        message="Are you sure you want to delete this student? This action cannot be undone."
        severity="error"
        confirmText="Delete"
        onConfirm={() => { dispatch(deleteStudent(deleteId)).then(() => { toast.success('Student deleted!'); dispatch(clearStudentState()); }); setDeleteId(null); }}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default Students;
