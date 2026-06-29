import React, { useEffect } from 'react';
import { Box, Grid, Typography, Card, CardContent, Alert, Skeleton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchComplaintAnalytics } from '../../redux/analytics/analyticsSlice';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/common/StatCard';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import BlockIcon from '@mui/icons-material/Block';

const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#ef4444'];
const STATUS_COLORS = { PENDING: '#f59e0b', IN_PROGRESS: '#3b82f6', RESOLVED: '#10b981', REJECTED: '#ef4444' };

const ComplaintAnalytics = () => {
  const dispatch = useDispatch();
  const { complaints, loading, error } = useSelector((s) => s.analytics);

  useEffect(() => { dispatch(fetchComplaintAnalytics('management')); }, [dispatch]);

  const statusData = complaints?.statusDistribution
    ? Object.entries(complaints.statusDistribution).map(([k, v]) => ({ name: k.replace('_', ' '), value: v, color: STATUS_COLORS[k] || '#94a3b8' }))
    : [];

  const priorityData = complaints?.priorityDistribution
    ? Object.entries(complaints.priorityDistribution).map(([k, v]) => ({ name: k, value: v }))
    : [];

  const stats = [
    { title: 'Total Complaints', value: complaints?.totalComplaints, icon: <ReportProblemIcon />, color: '#ef4444' },
    { title: 'Resolved', value: complaints?.resolvedComplaints, icon: <CheckCircleIcon />, color: '#10b981' },
    { title: 'Pending', value: complaints?.pendingComplaints, icon: <PendingIcon />, color: '#f59e0b' },
    { title: 'Resolution Rate', value: complaints?.resolutionPercentage ? `${complaints.resolutionPercentage.toFixed(1)}%` : null, icon: <BlockIcon />, color: '#3b82f6' },
  ];

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <ReportProblemIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Complaint Analytics</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Complaint status and distribution analysis</Typography>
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
              <Typography variant="h6" fontWeight={600} mb={3}>Status Distribution</Typography>
              {loading ? <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
                : statusData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {statusData.map((entry, i) => <Cell key={i} fill={entry.color || COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={3}>Priority Distribution</Typography>
              {loading ? <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
                : priorityData.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No data available.</Alert>
                : (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={priorityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {priorityData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
            </CardContent>
          </Card>
        </Grid>

        {complaints?.mostComplainedMeal && (
          <Grid item xs={12}>
            <Card sx={{ border: '2px solid', borderColor: 'error.light' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={600}>⚠ Most Complained Meal</Typography>
                <Typography variant="h3" fontWeight={800} color="error.main" mt={1}>{complaints.mostComplainedMeal}</Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>This meal has received the highest number of complaints. Attention required.</Typography>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default ComplaintAnalytics;
