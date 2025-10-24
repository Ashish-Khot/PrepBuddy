import React, { useContext } from 'react';
import { Box, Typography, Grid, Paper, Button, Alert } from '@mui/material';
import GroupList from './GroupList';
import Leaderboard from './Leaderboard';
import { useAuth } from '../context/AuthContext';

const GroupStudyHome = () => {
  const { user, login, logout } = useAuth();
  return (
    <Box sx={{ p: { xs: 1, md: 4 }, minHeight: '100vh', bgcolor: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)' }}>
      <Typography variant="h3" fontWeight={700} sx={{ mb: 4, color: '#3b3b5c', textAlign: 'center', letterSpacing: 1 }}>
        Group Study
      </Typography>
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        {user ? (
          <>
            <Typography variant="body1" color="success.main">Logged in as {user.displayName || user.email}</Typography>
            <Button variant="outlined" color="secondary" onClick={logout} sx={{ ml: 2 }}>Logout</Button>
          </>
        ) : (
          <>
            <Typography variant="body2" color="warning.main">You are using the app anonymously.</Typography>
            <Button variant="contained" color="primary" onClick={login} sx={{ ml: 2 }}>Login</Button>
          </>
        )}
        <Alert severity="info" sx={{ mt: 2 }}>
          All features work with or without login. For best experience, log in with your real account. Video calls support up to 75 people per group.
        </Alert>
      </Box>
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} md={7}>
          <Paper elevation={4} sx={{ p: { xs: 2, md: 4 }, borderRadius: 4, minHeight: 400, bgcolor: 'rgba(255,255,255,0.95)' }}>
            <GroupList />
          </Paper>
        </Grid>
        <Grid item xs={12} md={5}>
          <Paper elevation={4} sx={{ p: { xs: 2, md: 4 }, borderRadius: 4, minHeight: 400, bgcolor: 'rgba(255,255,255,0.95)' }}>
            <Leaderboard />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default GroupStudyHome;
