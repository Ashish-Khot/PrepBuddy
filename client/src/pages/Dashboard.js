

import React, { useState } from 'react';
import { Box, Grid, Typography, Card, CardContent, LinearProgress, Button, Paper, Avatar, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const mockCourses = [
  { name: 'Database Management Systems', teacher: 'Dr. Sarah Johnson', progress: 65, lessons: 24, img: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Operating Systems', teacher: 'Prof. Michael Chen', progress: 40, lessons: 20, img: 'https://randomuser.me/api/portraits/men/45.jpg' },
  { name: 'English Speaking', teacher: 'Emma Williams', progress: 80, lessons: 16, img: 'https://randomuser.me/api/portraits/women/65.jpg' },
];

const mockActivity = [
  { type: 'play', text: 'Completed "SQL Basics" video', detail: 'DBMS • 2 hours ago', color: 'primary.main' },
  { type: 'check', text: 'Scored 85% in OS Quiz', detail: 'Operating Systems • 1 day ago', color: 'success.main' },
  { type: 'note', text: 'Added notes for English Speaking', detail: 'English Speaking • 2 days ago', color: 'warning.main' },
  { type: 'star', text: 'Earned "Quick Learner" badge', detail: 'General • 3 days ago', color: 'secondary.main' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f6f8fc' }}>
      <Sidebar selected={selected} onSelect={setSelected} />
      <Box sx={{ flexGrow: 1, p: 4 }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Typography variant="h4" fontWeight={700} mb={1}>
            Welcome back, {user.displayName || user.email.split('@')[0]}! <span role="img" aria-label="wave">👋</span>
          </Typography>
          <Typography color="text.secondary" mb={3}>
            Ready to continue your learning journey today?
          </Typography>
          <Grid container spacing={3} mb={3}>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: '#e3eafe', boxShadow: 0 }}>
                <Typography variant="h6">62%</Typography>
                <Typography color="text.secondary">Overall Progress</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: '#f3eafe', boxShadow: 0 }}>
                <Typography variant="h6">3</Typography>
                <Typography color="text.secondary">Active Courses</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: '#eafcef', boxShadow: 0 }}>
                <Typography variant="h6">0</Typography>
                <Typography color="text.secondary">Completed</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card sx={{ p: 2, bgcolor: '#fff5e3', boxShadow: 0 }}>
                <Typography variant="h6">24h</Typography>
                <Typography color="text.secondary">Study Hours</Typography>
              </Card>
            </Grid>
          </Grid>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Paper sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 1 }}>
                <Typography variant="h6" fontWeight={700} mb={2}>Course Progress</Typography>
                {mockCourses.map((course, idx) => (
                  <Box key={course.name} mb={2}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Avatar src={course.img} sx={{ mr: 2 }} />
                      <Box>
                        <Typography fontWeight={600}>{course.name}</Typography>
                        <Typography variant="body2" color="text.secondary">{course.teacher}</Typography>
                      </Box>
                      <Box sx={{ flexGrow: 1 }} />
                      <Typography fontWeight={600}>{course.progress}%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={course.progress} sx={{ height: 8, borderRadius: 5, background: '#e3eafe', '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg, #6a82fb, #fc5c7d)' } }} />
                  </Box>
                ))}
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 1 }}>
                <Typography variant="h6" fontWeight={700} mb={2}>Recent Activity</Typography>
                {mockActivity.map((act, idx) => (
                  <Box key={idx} display="flex" alignItems="center" mb={2}>
                    <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: act.color, display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                      <span style={{ fontSize: 18 }}>{act.type === 'play' ? '▶️' : act.type === 'check' ? '✅' : act.type === 'note' ? '📝' : '🏅'}</span>
                    </Box>
                    <Box>
                      <Typography fontWeight={600}>{act.text}</Typography>
                      <Typography variant="body2" color="text.secondary">{act.detail}</Typography>
                    </Box>
                  </Box>
                ))}
              </Paper>
              <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 1, background: 'linear-gradient(90deg, #6a82fb, #fc5c7d)', color: 'white' }}>
                <Typography variant="h6" fontWeight={700}>Level 5 <span style={{ float: 'right' }}>Intermediate</span></Typography>
                <Typography mt={1}>Achievement Unlocked!</Typography>
                <Typography variant="body2">You’re on fire! Complete 3 more lessons to reach Level 6.</Typography>
                <LinearProgress variant="determinate" value={80} sx={{ height: 8, borderRadius: 5, background: '#fff', mt: 2, '& .MuiLinearProgress-bar': { background: '#fff' } }} />
              </Paper>
            </Grid>
          </Grid>
        </motion.div>
      </Box>
    </Box>
  );
};

export default Dashboard;
