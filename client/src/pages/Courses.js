
import React from 'react';
import { useCourseProgress } from '../hooks/useCourseProgress';
import { Box, Grid, Typography, Card, CardContent, CardMedia, Button, Chip, Avatar, LinearProgress } from '@mui/material';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const mockCourses = [
  {
    id: 'os',
    title: 'Operating Systems',
    description: 'Learn about process management, memory, and system architecture',
    teacher: 'Prof. Michael Chen',
    duration: '10 weeks',
    lessons: 6,
    progress: 40,
    category: 'Computer Science',
    rating: 4.8,
    lessonsList: [
      { title: 'What is an Operating System?', url: 'https://www.youtube.com/watch?v=ACsLvXuaKxw', duration: '12:10' },
      { title: 'Introduction to OS', url: 'https://www.youtube.com/watch?v=vBURTt97EkA', duration: '15:30' },
      { title: 'Complete OS in one shot', url: 'https://www.youtube.com/watch?v=3obEP8eLsCw', duration: '22:15' },
      { title: 'OS course for beginners', url: 'https://www.youtube.com/watch?v=yK1uBHPdp30', duration: '18:45' },
      { title: 'Fundamentals of OS', url: 'https://www.youtube.com/watch?v=dOiA2nNJpc0', duration: '25:20' },
      { title: 'Computer basics & OS', url: 'https://www.youtube.com/watch?v=fkGCLIQx1MI', duration: '20:00' },
    ],
  },

  
  {
  id: 'dbms',
  title: 'Database Management Systems',
  description: 'Full DBMS course from basics to advanced concepts by Learn Coding (27 videos).',
  teacher: 'Learn Coding',
  duration: '8 weeks',
  lessons: 27,
  progress: 0,
  category: 'Computer Science',
  rating: 4.8,
  lessonsList: [
    { title: 'DBMS Introduction', url: 'https://www.youtube.com/watch?v=H9ICBRHz7Lo', duration: '20' },
   { title: 'What is RDBMS', url: 'https://youtu.be/pFfXhCMlkdk?si=IjX6B6bJEwh7m3l2', duration: '5' },
    { title: 'Difference between RDBMS & Non-RDBMS', url: 'https://youtu.be/o3vLg8SBMos?si=8bQG8GhcsEyhbcFt', duration: '4' },
    { title: 'DBMS Relationship & Types', url: 'https://youtu.be/zaq6aR1S_c8?si=cY-EBk0zEehNBSZI', duration: '10' },
    { title: 'What is Schema', url: 'https://youtu.be/w7i7SjMCUdY?si=Oxyqd-kbncdEez6Q', duration: '7' },
    // ...existing code for remaining lessons...
  ]
},

];


const Courses = () => {
  const { user } = useAuth();
  const [selected, setSelected] = React.useState(1); // Courses tab
  const navigate = useNavigate();

  const handleCourseClick = (id) => {
    navigate(`/courses/${id}`);
  };

  // Helper to get YouTube thumbnail from first video link
  const getYouTubeThumbnail = (url) => {
    if (!url) return '';
    const match = url.match(/(?:youtu.be\/|youtube.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/);
    return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : '';
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f6f8fc' }}>
      <Sidebar selected={selected} onSelect={setSelected} />
      <Box sx={{ flexGrow: 1, p: 4 }}>
        <Typography variant="h4" fontWeight={700} mb={1}>All Courses</Typography>
        <Typography color="text.secondary" mb={3}>Discover and continue your learning journey</Typography>
        <Grid container spacing={3}>
          {mockCourses.map((course) => {
            const firstVideo = course.lessonsList && course.lessonsList.length > 0 ? course.lessonsList[0].url : null;
            const thumbnail = firstVideo ? getYouTubeThumbnail(firstVideo) : '';
            // Use per-user progress if logged in
            let progress = course.progress;
            let loading = false;
            const totalLessons = course.lessonsList ? course.lessonsList.length : 0;
            if (user && totalLessons > 0) {
              const { completedLessons, loading: progressLoading } = useCourseProgress(course.id, totalLessons);
              loading = progressLoading;
              progress = completedLessons ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
            }
            return (
              <Grid item xs={12} md={4} key={course.id}>
                <Card
                  sx={{
                    borderRadius: 5,
                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.03)',
                      boxShadow: '0 16px 40px 0 rgba(31, 38, 135, 0.22)',
                    },
                    bgcolor: '#fff',
                    overflow: 'hidden',
                  }}
                  onClick={() => handleCourseClick(course.id)}
                >
                  <Box sx={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="180"
                      image={thumbnail}
                      alt={course.title}
                      sx={{
                        width: '100%',
                        objectFit: 'cover',
                        borderTopLeftRadius: 20,
                        borderTopRightRadius: 20,
                        filter: 'brightness(0.92)',
                        transition: 'filter 0.2s',
                        '&:hover': { filter: 'brightness(1)' },
                      }}
                    />
                    {/* Gradient overlay */}
                    <Box sx={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: '60%',
                      background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(40,40,60,0.7) 100%)',
                      zIndex: 1,
                    }} />
                    {/* Category chip over image */}
                    <Chip
                      label={course.category}
                      size="small"
                      color="primary"
                      sx={{
                        position: 'absolute',
                        top: 14,
                        left: 14,
                        zIndex: 2,
                        bgcolor: 'rgba(255,255,255,0.92)',
                        color: '#333',
                        fontWeight: 600,
                        fontSize: 13,
                        boxShadow: 1,
                      }}
                    />
                    {/* Rating chip over image */}
                    <Chip
                      label={course.rating}
                      size="small"
                      icon={<span style={{ color: '#FFD700', fontSize: 18, marginLeft: 2 }}>★</span>}
                      sx={{
                        position: 'absolute',
                        top: 14,
                        right: 14,
                        zIndex: 2,
                        bgcolor: '#fffbe6',
                        fontWeight: 700,
                        fontSize: 13,
                        color: '#333',
                        boxShadow: 1,
                      }}
                    />
                  </Box>
                  <CardContent sx={{ pt: 2, pb: 2 }}>
                    <Typography variant="h6" fontWeight={800} sx={{ mb: 0.5, color: '#2d2d4d', letterSpacing: 0.2 }}>
                      {course.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={1} sx={{ minHeight: 36 }}>
                      {course.description}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 600, mr: 1 }}>
                        {course.duration}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 400, ml: 1 }}>
                        {course.lessons} lessons
                      </Typography>
                    </Box>
                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>Progress</Typography>
                      {loading ? (
                        <LinearProgress sx={{ height: 10, borderRadius: 5, background: '#e3eafe' }} />
                      ) : (
                        <LinearProgress
                          variant="determinate"
                          value={progress}
                          sx={{
                            height: 10,
                            borderRadius: 5,
                            background: '#e3eafe',
                            '& .MuiLinearProgress-bar': {
                              background: 'linear-gradient(90deg, #6a82fb, #fc5c7d)',
                            },
                          }}
                        />
                      )}
                    </Box>
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        mt: 1,
                        background: 'linear-gradient(90deg, #6a82fb, #fc5c7d)',
                        fontWeight: 700,
                        borderRadius: 2,
                        fontSize: 16,
                        boxShadow: '0 2px 8px 0 rgba(252,92,125,0.08)',
                        textTransform: 'none',
                        py: 1.2,
                        letterSpacing: 0.5,
                        '&:hover': {
                          background: 'linear-gradient(90deg, #fc5c7d, #6a82fb)',
                        },
                      }}
                    >
                      Continue Learning
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
};

export default Courses;
