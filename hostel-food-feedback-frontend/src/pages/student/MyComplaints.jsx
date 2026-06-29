import React, { useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Chip, Alert, Skeleton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyComplaints } from '../../redux/complaint/complaintSlice';
import ListAltIcon from '@mui/icons-material/ListAlt';

const STATUS_COLORS = { PENDING: '#f59e0b', IN_PROGRESS: '#3b82f6', RESOLVED: '#10b981', REJECTED: '#ef4444' };
const PRIORITY_COLORS = { LOW: '#10b981', MEDIUM: '#f59e0b', HIGH: '#ef4444', CRITICAL: '#7f1d1d' };

const MyComplaints = () => {
  const dispatch = useDispatch();
  const { myComplaints, loading } = useSelector((s) => s.complaint);

  useEffect(() => { dispatch(fetchMyComplaints()); }, [dispatch]);

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <ListAltIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>My Complaints</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Track your submitted complaints</Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? (
            <Box sx={{ p: 3 }}>{[1, 2, 3].map((i) => <Skeleton key={i} height={60} sx={{ mb: 1 }} />)}</Box>
          ) : myComplaints.length === 0 ? (
            <Alert severity="info" sx={{ m: 3, borderRadius: 2 }}>You haven't raised any complaints yet.</Alert>
          ) : (
            <TableContainer component={Paper} elevation={0}>
              <Table>
                <TableHead>
                  <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                    <TableCell>#</TableCell>
                    <TableCell>Title</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {myComplaints.map((c, i) => (
                    <TableRow key={c.id} hover>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell><Typography variant="body2" fontWeight={500}>{c.title}</Typography></TableCell>
                      <TableCell>
                        <Chip label={c.priority} size="small"
                          sx={{ bgcolor: `${PRIORITY_COLORS[c.priority]}20`, color: PRIORITY_COLORS[c.priority], fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Chip label={c.status?.replace('_', ' ')} size="small"
                          sx={{ bgcolor: `${STATUS_COLORS[c.status]}20`, color: STATUS_COLORS[c.status], fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 200, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {c.description}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}</Typography>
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

export default MyComplaints;
