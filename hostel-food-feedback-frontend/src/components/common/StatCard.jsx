import React from 'react';
import { Card, CardContent, Box, Typography, Skeleton } from '@mui/material';

const StatCard = ({ title, value, icon, color = 'primary.main', loading = false, subtitle }) => {
  return (
    <Card sx={{
      height: '100%',
      background: (theme) => theme.palette.mode === 'dark'
        ? `linear-gradient(135deg, ${theme.palette.background.paper} 0%, rgba(255,255,255,0.04) 100%)`
        : `linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.9) 100%)`,
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      '&:hover': { transform: 'translateY(-2px)', boxShadow: 4 },
    }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" color="text.secondary" fontWeight={500} mb={1}>
              {title}
            </Typography>
            {loading ? (
              <Skeleton variant="text" width={80} height={48} />
            ) : (
              <Typography variant="h4" fontWeight={700} color="text.primary" lineHeight={1.2}>
                {value ?? '—'}
              </Typography>
            )}
            {subtitle && !loading && (
              <Typography variant="caption" color="text.secondary" mt={0.5}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box sx={{
            width: 52, height: 52, borderRadius: 2,
            bgcolor: `${color}20`, display: 'flex',
            alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            {React.cloneElement(icon, { sx: { color, fontSize: 28 } })}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
