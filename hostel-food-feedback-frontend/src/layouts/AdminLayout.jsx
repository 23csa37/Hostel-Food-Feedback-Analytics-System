import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Toolbar } from '@mui/material';
import Navbar from '../components/common/Navbar';
import Sidebar, { DRAWER_WIDTH } from '../components/common/Sidebar';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import ApartmentIcon from '@mui/icons-material/Apartment';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import FeedbackIcon from '@mui/icons-material/Feedback';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import AssessmentIcon from '@mui/icons-material/Assessment';

const adminNavItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { path: '/admin/students', label: 'Students', icon: <PeopleIcon /> },
  { path: '/admin/hostels', label: 'Hostels', icon: <ApartmentIcon /> },
  { path: '/admin/menus', label: 'Menus', icon: <MenuBookIcon /> },
  { path: '/admin/feedback', label: 'Feedbacks', icon: <FeedbackIcon /> },
  { path: '/admin/complaints', label: 'Complaints', icon: <ReportProblemIcon /> },
  { path: '/admin/reports', label: 'Reports', icon: <AssessmentIcon /> },
];

const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar onMenuToggle={handleDrawerToggle} drawerWidth={DRAWER_WIDTH} />
      <Sidebar
        open={mobileOpen}
        onClose={handleDrawerToggle}
        navItems={adminNavItems}
        title="Admin Panel"
      />
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 3 }, width: { md: `calc(100% - ${DRAWER_WIDTH}px)` } }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
