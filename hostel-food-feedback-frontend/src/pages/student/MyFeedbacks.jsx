import React, { useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Rating, Chip, Alert,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Skeleton,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyFeedback } from '../../redux/feedback/feedbackSlice';
import HistoryIcon from '@mui/icons-material/History';
import StarIcon from '@mui/icons-material/Star';

const MEAL_COLORS = { BREAKFAST: '#f59e0b', LUNCH: '#10b981', SNACKS: '#8b5cf6', DINNER: '#3b82f6' };

const MyFeedbacks = () => {
  const dispatch = useDispatch();
  const { myFeedbacks, loading } = useSelector((s) => s.feedback);

  useEffect(() => { dispatch(fetchMyFeedback()); }, [dispatch]);

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <HistoryIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>My Feedbacks</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Your feedback history</Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? (
            <Box sx={{ p: 3 }}>
              {[1, 2, 3].map((i) => <Skeleton key={i} height={60} sx={{ mb: 1 }} />)}
            </Box>
          ) : myFeedbacks.length === 0 ? (
            <Alert severity="info" sx={{ m: 3, borderRadius: 2 }}>
              You haven't submitted any feedback yet.
            </Alert>
          ) : (
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                    <TableCell>#</TableCell>
                    <TableCell>Meal Type</TableCell>
                    <TableCell>Taste</TableCell>
                    <TableCell>Hygiene</TableCell>
                    <TableCell>Quantity</TableCell>
                    <TableCell>Overall</TableCell>
                    <TableCell>Comments</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {myFeedbacks.map((fb, i) => (
                    <TableRow key={fb.id} hover>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>
                        <Chip label={fb.mealType} size="small"
                          sx={{ bgcolor: `${MEAL_COLORS[fb.mealType]}20`, color: MEAL_COLORS[fb.mealType], fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <StarIcon sx={{ fontSize: 16, color: '#f59e0b' }} />{fb.tasteRating}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <StarIcon sx={{ fontSize: 16, color: '#f59e0b' }} />{fb.hygieneRating}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <StarIcon sx={{ fontSize: 16, color: '#f59e0b' }} />{fb.quantityRating}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Rating value={fb.overallRating} readOnly size="small" sx={{ color: '#f59e0b' }} />
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption" color="text.secondary">{fb.comments || '—'}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption">{fb.submittedAt ? new Date(fb.submittedAt).toLocaleDateString() : '—'}</Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default MyFeedbacks;
