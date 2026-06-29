import React from 'react';
import { Box, CircularProgress } from '@mui/material';

const Loader = ({ fullScreen = false, size = 48 }) => {
  if (fullScreen) {
    return (
      <Box
        sx={{
          position: 'fixed', inset: 0, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          bgcolor: 'background.default', zIndex: 9999,
        }}
      >
        <CircularProgress size={size} thickness={4} />
      </Box>
    );
  }
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 6 }}>
      <CircularProgress size={size} thickness={4} />
    </Box>
  );
};

export default Loader;
