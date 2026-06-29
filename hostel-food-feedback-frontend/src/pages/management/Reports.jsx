import React, { useEffect } from 'react';
import { Box, Grid, Typography, Card, CardContent, Button, Alert, Skeleton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchManagementReports } from '../../redux/report/reportSlice';
import reportApi from '../../api/reportApi';
import { toast } from 'react-toastify';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import TableChartIcon from '@mui/icons-material/TableChart';

const REPORT_TYPES = [
  { key: 'quality', label: 'Food Quality Report', color: '#10b981' },
  { key: 'complaint', label: 'Complaint Report', color: '#ef4444' },
  { key: 'trend', label: 'Trend Analysis Report', color: '#3b82f6' },
  { key: 'monthly', label: 'Monthly Summary', color: '#8b5cf6' },
];

const Reports = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.report);

  useEffect(() => { dispatch(fetchManagementReports()); }, [dispatch]);

  const handleDownload = async (type, format) => {
    try {
      const url = reportApi.downloadManagementReport(type, format);
      const res = await reportApi.downloadReportWithToken(url);
      const blob = new Blob([res.data], { type: res.headers['content-type'] });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${type}_report.${format === 'excel' ? 'xlsx' : 'pdf'}`;
      a.click(); URL.revokeObjectURL(a.href);
      toast.success(`${type} report downloaded!`);
    } catch { toast.error('Failed to download report.'); }
  };

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <AssessmentIcon color="primary" sx={{ fontSize: 28 }} />
          <Typography variant="h4" fontWeight={700}>Management Reports</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Download analytics and summary reports</Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {REPORT_TYPES.map((r) => (
          <Grid item xs={12} sm={6} md={3} key={r.key}>
            <Card sx={{ border: `1px solid ${r.color}30`, '&:hover': { boxShadow: 4 }, transition: '0.2s' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: `${r.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.5 }}>
                  <AssessmentIcon sx={{ color: r.color }} />
                </Box>
                <Typography variant="subtitle2" fontWeight={600} mb={2}>{r.label}</Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button id={`mgmt-report-pdf-${r.key}`} variant="outlined" size="small" startIcon={<PictureAsPdfIcon />}
                    onClick={() => handleDownload(r.key, 'pdf')} sx={{ borderRadius: 2, flex: 1, fontSize: '0.75rem' }}>PDF</Button>
                  <Button id={`mgmt-report-excel-${r.key}`} variant="outlined" size="small" startIcon={<TableChartIcon />}
                    onClick={() => handleDownload(r.key, 'excel')} color="success" sx={{ borderRadius: 2, flex: 1, fontSize: '0.75rem' }}>Excel</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} mb={2}>Download History</Typography>
          {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
          {loading ? [1,2,3].map(i => <Skeleton key={i} height={56} sx={{ mb: 0.5 }} />) :
            items.length === 0 ? <Alert severity="info" sx={{ borderRadius: 2 }}>No reports generated yet.</Alert> : (
              <TableContainer component={Paper} elevation={0}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                      <TableCell>#</TableCell>
                      <TableCell>Report Type</TableCell>
                      <TableCell>File Name</TableCell>
                      <TableCell>Generated At</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((r, i) => (
                      <TableRow key={r.id} hover>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell><Chip label={r.reportType} size="small" variant="outlined" /></TableCell>
                        <TableCell>{r.fileName}</TableCell>
                        <TableCell><Typography variant="caption">{r.generatedAt ? new Date(r.generatedAt).toLocaleString() : '—'}</Typography></TableCell>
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

export default Reports;
