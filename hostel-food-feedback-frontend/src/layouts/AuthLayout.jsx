
import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Container, Paper } from '@mui/material';

const AuthLayout = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (isAuthenticated && user?.roles) {
    if (user.roles.includes('ROLE_ADMIN')) return <Navigate to="/admin/dashboard" replace />;
    if (user.roles.includes('ROLE_MANAGEMENT')) return <Navigate to="/management/dashboard" replace />;
    if (user.roles.includes('ROLE_STUDENT')) return <Navigate to="/student/dashboard" replace />;
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundImage: 'url(/food_background.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      position: 'relative',
      p: 2,
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.45)', // dark overlay to ensure high contrast
        zIndex: 1,
      }
    }}>
      <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 2 }}>
        <Paper
          elevation={6}
          sx={{
            p: { xs: 4, sm: 5 },
            borderRadius: 2,
            bgcolor: 'background.paper',
            boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.3)',
          }}
        >
          <Outlet />
        </Paper>
      </Container>
    </Box>
  );
};

export default AuthLayout;

