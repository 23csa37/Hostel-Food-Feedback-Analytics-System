import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LockIcon from '@mui/icons-material/Lock';

const Unauthorized = () => {
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);

  const goHome = () => {
    if (!user?.roles) { navigate('/login'); return; }
    if (user.roles.includes('ROLE_ADMIN')) navigate('/admin/dashboard');
    else if (user.roles.includes('ROLE_MANAGEMENT')) navigate('/management/dashboard');
    else navigate('/student/dashboard');
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 3,
      background: (theme) => theme.palette.mode === 'dark'
        ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
        : 'linear-gradient(135deg, #fee2e2 0%, #fef3c7 100%)',
      p: 3,
    }}>
      <Box sx={{
        width: 80, height: 80, borderRadius: 4, bgcolor: 'error.main',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <LockIcon sx={{ fontSize: 40, color: 'white' }} />
      </Box>
      <Typography variant="h3" fontWeight={800} textAlign="center">403 — Unauthorized</Typography>
      <Typography variant="body1" color="text.secondary" textAlign="center" maxWidth={480}>
        You don't have permission to access this page. Please contact your administrator if you think this is a mistake.
      </Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button id="unauthorized-back-btn" variant="outlined" onClick={() => navigate(-1)}>Go Back</Button>
        <Button id="unauthorized-home-btn" variant="contained" onClick={goHome}>Go to Dashboard</Button>
      </Box>
    </Box>
  );
};

export default Unauthorized;
