import React, { useEffect } from 'react';
import { Box, Grid, Typography, Card, CardContent, Alert, Skeleton, Chip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTrendAnalytics } from '../../redux/analytics/analyticsSlice';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, Cell, AreaChart, Area,
} from 'recharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const TrendAnalysis = () => {
  const dispatch = useDispatch();
  const { trends, loading, error } = useSelector((s) => s.analytics);

  useEffect(() => { dispatch(fetchTrendAnalytics('management')); }, [dispatch]);

  const monthlyData = trends?.monthlyFeedbackTrend
    ? Object.entries(trends.monthlyFeedbackTrend).map(([month, rating]) => ({ month, rating: Number(rating.toFixed(2)) }))
    : [];

  const yearlyData = trends?.yearlyFeedbackTrend
    ? Object.entries(trends.yearlyFeedbackTrend).map(([year, rating]) => ({ year, rating: Number(rating.toFixed(2)) }))
    : [];

  const hostelData = trends?.hostelWiseComparison
    ? Object.entries(trends.hostelWiseComparison).map(([hostel, rating]) => ({ hostel, rating: Number(rating.toFixed(2)) }))
    : [];

  const mealData = trends?.mealWiseComparison
    ? Object.entries(trends.mealWiseComparison).map(([meal, rating]) => ({ meal, rating: Number(rating.toFixed(2)) }))
    : [];

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <TrendingUpIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Trend Analysis</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Monthly, yearly, hostel-wise, and meal-wise feedback trends</Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      {/* Top/Bottom Meals */}
      {(trends?.topRatedMeal || trends?.lowestRatedMeal) && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6}>
            <Card sx={{ border: '2px solid', borderColor: 'success.light', bgcolor: 'success.main' + '10' }}>
              <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <EmojiEventsIcon sx={{ fontSize: 40, color: 'success.main' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>Top Rated Meal</Typography>
                  <Typography variant="h5" fontWeight={800} color="success.main">{trends?.topRatedMeal || 'N/A'}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Card sx={{ border: '2px solid', borderColor: 'error.light', bgcolor: 'error.main' + '10' }}>
              <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <TrendingDownIcon sx={{ fontSize: 40, color: 'error.main' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>Lowest Rated Meal</Typography>
                  <Typography variant="h5" fontWeight={800} color="error.main">{trends?.lowestRatedMeal || 'N/A'}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      <Grid container spacing={3}>
        {/* Monthly Trend Area Chart */}
        <Grid item xs={12}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Monthly Feedback Trend</Typography>
              {loading ? <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
                : monthlyData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No monthly data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={monthlyData}>
                      <defs>
                        <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 5]} />
                      <Tooltip />
                      <Area type="monotone" dataKey="rating" stroke="#3b82f6" strokeWidth={2} fill="url(#colorRating)" name="Avg Rating" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        {/* Hostel-wise Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Hostel-wise Comparison</Typography>
              {loading ? <Skeleton variant="rectangular" height={260} sx={{ borderRadius: 2 }} />
                : hostelData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No hostel data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={hostelData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis type="number" domain={[0, 5]} />
                      <YAxis type="category" dataKey="hostel" width={80} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="rating" radius={[0, 6, 6, 0]}>
                        {hostelData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        {/* Meal-wise Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Meal-wise Comparison</Typography>
              {loading ? <Skeleton variant="rectangular" height={260} sx={{ borderRadius: 2 }} />
                : mealData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No meal data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={mealData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="meal" />
                      <YAxis domain={[0, 5]} />
                      <Tooltip />
                      <Bar dataKey="rating" radius={[6, 6, 0, 0]}>
                        {mealData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TrendAnalysis;
