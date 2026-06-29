import React, { useEffect } from 'react';
import { Box, Grid, Typography, Skeleton, Alert, Chip, Card, CardContent, Divider } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodayMenu } from '../../redux/menu/menuSlice';
import { fetchMyFeedback } from '../../redux/feedback/feedbackSlice';
import { fetchMyComplaints } from '../../redux/complaint/complaintSlice';
import StatCard from '../../components/common/StatCard';
import StarIcon from '@mui/icons-material/Star';
import FeedbackIcon from '@mui/icons-material/Feedback';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

const MEAL_COLORS = { BREAKFAST: '#f59e0b', LUNCH: '#10b981', SNACKS: '#8b5cf6', DINNER: '#3b82f6' };

const StudentDashboard = () => {
  const dispatch = useDispatch();
  const { todayMenus, loading: menuLoading } = useSelector((s) => s.menu);
  const { myFeedbacks, loading: feedbackLoading } = useSelector((s) => s.feedback);
  const { myComplaints, loading: complaintLoading } = useSelector((s) => s.complaint);

  useEffect(() => {
    dispatch(fetchTodayMenu());
    dispatch(fetchMyFeedback());
    dispatch(fetchMyComplaints());
  }, [dispatch]);

  const avgRating = myFeedbacks.length
    ? (myFeedbacks.reduce((s, f) => s + (f.overallRating || 0), 0) / myFeedbacks.length).toFixed(1)
    : 0;
  const satisfactionScore = myFeedbacks.length
    ? Math.round((myFeedbacks.filter(f => f.overallRating >= 4).length / myFeedbacks.length) * 100)
    : 0;

  const statsLoading = menuLoading || feedbackLoading || complaintLoading;

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700}>Student Dashboard</Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          Overview of your food feedback and complaints
        </Typography>
      </Box>

      {/* Stat Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          { title: 'Average Rating', value: statsLoading ? null : `${avgRating}/5`, icon: <StarIcon />, color: '#f59e0b' },
          { title: 'Feedbacks Submitted', value: statsLoading ? null : myFeedbacks.length, icon: <FeedbackIcon />, color: '#3b82f6' },
          { title: 'Complaints Raised', value: statsLoading ? null : myComplaints.length, icon: <ReportProblemIcon />, color: '#ef4444' },
          { title: 'Satisfaction Score', value: statsLoading ? null : `${satisfactionScore}%`, icon: <SentimentSatisfiedAltIcon />, color: '#10b981' },
        ].map((stat) => (
          <Grid item xs={12} sm={6} lg={3} key={stat.title}>
            <StatCard {...stat} loading={statsLoading} />
          </Grid>
        ))}
      </Grid>

      {/* Today's Menu */}
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <RestaurantMenuIcon color="primary" />
            <Typography variant="h6" fontWeight={600}>Today's Menu</Typography>
          </Box>
          {menuLoading ? (
            <Grid container spacing={2}>
              {[1, 2, 3, 4].map((i) => <Grid item xs={12} sm={6} key={i}><Skeleton variant="rectangular" height={100} sx={{ borderRadius: 2 }} /></Grid>)}
            </Grid>
          ) : todayMenus.length === 0 ? (
            <Alert severity="info" sx={{ borderRadius: 2 }}>No menu available for today.</Alert>
          ) : (
            <Grid container spacing={2}>
              {todayMenus.map((menu) => (
                <Grid item xs={12} sm={6} key={menu.id}>
                  <Box sx={{ p: 2, borderRadius: 2, border: '1px solid', borderColor: 'divider', bgcolor: 'background.default' }}>
                    <Chip label={menu.mealType} size="small" sx={{ bgcolor: `${MEAL_COLORS[menu.mealType]}20`, color: MEAL_COLORS[menu.mealType], fontWeight: 600, mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">{menu.foodItems}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          )}
        </CardContent>
      </Card>

      {/* Recent Feedbacks */}
      {myFeedbacks.length > 0 && (
        <Card sx={{ mt: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>Recent Feedbacks</Typography>
            {myFeedbacks.slice(0, 3).map((fb, i) => (
              <Box key={fb.id}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5 }}>
                  <Box>
                    <Typography variant="body2" fontWeight={500}>{fb.mealType}</Typography>
                    <Typography variant="caption" color="text.secondary">{fb.comments || 'No comments'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <StarIcon sx={{ fontSize: 16, color: '#f59e0b' }} />
                    <Typography variant="body2" fontWeight={600}>{fb.overallRating}/5</Typography>
                  </Box>
                </Box>
                {i < myFeedbacks.slice(0, 3).length - 1 && <Divider />}
              </Box>
            ))}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default StudentDashboard;
