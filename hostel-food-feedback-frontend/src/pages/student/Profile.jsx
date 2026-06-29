import React from 'react';
import { Box, Typography, Card, CardContent, Avatar, Grid, Divider, Chip } from '@mui/material';
import { useSelector } from 'react-redux';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';
import SecurityIcon from '@mui/icons-material/Security';

const ROLE_LABEL = { ROLE_STUDENT: 'Student', ROLE_ADMIN: 'Administrator', ROLE_MANAGEMENT: 'Management' };
const ROLE_COLOR = { ROLE_STUDENT: 'primary', ROLE_ADMIN: 'error', ROLE_MANAGEMENT: 'secondary' };

const Profile = () => {
  const { user } = useSelector((s) => s.auth);

  const InfoRow = ({ icon, label, value }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2 }}>
      <Box sx={{ color: 'primary.main' }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={500}>{label}</Typography>
        <Typography variant="body2" fontWeight={600}>{value || '—'}</Typography>
      </Box>
    </Box>
  );

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <PersonIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>My Profile</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Your account information</Typography>
      </Box>

      <Grid container spacing={3} maxWidth={900}>
        <Grid item xs={12} md={4}>
          <Card sx={{ textAlign: 'center' }}>
            <CardContent sx={{ p: 4 }}>
              <Avatar sx={{ width: 96, height: 96, bgcolor: 'primary.main', fontSize: '2.5rem', mx: 'auto', mb: 2 }}>
                {user?.username?.[0]?.toUpperCase()}
              </Avatar>
              <Typography variant="h6" fontWeight={700}>{user?.username}</Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>{user?.email}</Typography>
              {user?.roles?.map((role) => (
                <Chip key={role} label={ROLE_LABEL[role] || role} color={ROLE_COLOR[role] || 'default'}
                  size="small" sx={{ fontWeight: 600 }} />
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} mb={1}>Account Details</Typography>
              <Divider sx={{ mb: 1 }} />
              <InfoRow icon={<BadgeIcon />} label="Username" value={user?.username} />
              <Divider />
              <InfoRow icon={<EmailIcon />} label="Email" value={user?.email} />
              <Divider />
              <InfoRow icon={<SecurityIcon />} label="User ID" value={user?.id} />
              <Divider />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2 }}>
                <SecurityIcon color="primary" />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>Roles</Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 0.5 }}>
                    {user?.roles?.map((role) => (
                      <Chip key={role} label={ROLE_LABEL[role] || role} color={ROLE_COLOR[role] || 'default'}
                        size="small" sx={{ fontWeight: 600 }} />
                    ))}
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
