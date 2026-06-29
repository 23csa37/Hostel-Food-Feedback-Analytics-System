import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Chip, Alert, Skeleton, Select, MenuItem,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  IconButton, Tooltip, FormControl, InputLabel,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllComplaints, updateComplaintStatus, clearComplaintState } from '../../redux/complaint/complaintSlice';
import SearchBar from '../../components/common/SearchBar';
import { toast } from 'react-toastify';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import UpdateIcon from '@mui/icons-material/Update';

const STATUS_COLORS = { PENDING: '#f59e0b', IN_PROGRESS: '#3b82f6', RESOLVED: '#10b981', REJECTED: '#ef4444' };
const PRIORITY_COLORS = { LOW: '#10b981', MEDIUM: '#f59e0b', HIGH: '#ef4444', CRITICAL: '#7f1d1d' };
const STATUSES = ['PENDING', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'];

const Complaints = () => {
  const dispatch = useDispatch();
  const { items, loading, error, success } = useSelector((s) => s.complaint);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [updatingId, setUpdatingId] = useState(null);
  const [localStatuses, setLocalStatuses] = useState({});

  useEffect(() => { dispatch(fetchAllComplaints()); }, [dispatch]);

  useEffect(() => {
    if (success && updatingId) {
      toast.success('Complaint status updated!');
      setUpdatingId(null);
      dispatch(clearComplaintState());
    }
  }, [success, updatingId, dispatch]);

  const filtered = items.filter(c => {
    const matchSearch = c.title?.toLowerCase().includes(search.toLowerCase()) ||
      c.studentName?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleStatusChange = (id, newStatus) => {
    setLocalStatuses(prev => ({ ...prev, [id]: newStatus }));
    setUpdatingId(id);
    dispatch(updateComplaintStatus({ id, status: newStatus }));
  };

  return (
    <Box className="fade-in">
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <ReportProblemIcon color="primary" sx={{ fontSize: 28 }} />
            <Typography variant="h4" fontWeight={700}>Complaints</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">{items.length} total complaints</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Filter by Status</InputLabel>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} label="Filter by Status" sx={{ borderRadius: 2 }}>
              <MenuItem value="ALL">All</MenuItem>
              {STATUSES.map(s => <MenuItem key={s} value={s}>{s.replace('_', ' ')}</MenuItem>)}
            </Select>
          </FormControl>
          <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search complaints..." />
        </Box>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? <Box sx={{ p: 3 }}>{[1,2,3,4].map(i => <Skeleton key={i} height={56} sx={{ mb: 0.5 }} />)}</Box>
            : filtered.length === 0
            ? <Alert severity="info" sx={{ m: 3, borderRadius: 2 }}>No complaints found.</Alert>
            : (
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                      <TableCell>#</TableCell>
                      <TableCell>Student</TableCell>
                      <TableCell>Title</TableCell>
                      <TableCell>Priority</TableCell>
                      <TableCell>Current Status</TableCell>
                      <TableCell>Update Status</TableCell>
                      <TableCell>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filtered.map((c, i) => (
                      <TableRow key={c.id} hover>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell><Typography variant="body2" fontWeight={500}>{c.studentName}</Typography></TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {c.title}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip label={c.priority} size="small"
                            sx={{ bgcolor: `${PRIORITY_COLORS[c.priority]}20`, color: PRIORITY_COLORS[c.priority], fontWeight: 600 }} />
                        </TableCell>
                        <TableCell>
                          <Chip label={(localStatuses[c.id] || c.status)?.replace('_', ' ')} size="small"
                            sx={{ bgcolor: `${STATUS_COLORS[localStatuses[c.id] || c.status]}20`, color: STATUS_COLORS[localStatuses[c.id] || c.status], fontWeight: 600 }} />
                        </TableCell>
                        <TableCell>
                          <FormControl size="small" sx={{ minWidth: 140 }}>
                            <Select
                              id={`complaint-status-${c.id}`}
                              value={localStatuses[c.id] || c.status || ''}
                              onChange={(e) => handleStatusChange(c.id, e.target.value)}
                              sx={{ borderRadius: 2 }}
                            >
                              {STATUSES.map(s => <MenuItem key={s} value={s}>{s.replace('_', ' ')}</MenuItem>)}
                            </Select>
                          </FormControl>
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

export default Complaints;
