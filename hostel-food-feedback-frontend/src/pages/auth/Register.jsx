import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box, Typography, TextField, Button, Link, Alert, CircularProgress,
  MenuItem, Select, InputLabel, FormControl, FormHelperText,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError, clearRegisterSuccess } from '../../redux/auth/authSlice';
import { toast } from 'react-toastify';
import HowToRegIcon from '@mui/icons-material/HowToReg';

const schema = yup.object({
  username: yup.string().required('Username is required').min(3, 'Must be at least 3 characters').max(50),
  email: yup.string().required('Email is required').email('Invalid email format'),
  password: yup.string().required('Password is required').min(6, 'Must be at least 6 characters').max(100),
 
});

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, registerSuccess } = useSelector((state) => state.auth);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { username: '', email: '', password: ''},
  });

  useEffect(() => {
    if (registerSuccess) {
      toast.success('Registration successful! Please log in.');
      dispatch(clearRegisterSuccess());
      navigate('/login');
    }
  }, [registerSuccess, dispatch, navigate]);

  useEffect(() => () => dispatch(clearError()), [dispatch]);

  const onSubmit = (data) => {
    dispatch(registerUser({ username: data.username, email: data.email, password: data.password }));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
        <Box sx={{ width: 56, height: 56, borderRadius: 3, bgcolor: 'secondary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <HowToRegIcon sx={{ color: 'white', fontSize: 28 }} />
        </Box>
        <Typography variant="h4" fontWeight={800} color="text.primary" textAlign="center">Create Account</Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5} textAlign="center">
          Register for Hostel Food Feedback System
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Controller name="username" control={control} render={({ field }) => (
          <TextField {...field} id="register-username" label="Username" fullWidth margin="normal"
            error={!!errors.username} helperText={errors.username?.message}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
        )} />
        <Controller name="email" control={control} render={({ field }) => (
          <TextField {...field} id="register-email" label="Email" type="email" fullWidth margin="normal"
            error={!!errors.email} helperText={errors.email?.message}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
        )} />
        <Controller name="password" control={control} render={({ field }) => (
          <TextField {...field} id="register-password" label="Password" type="password" fullWidth margin="normal"
            error={!!errors.password} helperText={errors.password?.message}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
        )} />

        <Button id="register-submit-btn" type="submit" fullWidth variant="contained" size="large"
          disabled={loading} sx={{ mt: 3, mb: 2, py: 1.5, borderRadius: 2, fontWeight: 700 }}>
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
        </Button>

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Already have an account?{' '}
            <Link component={RouterLink} to="/login" fontWeight={600}>Sign In</Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Register;
