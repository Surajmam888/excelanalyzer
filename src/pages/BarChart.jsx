import { Box, Grid, Paper, Typography, Avatar } from '@mui/material';
import { useEffect, useState } from 'react';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import PersonIcon from '@mui/icons-material/Person';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import axios from 'axios';

export default function BarChart() {
  const [userCount, setUserCount] = useState(0);
  const [adminCount, setAdminCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchUserStats();
  }, []);

  const fetchUserStats = async () => {
    try {
      const res = await axios.get('http://localhost:3001/user/fetch?search=&page=1');
      const allUsers = res.data.users || [];

      const userRoleCount = allUsers.filter((u) => u.role === 'user').length;
      const adminRoleCount = allUsers.filter((u) => u.role === 'admin').length;

      setUserCount(userRoleCount);
      setAdminCount(adminRoleCount);
      setTotalCount(res.data.total || allUsers.length);
    } catch (error) {
      console.error('Error fetching user stats:', error);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Total Users"
            value={totalCount}
            icon={<PeopleAltIcon />}
            color="#1976d2"
            bg="#e3f2fd"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Regular Users"
            value={userCount}
            icon={<PersonIcon />}
            color="#2e7d32"
            bg="#e8f5e9"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Admins"
            value={adminCount}
            icon={<AdminPanelSettingsIcon />}
            color="#f57c00"
            bg="#fff3e0"
          />
        </Grid>
      </Grid>
    </Box>
  );
}

function StatCard({ title, value, icon, color, bg }) {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        borderLeft: `6px solid ${color}`,
        backgroundColor: bg,
      }}
    >
      <Avatar sx={{ bgcolor: color }}>{icon}</Avatar>
      <Box>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="h5" fontWeight="bold">
          {value}
        </Typography>
      </Box>
    </Paper>
  );
}
