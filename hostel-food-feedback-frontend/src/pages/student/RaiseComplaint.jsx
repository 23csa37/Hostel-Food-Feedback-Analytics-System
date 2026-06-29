import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box, Typography, Card, CardContent, Grid, TextField, Button,
  MenuItem, Select, InputLabel, FormControl, FormHelperText, Alert, CircularProgress,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { raiseComplaint, clearComplaintState } from '../../redux/complaint/complaintSlice';
import { toast } from 'react-toastify';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';

const schema = yup.object({
  title: yup.string().required('Title is required').max(200, 'Max 200 characters'),
  description: yup.string().required('Description is required').max(1000, 'Max 1000 characters'),
  priority: yup.string().required('Priority is required'),
});

const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
const PRIORITY_COLORS = { LOW: '#10b981', MEDIUM: '#f59e0b', HIGH: '#ef4444', CRITICAL: '#7f1d1d' };

const RaiseComplaint = () => {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((s) => s.complaint);

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { title: '', description: '', priority: '' },
  });

  useEffect(() => {
    if (success) {
      toast.success('Complaint raised successfully!');
      reset();
      dispatch(clearComplaintState());
    }
  }, [success, reset, dispatch]);

  useEffect(() => () => dispatch(clearComplaintState()), [dispatch]);

  const onSubmit = (data) => dispatch(raiseComplaint(data));

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <ReportProblemIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Raise Complaint</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Submit a complaint about food quality or hostel services</Typography>
      </Box>

      <Card sx={{ maxWidth: 680 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Controller name="title" control={control} render={({ field }) => (
                  <TextField {...field} id="complaint-title" label="Complaint Title" fullWidth
                    error={!!errors.title} helperText={errors.title?.message}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                )} />
              </Grid>

              <Grid item xs={12}>
                <Controller name="priority" control={control} render={({ field }) => (
                  <FormControl fullWidth error={!!errors.priority}>
                    <InputLabel id="complaint-priority-label">Priority</InputLabel>
                    <Select {...field} id="complaint-priority" labelId="complaint-priority-label" label="Priority" sx={{ borderRadius: 2 }}>
                      {PRIORITIES.map((p) => (
                        <MenuItem key={p} value={p}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: PRIORITY_COLORS[p] }} />
                            {p}
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.priority && <FormHelperText>{errors.priority.message}</FormHelperText>}
                  </FormControl>
                )} />
              </Grid>

              <Grid item xs={12}>
                <Controller name="description" control={control} render={({ field }) => (
                  <TextField {...field} id="complaint-description" label="Description" multiline rows={5} fullWidth
                    error={!!errors.description} helperText={errors.description?.message}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                )} />
              </Grid>

              <Grid item xs={12}>
                <Button id="complaint-submit-btn" type="submit" variant="contained" size="large"
                  disabled={loading} sx={{ py: 1.5, px: 4, borderRadius: 2, fontWeight: 700 }}>
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Raise Complaint'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RaiseComplaint;
