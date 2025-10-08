
import React, { useState } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { notesData } from '../data/notes';
import { Box, Typography, Avatar, LinearProgress, Button, CircularProgress } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useCourseProgress } from '../hooks/useCourseProgress';
import { useAuth } from '../context/AuthContext';

const mockCourses = [
  {
    id: 'os',
    title: 'Operating Systems',
    description: 'Learn about process management, memory, and system architecture',
    teacher: 'Prof. Michael Chen',
    duration: '10 weeks',
    lessons: 6,
    progress: 40,
    image: 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg',
    category: 'Computer Science',
    rating: 4.8,
    lessonsList: [
      { title: 'What is an Operating System?', url: 'https://www.youtube.com/watch?v=ACsLvXuaKxw', duration: '12:10', completed: true },
      { title: 'Introduction to OS', url: 'https://www.youtube.com/watch?v=vBURTt97EkA', duration: '15:30', completed: true },
      { title: 'Complete OS in one shot', url: 'https://www.youtube.com/watch?v=3obEP8eLsCw', duration: '22:15', completed: false },
      { title: 'OS course for beginners', url: 'https://www.youtube.com/watch?v=yK1uBHPdp30', duration: '18:45', completed: false },
      { title: 'Fundamentals of OS', url: 'https://www.youtube.com/watch?v=dOiA2nNJpc0', duration: '25:20', completed: false },
      { title: 'Computer basics & OS', url: 'https://www.youtube.com/watch?v=fkGCLIQx1MI', duration: '20:00', completed: false },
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
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    { title: 'Lecture 5', url: 'https://www.youtube.com/watch?v=3vF2y6y6k2g', duration: '21' },
    
  ]
} ,

];

const CourseDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const course = mockCourses.find((c) => c.id === id);

  const [selectedLesson, setSelectedLesson] = useState(0);
  const { user } = useAuth();
  let completedLessons = [], markLessonComplete = () => {}, loading = false;
  if (user) {
    ({ completedLessons, markLessonComplete, loading } = useCourseProgress(course.id, course.lessonsList.length));
  }

  if (!course) return <Typography>Course not found.</Typography>;
  if (!user) return <Box sx={{ p: 4, textAlign: 'center' }}><Typography>Please log in to track your progress.</Typography></Box>;
  if (loading) return <Box sx={{ p: 4, textAlign: 'center' }}><CircularProgress /></Box>;

  const completedCount = completedLessons.length;
  const progress = Math.round((completedCount / course.lessonsList.length) * 100);

  return (
  <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: '#f7f9fc', minHeight: '100vh' }}>
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        sx={{ mb: 3, fontWeight: 600, borderRadius: 2, color: '#23232a', borderColor: '#d1d5db', background: '#fff', px: 2, py: 1, fontSize: 16, boxShadow: 1, '&:hover': { background: '#f3f4f6', borderColor: '#6366f1', color: '#6366f1' } }}
        onClick={() => navigate('/courses')}
      >
        Back
      </Button>
  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 4, maxWidth: 1200, mx: 'auto', flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Main Video Player */}
  <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h4" fontWeight={700} sx={{ mb: 1, color: '#23232a', letterSpacing: 0.5 }}>{course.title}</Typography>
          <Typography color="#475569" mb={2} sx={{ fontSize: 17 }}>{course.description}</Typography>
          <Box sx={{ bgcolor: '#fff', borderRadius: 4, mb: 3, p: 2, boxShadow: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 340 }}>
            <iframe
              width="100%"
              height="320"
              src={course.lessonsList[selectedLesson].url.replace('watch?v=', 'embed/')}
              title={course.lessonsList[selectedLesson].title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ borderRadius: 12, background: '#181c23', boxShadow: '0 4px 16px rgba(60,60,120,0.10)' }}
            />
            <Typography mt={2} variant="h6" color="#23232a" fontWeight={700}>{course.lessonsList[selectedLesson].title}</Typography>
            <Typography color="#64748b">Duration: {course.lessonsList[selectedLesson].duration}</Typography>
          </Box>
          <Box sx={{ bgcolor: '#fff', borderRadius: 4, p: 3, boxShadow: 1, mb: 2 }}>
            <Typography variant="h6" fontWeight={700} sx={{ color: '#23232a' }}>{course.lessonsList[selectedLesson].title}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
              <Typography variant="body2" color="#6366f1" sx={{ fontWeight: 600 }}>{course.lessonsList[selectedLesson].duration}</Typography>
              <Box sx={{ mx: 1, color: '#94a3b8' }}>•</Box>
              <Typography variant="body2" color="#475569" sx={{ fontWeight: 600 }}>4.8 (234 reviews)</Typography>
            </Box>
            {/* Downloadable Notes Section */}
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight={700} mb={1}>Downloadable Notes & Resources</Typography>
              {notesData[course.id]?.length > 0 ? (
                notesData[course.id].map((note) => (
                  <Button
                    key={note.file}
                    variant="contained"
                    color="success"
                    href={note.file}
                    target="_blank"
                    download
                    sx={{ mb: 1, mr: 1 }}
                  >
                    {note.name}
                  </Button>
                ))
              ) : (
                <Typography color="#64748b">No notes/resources available for this course.</Typography>
              )}
            </Box>
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', color: 'success.main', fontWeight: 700 }}>
              {completedLessons.includes(selectedLesson) ? (
                <><span style={{ fontSize: 20 }}>✔️</span> Completed</>
              ) : (
                <Button size="small" variant="outlined" color="success" onClick={() => markLessonComplete(selectedLesson)}>
                  Mark as Complete
                </Button>
              )}
            </Box>
          </Box>
        </Box>
        {/* Sidebar: Progress and Lessons */}
        <Box sx={{ width: { xs: '100%', md: 340 }, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box sx={{ bgcolor: '#fff', borderRadius: 4, p: 3, boxShadow: 1 }}>
            <Typography variant="subtitle1" fontWeight={700} color="#23232a">Course Progress</Typography>
            <Typography color="#64748b" fontSize={14}>Overall Progress</Typography>
            <LinearProgress variant="determinate" value={progress} sx={{ height: 8, borderRadius: 5, my: 1, background: '#e3eafe', '& .MuiLinearProgress-bar': { background: '#6366f1' } }} />
            <Typography fontSize={14} color="#23232a">{completedCount} of {course.lessonsList.length} lessons completed</Typography>
          </Box>
          <Box sx={{ bgcolor: '#fff', borderRadius: 4, p: 3, boxShadow: 1, maxHeight: 420, overflowY: 'auto' }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2} sx={{ color: '#23232a' }}>Course Content</Typography>
            {course.lessonsList.map((lesson, idx) => (
              <Box
                key={lesson.url}
                onClick={() => setSelectedLesson(idx)}
                sx={{
                  display: 'flex', alignItems: 'center', mb: 1, p: 1.2, borderRadius: 2, cursor: 'pointer',
                  bgcolor: selectedLesson === idx ? '#e3eafe' : 'transparent',
                  color: selectedLesson === idx ? '#23232a' : '#23232a',
                  boxShadow: selectedLesson === idx ? 1 : 0,
                  transition: 'background 0.2s, color 0.2s',
                }}
              >
                <Box sx={{ width: 28, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {completedLessons.includes(idx) ? <span style={{ color: '#22c55e', fontSize: 20 }}>✔️</span> : <span style={{ color: '#6366f1', fontSize: 20 }}>▶️</span>}
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={selectedLesson === idx ? 700 : 500} fontSize={15} color="#23232a">{lesson.title}</Typography>
                  <Typography fontSize={13} color="#64748b">{lesson.duration}</Typography>
                </Box>
                <Typography fontSize={13} color="#94a3b8">#{idx + 1}</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ bgcolor: '#fff', borderRadius: 4, p: 3, boxShadow: 1 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2} sx={{ color: '#23232a' }}>Quick Actions</Typography>
            <Button fullWidth variant="outlined" color="success" sx={{ mb: 1, fontWeight: 600 }}>Take Quiz</Button>
            <Button fullWidth variant="outlined" color="primary" sx={{ mb: 1, fontWeight: 600 }}>Download Resources</Button>
            <Button fullWidth variant="outlined" color="secondary" sx={{ fontWeight: 600 }}>Discussion Forum</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default CourseDetail;