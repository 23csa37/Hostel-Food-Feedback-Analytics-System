import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Toolbar } from '@mui/material';
import Navbar from '../components/common/Navbar';
import Sidebar, { DRAWER_WIDTH } from '../components/common/Sidebar';
import DashboardIcon from '@mui/icons-material/Dashboard';
import StarIcon from '@mui/icons-material/Star';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AssessmentIcon from '@mui/icons-material/Assessment';

const managementNavItems = [
  { path: '/management/dashboard', label: 'Analytics Dashboard', icon: <DashboardIcon /> },
  { path: '/management/analytics/quality', label: 'Food Quality', icon: <StarIcon /> },
  { path: '/management/analytics/complaints', label: 'Complaint Analytics', icon: <ReportProblemIcon /> },
  { path: '/management/analytics/trends', label: 'Trend Analysis', icon: <TrendingUpIcon /> },
  { path: '/management/reports', label: 'Reports', icon: <AssessmentIcon /> },
];

const ManagementLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar onMenuToggle={handleDrawerToggle} drawerWidth={DRAWER_WIDTH} />
      <Sidebar
        open={mobileOpen}
        onClose={handleDrawerToggle}
        navItems={managementNavItems}
        title="Management Portal"
      />
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 3 }, width: { md: `calc(100% - ${DRAWER_WIDTH}px)` } }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default ManagementLayout;
