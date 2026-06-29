import React, { useEffect } from 'react';
import { Box, Grid, Typography, Card, CardContent, Alert, Skeleton, LinearProgress } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchManagementDashboard } from '../../redux/dashboard/dashboardSlice';
import { fetchQualityAnalytics, fetchComplaintAnalytics, fetchTrendAnalytics } from '../../redux/analytics/analyticsSlice';
import StatCard from '../../components/common/StatCard';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';
import DashboardIcon from '@mui/icons-material/Dashboard';
import StarIcon from '@mui/icons-material/Star';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SpeedIcon from '@mui/icons-material/Speed';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const AnalyticsDashboard = () => {
  const dispatch = useDispatch();
  const { data, loading: dashLoading } = useSelector((s) => s.dashboard);
  const { quality, complaints, trends, loading: analyticsLoading } = useSelector((s) => s.analytics);

  useEffect(() => {
    dispatch(fetchManagementDashboard());
    dispatch(fetchQualityAnalytics('management'));
    dispatch(fetchComplaintAnalytics('management'));
    dispatch(fetchTrendAnalytics('management'));
  }, [dispatch]);

  const loading = dashLoading || analyticsLoading;

  // Build chart data from analytics
  const qualityData = quality ? [
    { name: 'Taste', value: Number(quality.averageTasteRating?.toFixed(2)) || 0 },
    { name: 'Hygiene', value: Number(quality.averageHygieneRating?.toFixed(2)) || 0 },
    { name: 'Quantity', value: Number(quality.averageQuantityRating?.toFixed(2)) || 0 },
    { name: 'Overall', value: Number(quality.averageOverallRating?.toFixed(2)) || 0 },
  ] : [];

  const complaintStatusData = complaints?.statusDistribution
    ? Object.entries(complaints.statusDistribution).map(([name, value]) => ({ name: name.replace('_', ' '), value }))
    : [];

  const trendData = trends?.monthlyFeedbackTrend
    ? Object.entries(trends.monthlyFeedbackTrend).map(([month, rating]) => ({ month, rating: Number(rating.toFixed(2)) }))
    : [];

  const mealData = trends?.mealWiseComparison
    ? Object.entries(trends.mealWiseComparison).map(([meal, rating]) => ({ meal, rating: Number(rating.toFixed(2)) }))
    : [];

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <DashboardIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Analytics Dashboard</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Comprehensive food feedback analytics overview</Typography>
      </Box>

      {/* Stat Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          { title: 'Avg Food Rating', value: data?.averageFoodRating?.toFixed(2), icon: <StarIcon />, color: '#f59e0b', subtitle: 'out of 5.0' },
          { title: 'Food Quality Score', value: quality?.foodQualityScore?.toFixed(1), icon: <SpeedIcon />, color: '#8b5cf6', subtitle: 'out of 100' },
          { title: 'Total Complaints', value: complaints?.totalComplaints, icon: <ReportProblemIcon />, color: '#ef4444' },
          { title: 'Resolution Rate', value: complaints?.resolutionPercentage ? `${complaints.resolutionPercentage.toFixed(1)}%` : null, icon: <CheckCircleIcon />, color: '#10b981' },
        ].map((s) => (
          <Grid item xs={12} sm={6} lg={3} key={s.title}>
            <StatCard {...s} loading={loading} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Food Quality Bar Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Food Quality Ratings</Typography>
              {loading ? <Skeleton variant="rectangular" height={260} sx={{ borderRadius: 2 }} />
                : qualityData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={qualityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {qualityData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        {/* Complaint Status Pie Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Complaint Status Distribution</Typography>
              {loading ? <Skeleton variant="rectangular" height={260} sx={{ borderRadius: 2 }} />
                : complaintStatusData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={complaintStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, value }) => `${name}: ${value}`}>
                        {complaintStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        {/* Monthly Trend Line Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Monthly Feedback Trend</Typography>
              {loading ? <Skeleton variant="rectangular" height={280} sx={{ borderRadius: 2 }} />
                : trendData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No trend data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="rating" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Avg Rating" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        {/* Meal-wise comparison */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Meal-wise Ratings</Typography>
              {loading ? <Skeleton variant="rectangular" height={280} sx={{ borderRadius: 2 }} />
                : mealData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No data available.</Alert>
                : mealData.map((m) => (
                  <Box key={m.meal} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2" fontWeight={500}>{m.meal}</Typography>
                      <Typography variant="body2" fontWeight={700} color="primary.main">{m.rating}/5</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={(m.rating / 5) * 100}
                      sx={{ height: 8, borderRadius: 4, '& .MuiLinearProgress-bar': { borderRadius: 4 } }} />
                  </Box>
                ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsDashboard;
