import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Button, IconButton, Tooltip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, TextField,
  Skeleton, Alert, CircularProgress,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { fetchAllHostels, createHostel, updateHostel, deleteHostel, clearHostelState } from '../../redux/hostel/hostelSlice';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { toast } from 'react-toastify';
import ApartmentIcon from '@mui/icons-material/Apartment';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const schema = yup.object({
  hostelName: yup.string().required('Hostel name is required').max(100),
  location: yup.string().required('Location is required').max(200),
  wardenName: yup.string().required('Warden name is required').max(100),
});

const Hostels = () => {
  const dispatch = useDispatch();
  const { items, loading, error, success } = useSelector((s) => s.hostel);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const isEdit = !!editItem;

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { hostelName: '', location: '', wardenName: '' },
  });

  useEffect(() => { dispatch(fetchAllHostels()); }, [dispatch]);

  useEffect(() => {
    if (success) {
      toast.success(isEdit ? 'Hostel updated!' : 'Hostel created!');
      setFormOpen(false); reset(); setEditItem(null);
      dispatch(clearHostelState());
    }
  }, [success, isEdit, dispatch, reset]);

  const handleOpenCreate = () => { setEditItem(null); reset(); setFormOpen(true); };
  const handleOpenEdit = (hostel) => { setEditItem(hostel); reset(hostel); setFormOpen(true); };
  const onSubmit = (data) => {
    if (isEdit) dispatch(updateHostel({ id: editItem.id, data }));
    else dispatch(createHostel(data));
  };

  return (
    <Box className="fade-in">
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <ApartmentIcon color="primary" sx={{ fontSize: 28 }} />
            <Typography variant="h4" fontWeight={700}>Hostels</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">{items.length} hostels registered</Typography>
        </Box>
        <Button id="hostel-add-btn" variant="contained" startIcon={<AddIcon />} onClick={handleOpenCreate} sx={{ borderRadius: 2 }}>
          Add Hostel
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? <Box sx={{ p: 3 }}>{[1,2,3].map(i => <Skeleton key={i} height={56} sx={{ mb: 0.5 }} />)}</Box>
            : items.length === 0
            ? <Alert severity="info" sx={{ m: 3, borderRadius: 2 }}>No hostels found. Add your first hostel.</Alert>
            : (
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                      <TableCell>#</TableCell>
                      <TableCell>Hostel Name</TableCell>
                      <TableCell>Location</TableCell>
                      <TableCell>Warden</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((h, i) => (
                      <TableRow key={h.id} hover>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell><Typography variant="body2" fontWeight={600}>{h.hostelName}</Typography></TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <LocationOnIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2">{h.location}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{h.wardenName}</TableCell>
                        <TableCell>
                          <Tooltip title="Edit">
                            <IconButton id={`hostel-edit-${h.id}`} size="small" color="primary" onClick={() => handleOpenEdit(h)}>
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton id={`hostel-delete-${h.id}`} size="small" color="error" onClick={() => setDeleteId(h.id)}>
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

      <Dialog open={formOpen} onClose={() => { setFormOpen(false); reset(); }} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={700}>{isEdit ? 'Edit Hostel' : 'Add Hostel'}</DialogTitle>
        <DialogContent dividers>
          <Box component="form" id="hostel-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} sx={{ mt: 0 }}>
              {[{ name: 'hostelName', label: 'Hostel Name' }, { name: 'location', label: 'Location' }, { name: 'wardenName', label: 'Warden Name' }].map(({ name, label }) => (
                <Grid item xs={12} key={name}>
                  <Controller name={name} control={control} render={({ field }) => (
                    <TextField {...field} label={label} fullWidth size="small"
                      error={!!errors[name]} helperText={errors[name]?.message}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                  )} />
                </Grid>
              ))}
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button onClick={() => { setFormOpen(false); reset(); }} variant="outlined">Cancel</Button>
          <Button id="hostel-form-submit" form="hostel-form" type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={20} color="inherit" /> : (isEdit ? 'Update' : 'Create')}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Hostel"
        message="Are you sure you want to delete this hostel?"
        severity="error"
        confirmText="Delete"
        onConfirm={() => { dispatch(deleteHostel(deleteId)).then(() => { toast.success('Hostel deleted!'); dispatch(clearHostelState()); }); setDeleteId(null); }}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default Hostels;
