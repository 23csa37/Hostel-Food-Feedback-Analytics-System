import React, { useEffect } from 'react';
import { Box, Grid, Typography, Card, CardContent, Alert, Skeleton, LinearProgress } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQualityAnalytics } from '../../redux/analytics/analyticsSlice';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, Legend } from 'recharts';
import StatCard from '../../components/common/StatCard';
import StarIcon from '@mui/icons-material/Star';
import SpeedIcon from '@mui/icons-material/Speed';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import RestaurantIcon from '@mui/icons-material/Restaurant';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const FoodQualityAnalytics = () => {
  const dispatch = useDispatch();
  const { quality, loading, error } = useSelector((s) => s.analytics);

  useEffect(() => { dispatch(fetchQualityAnalytics('management')); }, [dispatch]);

  const radarData = quality ? [
    { subject: 'Taste', A: quality.averageTasteRating || 0, fullMark: 5 },
    { subject: 'Hygiene', A: quality.averageHygieneRating || 0, fullMark: 5 },
    { subject: 'Quantity', A: quality.averageQuantityRating || 0, fullMark: 5 },
    { subject: 'Overall', A: quality.averageOverallRating || 0, fullMark: 5 },
  ] : [];

  const barData = quality ? [
    { name: 'Taste', rating: Number(quality.averageTasteRating?.toFixed(2)) || 0 },
    { name: 'Hygiene', rating: Number(quality.averageHygieneRating?.toFixed(2)) || 0 },
    { name: 'Quantity', rating: Number(quality.averageQuantityRating?.toFixed(2)) || 0 },
    { name: 'Overall', rating: Number(quality.averageOverallRating?.toFixed(2)) || 0 },
  ] : [];

  const stats = [
    { title: 'Avg Taste Rating', value: quality?.averageTasteRating?.toFixed(2), icon: <RestaurantIcon />, color: '#f59e0b' },
    { title: 'Avg Hygiene Rating', value: quality?.averageHygieneRating?.toFixed(2), icon: <SentimentSatisfiedAltIcon />, color: '#10b981' },
    { title: 'Avg Overall Rating', value: quality?.averageOverallRating?.toFixed(2), icon: <StarIcon />, color: '#3b82f6' },
    { title: 'Quality Score', value: quality?.foodQualityScore?.toFixed(1), icon: <SpeedIcon />, color: '#8b5cf6', subtitle: 'out of 100' },
  ];

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <StarIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Food Quality Analytics</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Detailed food quality metrics and ratings</Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((s) => (
          <Grid item xs={12} sm={6} lg={3} key={s.title}><StatCard {...s} loading={loading} /></Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Quality Radar Chart</Typography>
              {loading ? <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
                : (
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={90} domain={[0, 5]} />
                      <Radar name="Rating" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Rating Comparison</Typography>
              {loading ? <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
                : (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" />
                      <YAxis domain={[0, 5]} />
                      <Tooltip />
                      <Bar dataKey="rating" radius={[6, 6, 0, 0]}>
                        {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        {/* Progress bars */}
        <Grid item xs={12}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Quality Breakdown</Typography>
              {loading ? [1,2,3,4].map(i => <Skeleton key={i} height={40} sx={{ mb: 1 }} />) :
                barData.map((d, i) => (
                  <Box key={d.name} sx={{ mb: 2.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" fontWeight={600}>{d.name}</Typography>
                      <Typography variant="body2" fontWeight={700} color={COLORS[i]}>{d.rating}/5</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={(d.rating / 5) * 100}
                      sx={{ height: 10, borderRadius: 5, bgcolor: `${COLORS[i]}20`,
                        '& .MuiLinearProgress-bar': { borderRadius: 5, bgcolor: COLORS[i] } }} />
                  </Box>
                ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FoodQualityAnalytics;
