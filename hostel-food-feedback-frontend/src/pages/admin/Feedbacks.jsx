import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Chip, Alert, Skeleton, Rating,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllFeedback } from '../../redux/feedback/feedbackSlice';
import SearchBar from '../../components/common/SearchBar';
import FeedbackIcon from '@mui/icons-material/Feedback';
import StarIcon from '@mui/icons-material/Star';

const MEAL_COLORS = { BREAKFAST: '#f59e0b', LUNCH: '#10b981', SNACKS: '#8b5cf6', DINNER: '#3b82f6' };

const Feedbacks = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.feedback);
  const [search, setSearch] = useState('');

  useEffect(() => { dispatch(fetchAllFeedback()); }, [dispatch]);

  const filtered = items.filter(f =>
    f.studentName?.toLowerCase().includes(search.toLowerCase()) ||
    f.mealType?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box className="fade-in">
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <FeedbackIcon color="primary" sx={{ fontSize: 28 }} />
            <Typography variant="h4" fontWeight={700}>Feedbacks</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">{items.length} total feedbacks</Typography>
        </Box>
        <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search feedbacks..." />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? <Box sx={{ p: 3 }}>{[1,2,3,4].map(i => <Skeleton key={i} height={56} sx={{ mb: 0.5 }} />)}</Box>
            : filtered.length === 0
            ? <Alert severity="info" sx={{ m: 3, borderRadius: 2 }}>No feedbacks found.</Alert>
            : (
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                      <TableCell>#</TableCell>
                      <TableCell>Student</TableCell>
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
                    {filtered.map((fb, i) => (
                      <TableRow key={fb.id} hover>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell><Typography variant="body2" fontWeight={500}>{fb.studentName}</Typography></TableCell>
                        <TableCell>
                          <Chip label={fb.mealType} size="small"
                            sx={{ bgcolor: `${MEAL_COLORS[fb.mealType]}20`, color: MEAL_COLORS[fb.mealType], fontWeight: 600 }} />
                        </TableCell>
                        {['tasteRating', 'hygieneRating', 'quantityRating'].map(k => (
                          <TableCell key={k}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <StarIcon sx={{ fontSize: 14, color: '#f59e0b' }} />{fb[k]}
                            </Box>
                          </TableCell>
                        ))}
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

export default Feedbacks;
