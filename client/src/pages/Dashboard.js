

import React, { useState, useEffect } from 'react';
import { Box, Grid, Typography, Card, LinearProgress, Button, Paper, Avatar, IconButton, Tooltip, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
// import EventNoteIcon from '@mui/icons-material/EventNote';
import { motion } from 'framer-motion';
import { courses as allCourses } from '../data/courses';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, doc, getDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

// Helper for default avatars
const defaultAvatars = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/men/45.jpg',
  'https://randomuser.me/api/portraits/women/65.jpg',
];

// Event type icons/colors (should match Schedule.js)
const eventTypes = [
  { label: 'Study', color: '#22c55e', icon: '�' },
  { label: 'Test', color: '#fc5c7d', icon: '📝' },
  { label: 'Lecture', color: '#6a82fb', icon: '🎓' },
  { label: 'Assignment', color: '#fbbf24', icon: '�' },
];

const Dashboard = () => {
  // const { user } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);
  const [dashboard, setDashboard] = useState(null);
  const [courses, setCourses] = useState([]);
  const [courseProgress, setCourseProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [eventDialogOpen, setEventDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    // Fetch dashboard stats and recent activity from Firestore (optional, fallback to localStorage if not found)
    let dashboardData = {};
    try {
      const localDashboard = localStorage.getItem('userDashboard_' + user.uid);
      if (localDashboard) {
        dashboardData = JSON.parse(localDashboard);
      }
    } catch {}
    setDashboard(dashboardData);


    // Fetch course progress from Firestore
    const fetchProgress = async () => {
      let userCourseProgress = {};
      try {
        const userDocRef = doc(db, 'userProgress', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          userCourseProgress = userDoc.data();
        }
      } catch {}
      const progressArr = allCourses.map((course, idx) => {
        const completedLessons = userCourseProgress[course.id] || [];
        const totalLessons = course.lessonsList ? course.lessonsList.length : 0;
        const percent = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
        return {
          name: course.title,
          teacher: course.teacher,
          progress: percent,
          img: course.image,
        };
      });
      setCourseProgress(progressArr);
      setCourses(allCourses);
    };
    fetchProgress();

    // Fetch upcoming events from Firestore (next 7 days)
    const today = new Date();
    today.setHours(0,0,0,0);
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const q = query(collection(db, 'events'), where('userId', '==', user.uid));
    const unsub = onSnapshot(q, (snap) => {
      const allEvents = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const filtered = allEvents.filter(ev => {
        const evDate = new Date(ev.date);
        evDate.setHours(0,0,0,0);
        return evDate >= today && evDate <= nextWeek;
      }).map(ev => {
        // Attach icon/color based on type
        const typeObj = eventTypes.find(t => t.label === ev.type) || { color: '#6a82fb', icon: '📅' };
        return { ...ev, color: typeObj.color, icon: typeObj.icon };
      });
      setUpcomingEvents(filtered);
      setLoading(false);
    });
    return () => unsub();
  }, [user]);

  if (!user) {
    navigate('/login');
    return null;
  }

  if (loading) {
    return <Box sx={{ p: 6, textAlign: 'center' }}><Typography>Loading dashboard...</Typography></Box>;
  }

  // Calculate real-time dashboard values from courseProgress
  const overallProgress = courseProgress.length
    ? Math.round(courseProgress.reduce((sum, c) => sum + c.progress, 0) / courseProgress.length)
    : 0;
  const activeCoursesCount = courseProgress.filter(c => c.progress < 100).length;
  const completedCoursesCount = courseProgress.filter(c => c.progress === 100).length;
  const studyHours = dashboard.studyHours || 0;
  const recentActivity = dashboard.recentActivity || [];
  const level = dashboard.level || 1;
  const levelName = dashboard.levelName || 'Beginner';
  const lessonsToNextLevel = dashboard.lessonsToNextLevel || 0;
  const levelProgress = dashboard.levelProgress || 0;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f6f8fc' }}>
      <Sidebar selected={selected} onSelect={setSelected} />
      <Box sx={{ flexGrow: 1, p: { xs: 1, md: 3 }, pt: 0 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {/* Welcome Banner */}
          <Box sx={{ mb: 2, px: { xs: 2, md: 4 }, py: 2.5, borderRadius: 4, background: 'linear-gradient(90deg, #6a82fb 0%, #fc5c7d 100%)', boxShadow: '0 4px 24px 0 rgba(31,38,135,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 70 }}>
            <Box>
              <Typography variant="h5" fontWeight={800} sx={{ color: '#fff', mb: 0.5, fontSize: 26 }}>
                Welcome back, {user.displayName || user.email.split('@')[0]}! <span role="img" aria-label="wave">👋</span>
              </Typography>
              <Typography sx={{ color: '#f3f3f3', fontSize: 15 }}>Ready to continue your learning journey today?</Typography>
            </Box>
          </Box>
          {/* Stats Cards */}
          <Grid container spacing={2} mb={2}>
            <Grid item xs={6} md={3}>
              <Card sx={{ p: 2, borderRadius: 4, boxShadow: '0 2px 12px 0 rgba(31,38,135,0.10)', bgcolor: 'linear-gradient(135deg,#e3eafe 60%,#fff 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 100, transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 24px 0 rgba(31,38,135,0.18)' } }}>
                <TrendingUpIcon sx={{ fontSize: 30, color: '#6a82fb', mb: 1 }} />
                <Typography variant="h6" fontWeight={700}>{overallProgress}%</Typography>
                <LinearProgress variant="determinate" value={overallProgress} sx={{ width: '80%', height: 7, borderRadius: 4, mt: 1, background: '#fff', '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg,#6a82fb,#fc5c7d)' } }} />
                <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>Overall Progress</Typography>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card sx={{ p: 2, borderRadius: 4, boxShadow: '0 2px 12px 0 rgba(31,38,135,0.10)', bgcolor: 'linear-gradient(135deg,#f3eafe 60%,#fff 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 100, transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 24px 0 rgba(31,38,135,0.18)' } }}>
                <SchoolIcon sx={{ fontSize: 30, color: '#fc5c7d', mb: 1 }} />
                <Typography variant="h6" fontWeight={700}>{activeCoursesCount}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>Active Courses</Typography>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card sx={{ p: 2, borderRadius: 4, boxShadow: '0 2px 12px 0 rgba(31,38,135,0.10)', bgcolor: 'linear-gradient(135deg,#eafcef 60%,#fff 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 100, transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 24px 0 rgba(31,38,135,0.18)' } }}>
                <CheckCircleIcon sx={{ fontSize: 30, color: '#22c55e', mb: 1 }} />
                <Typography variant="h6" fontWeight={700}>{completedCoursesCount}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>Completed</Typography>
              </Card>
            </Grid>
            <Grid item xs={6} md={3}>
              <Card sx={{ p: 2, borderRadius: 4, boxShadow: '0 2px 12px 0 rgba(31,38,135,0.10)', bgcolor: 'linear-gradient(135deg,#fff5e3 60%,#fff 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 100, transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 24px 0 rgba(31,38,135,0.18)' } }}>
                <AccessTimeIcon sx={{ fontSize: 30, color: '#fbbf24', mb: 1 }} />
                <Typography variant="h6" fontWeight={700}>{studyHours}h</Typography>
                <LinearProgress variant="determinate" value={Math.min(studyHours, 100)} sx={{ width: '80%', height: 7, borderRadius: 4, mt: 1, background: '#fff', '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg,#fbbf24,#fc5c7d)' } }} />
                <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>Study Hours</Typography>
              </Card>
            </Grid>
          </Grid>
          {/* Main Content */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <Paper sx={{ p: 2.5, borderRadius: 4, mb: 2, boxShadow: '0 2px 12px 0 rgba(31,38,135,0.08)', bgcolor: '#fff' }}>
                <Typography variant="h6" fontWeight={800} mb={2} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SchoolIcon sx={{ fontSize: 22, color: '#6a82fb', mr: 1 }} /> Course Progress
                </Typography>
                {courseProgress.length === 0 && <Typography>No course progress yet.</Typography>}
                <Grid container spacing={2}>
                  {courseProgress.map((course, idx) => (
                    <Grid item xs={12} sm={6} key={course.name || idx}>
                      <Box sx={{ p: 2, borderRadius: 4, boxShadow: '0 2px 12px 0 rgba(31,38,135,0.08)', bgcolor: '#f8f9fb', display: 'flex', alignItems: 'center', gap: 2, transition: 'box-shadow 0.2s', ':hover': { boxShadow: '0 4px 24px 0 rgba(31,38,135,0.12)' } }}>
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700} fontSize={16} sx={{ mb: 0.5 }}>{course.name}</Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{course.teacher}</Typography>
                          <Box sx={{ position: 'relative', width: '100%', height: 22, display: 'flex', alignItems: 'center', mt: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={course.progress}
                              sx={{ height: 10, borderRadius: 6, background: '#e3eafe', transition: 'all 0.7s', '& .MuiLinearProgress-bar': { background: course.progress === 100 ? 'linear-gradient(90deg,#22c55e,#16a34a)' : 'linear-gradient(90deg,#6a82fb,#fc5c7d)', transition: 'all 0.7s' } }}
                            />
                            <Typography sx={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', fontWeight: 700, color: course.progress > 50 ? '#fff' : '#23232a', fontSize: 13, textShadow: course.progress > 50 ? '0 1px 4px #0002' : 'none' }}>{course.progress}%</Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                          <SchoolIcon sx={{ fontSize: 28, color: '#6a82fb', bgcolor: '#e3eafe', borderRadius: '50%', p: 0.5, mb: 1 }} />
                          <Button variant="contained" color={course.progress === 100 ? 'success' : 'primary'} endIcon={<ArrowForwardIcon />} sx={{ borderRadius: 50, fontWeight: 700, px: 2, py: 0.5, fontSize: 13, boxShadow: '0 2px 12px 0 rgba(79,140,255,0.18)', textTransform: 'none' }}>{course.progress === 100 ? 'Completed' : 'Continue'}</Button>
                        </Box>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
              <Paper sx={{ p: 2.5, borderRadius: 4, boxShadow: '0 2px 12px 0 rgba(31,38,135,0.08)', bgcolor: '#fff' }}>
                <Typography variant="h6" fontWeight={800} mb={2} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TrendingUpIcon sx={{ fontSize: 22, color: '#fc5c7d', mr: 1 }} /> Recent Activity
                </Typography>
                {recentActivity.length === 0 && <Typography>No recent activity yet.</Typography>}
                {recentActivity.map((act, idx) => (
                  <Box key={idx} display="flex" alignItems="center" mb={2}>
                    <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: act.color || 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                      <span style={{ fontSize: 18 }}>{act.icon || '📝'}</span>
                    </Box>
                    <Box>
                      <Typography fontWeight={600}>{act.text}</Typography>
                      <Typography variant="body2" color="text.secondary">{act.detail}</Typography>
                    </Box>
                  </Box>
                ))}
              </Paper>
            </Grid>
            {/* Level/Achievement card removed as requested */}
          </Grid>
        </motion.div>
      </Box>
    </Box>
  );
};

export default Dashboard;
