import React, { useEffect } from 'react';
import { Box, Grid, Typography, Card, CardContent, Divider, Chip, Skeleton, Alert } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminDashboard } from '../../redux/dashboard/dashboardSlice';
import StatCard from '../../components/common/StatCard';
import PeopleIcon from '@mui/icons-material/People';
import FeedbackIcon from '@mui/icons-material/Feedback';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import ApartmentIcon from '@mui/icons-material/Apartment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import StarIcon from '@mui/icons-material/Star';
import SpeedIcon from '@mui/icons-material/Speed';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((s) => s.dashboard);

  useEffect(() => { dispatch(fetchAdminDashboard()); }, [dispatch]);

  const stats = [
    { title: 'Total Students', value: data?.totalStudents, icon: <PeopleIcon />, color: '#3b82f6' },
    { title: 'Total Feedbacks', value: data?.totalFeedbacks, icon: <FeedbackIcon />, color: '#10b981' },
    { title: 'Total Complaints', value: data?.totalComplaints, icon: <ReportProblemIcon />, color: '#ef4444' },
    { title: 'Avg Food Rating', value: data?.averageFoodRating?.toFixed(1), icon: <StarIcon />, color: '#f59e0b', subtitle: 'out of 5.0' },
    { title: 'Resolved Complaints', value: data?.resolvedComplaints, icon: <CheckCircleIcon />, color: '#10b981' },
    { title: 'Pending Complaints', value: data?.pendingComplaints, icon: <PendingIcon />, color: '#f59e0b' },
    { title: 'Food Quality Score', value: data?.foodQualityScore?.toFixed(1), icon: <SpeedIcon />, color: '#8b5cf6', subtitle: 'out of 100' },
    { title: 'Most Complained', value: data?.mostComplainedMeal || 'N/A', icon: <ApartmentIcon />, color: '#6b7280' },
  ];

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700}>Admin Dashboard</Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>System overview and statistics</Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((s) => (
          <Grid item xs={12} sm={6} lg={3} key={s.title}>
            <StatCard {...s} loading={loading} />
          </Grid>
        ))}
      </Grid>

      {/* Recent Feedbacks & Complaints side-by-side */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={2}>Recent Feedbacks</Typography>
              {loading ? [1,2,3].map(i => <Skeleton key={i} height={50} sx={{ mb: 0.5 }} />)
                : (data?.latestFeedbacks?.length === 0 || !data?.latestFeedbacks)
                  ? <Typography variant="body2" color="text.secondary">No feedback yet.</Typography>
                  : data?.latestFeedbacks?.slice(0, 5).map((fb, i) => (
                    <Box key={fb.id}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5 }}>
                        <Box>
                          <Typography variant="body2" fontWeight={500}>{fb.studentName}</Typography>
                          <Typography variant="caption" color="text.secondary">{fb.mealType}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <StarIcon sx={{ fontSize: 14, color: '#f59e0b' }} />
                          <Typography variant="body2" fontWeight={600}>{fb.overallRating}/5</Typography>
                        </Box>
                      </Box>
                      {i < (data?.latestFeedbacks?.slice(0, 5).length - 1) && <Divider />}
                    </Box>
                  ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={2}>Recent Complaints</Typography>
              {loading ? [1,2,3].map(i => <Skeleton key={i} height={50} sx={{ mb: 0.5 }} />)
                : (data?.latestComplaints?.length === 0 || !data?.latestComplaints)
                  ? <Typography variant="body2" color="text.secondary">No complaints yet.</Typography>
                  : data?.latestComplaints?.slice(0, 5).map((c, i) => (
                    <Box key={c.id}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5 }}>
                        <Box>
                          <Typography variant="body2" fontWeight={500}>{c.title}</Typography>
                          <Typography variant="caption" color="text.secondary">{c.studentName}</Typography>
                        </Box>
                        <Chip label={c.status} size="small" color={c.status === 'RESOLVED' ? 'success' : c.status === 'PENDING' ? 'warning' : 'default'} />
                      </Box>
                      {i < (data?.latestComplaints?.slice(0, 5).length - 1) && <Divider />}
                    </Box>
                  ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
