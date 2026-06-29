import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Toolbar } from '@mui/material';
import Navbar from '../components/common/Navbar';
import Sidebar, { DRAWER_WIDTH } from '../components/common/Sidebar';
import DashboardIcon from '@mui/icons-material/Dashboard';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import RateReviewIcon from '@mui/icons-material/RateReview';
import HistoryIcon from '@mui/icons-material/History';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import ListAltIcon from '@mui/icons-material/ListAlt';
import PersonIcon from '@mui/icons-material/Person';

const studentNavItems = [
  { path: '/student/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { path: '/student/menu', label: "Today's Menu", icon: <RestaurantMenuIcon /> },
  { path: '/student/feedback/submit', label: 'Submit Feedback', icon: <RateReviewIcon /> },
  { path: '/student/feedback/my', label: 'My Feedbacks', icon: <HistoryIcon /> },
  { path: '/student/complaints/raise', label: 'Raise Complaint', icon: <ReportProblemIcon /> },
  { path: '/student/complaints/my', label: 'My Complaints', icon: <ListAltIcon /> },
  { path: '/student/profile', label: 'Profile', icon: <PersonIcon /> },
];

const StudentLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar onMenuToggle={handleDrawerToggle} drawerWidth={DRAWER_WIDTH} />
      <Sidebar
        open={mobileOpen}
        onClose={handleDrawerToggle}
        navItems={studentNavItems}
        title="Student Portal"
      />
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 3 }, width: { md: `calc(100% - ${DRAWER_WIDTH}px)` } }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default StudentLayout;
