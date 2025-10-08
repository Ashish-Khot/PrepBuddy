import React, { useState, useEffect } from "react";
import { exams } from "../data/exams";
import { questions } from "../data/questions";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Tooltip,
  Dialog,
  DialogContent,
  IconButton,
  TextField,
  InputAdornment,
  MenuItem,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import DescriptionIcon from "@mui/icons-material/Description";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CloseIcon from "@mui/icons-material/Close";
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import MCQTest from "../components/MCQTest";

const difficultyColor = {
  Easy: "success",
  Medium: "warning",
  Hard: "error",
};

const statusColor = {
  Available: "primary",
  Completed: "success",
  "In Progress": "warning",
};

const Tests = () => {
  const [open, setOpen] = useState(false);
  const [activeExam, setActiveExam] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [viewResultExam, setViewResultExam] = useState(null);
  // Reset all progress and dashboard stats on initial load
  useEffect(() => {
    localStorage.setItem("userExamProgress", JSON.stringify({}));
  }, []);
  const [userProgress, setUserProgress] = useState({});
  // Real-time dashboard stats
  const [dashboardStats, setDashboardStats] = useState({
    available: 0,
    completed: 0,
    attemptsUsed: 0,
    maxAttempts: 0,
    achievements: 0,
    achievementsArr: [],
  });

  // Load user progress from localStorage in real time
  useEffect(() => {
    const getUserProgress = () => {
      try {
        return JSON.parse(localStorage.getItem("userExamProgress") || "{}") || {};
      } catch {
        return {};
      }
    };
    setUserProgress(getUserProgress());
  }, [open, viewResultExam]);

  // Update dashboard stats in real time
  useEffect(() => {
    const getExamStatus = (exam) => {
      const progress = userProgress[exam.id];
      if (!progress) return "Available";
      if (progress.status === "Completed") return "Completed";
      if (progress.status === "In Progress") return "In Progress";
      return "Available";
    };
    const getExamScore = (exam) => {
      const progress = userProgress[exam.id];
      return progress && progress.score != null ? progress.score : null;
    };
    const getExamAttempts = (exam) => {
      const progress = userProgress[exam.id];
      return progress && progress.attempts ? progress.attempts : 0;
    };
    const availableTests = exams.filter(e => getExamStatus(e) === "Available").length;
    const inProgressTests = exams.filter(e => getExamStatus(e) === "In Progress").length;
    const completedTests = exams.filter(e => getExamStatus(e) === "Completed").length;
    const completedExamObjs = exams.filter(e => getExamStatus(e) === "Completed" && getExamScore(e) !== null);
    const avgScore = completedExamObjs.length ? `${Math.round(completedExamObjs.reduce((a, b) => a + getExamScore(b), 0) / completedExamObjs.length)}%` : "-";
    const totalAttemptsUsed = exams.reduce((sum, e) => sum + getExamAttempts(e), 0);
    const totalMaxAttempts = exams.reduce((sum, e) => sum + (e.maxAttempts || 0), 0);
    // Example achievements: first test, high score, all tests tried
    const achievementsArr = [];
    if (completedTests > 0) achievementsArr.push("First Test Completed");
    if (completedExamObjs.some(e => getExamScore(e) >= 80)) achievementsArr.push("Scored 80%+ in a Test");
    if (completedTests === exams.length) achievementsArr.push("All Tests Completed");
    setDashboardStats({
      available: availableTests,
      completed: completedTests,
      attemptsUsed: totalAttemptsUsed,
      maxAttempts: totalMaxAttempts,
      achievements: achievementsArr.length,
      achievementsArr,
    });
  }, [userProgress, open, viewResultExam]);

  // Save user progress to localStorage
  const saveUserProgress = (progress) => {
    setUserProgress(progress);
    localStorage.setItem("userExamProgress", JSON.stringify(progress));
  };

  // Compute dynamic status and score for each exam
  const getExamStatus = (exam) => {
    const progress = userProgress[exam.id];
    if (!progress) return "Available";
    if (progress.status === "Completed") return "Completed";
    if (progress.status === "In Progress") return "In Progress";
    return "Available";
  };
  const getExamScore = (exam) => {
    const progress = userProgress[exam.id];
    return progress && progress.score != null ? progress.score : null;
  };
  const getExamAttempts = (exam) => {
    const progress = userProgress[exam.id];
    return progress && progress.attempts ? progress.attempts : 0;
  };

  // Dashboard stats
  const availableTests = exams.filter(e => getExamStatus(e) === "Available").length;
  const inProgressTests = exams.filter(e => getExamStatus(e) === "In Progress").length;
  const completedTests = exams.filter(e => getExamStatus(e) === "Completed").length;
  const completedExamObjs = exams.filter(e => getExamStatus(e) === "Completed" && getExamScore(e) !== null);
  const avgScore = completedExamObjs.length ? `${Math.round(completedExamObjs.reduce((a, b) => a + getExamScore(b), 0) / completedExamObjs.length)}%` : "-";
  const totalAttemptsUsed = exams.reduce((sum, e) => sum + getExamAttempts(e), 0);
  const totalMaxAttempts = exams.reduce((sum, e) => sum + (e.maxAttempts || 0), 0);
  // Example achievements: first test, high score, all tests tried
  const achievementsArr = [];
  if (completedTests > 0) achievementsArr.push("First Test Completed");
  if (completedExamObjs.some(e => getExamScore(e) >= 80)) achievementsArr.push("Scored 80%+ in a Test");
  if (completedTests === exams.length) achievementsArr.push("All Tests Completed");
  const achievements = achievementsArr.length;

  const handleStart = (exam, isRetake = false) => {
    // Mark as in progress, but do NOT increment attempts here
    const progress = { ...userProgress };
    progress[exam.id] = {
      ...(progress[exam.id] || {}),
      status: "In Progress",
      // attempts will be incremented after submission
    };
    saveUserProgress(progress);
    setActiveExam(exam);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setActiveExam(null);
  };
  const handleComplete = (score, total, details) => {
    // Mark as completed and increment attempts here
    const progress = { ...userProgress };
    const prevAttempts = getExamAttempts(activeExam);
    progress[activeExam.id] = {
      status: "Completed",
      score: Math.round((score / total) * 100),
      attempts: prevAttempts + 1,
      lastResult: { score, total, details },
    };
    saveUserProgress(progress);
    setOpen(false);
    setActiveExam(null);
    setViewResultExam(activeExam);
  };
  const handleViewResults = (exam) => {
    setViewResultExam(exam);
  };
  const handleCloseResults = () => {
    setViewResultExam(null);
  };


  // Determine which exams have questions
  const examHasQuestions = (exam) => {
    if (exam.subject === "Operating Systems") {
      return questions.filter(q => q.course === "OS").length > 0;
    }
    // For other subjects, always false (until you add questions)
    return false;
  };

  // Mark exams with no questions as In Progress (locked)
  const filteredExams = exams
    .map(exam => {
      if (!examHasQuestions(exam)) {
        return { ...exam, status: "In Progress", locked: true };
      }
      return { ...exam, locked: false };
    })
    .filter((exam) => {
      const matchesSearch = exam.title.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "All" || getExamStatus(exam) === filter;
      // Only show OS test if only OS questions exist
      if (questions.every(q => q.course === "OS")) {
        return exam.subject === "Operating Systems" && matchesSearch && matchesFilter;
      }
      return matchesSearch && matchesFilter;
    });

  // ...existing code... (dashboard stats are now defined above for the new dashboard)

  return (
    <Box sx={{ p: { xs: 1, md: 4 }, bgcolor: "#f7faff", minHeight: "100vh" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant="h4" fontWeight={700} mb={0.5}>
            Test Center
          </Typography>
          <Typography color="text.secondary" mb={0.5}>
            Practice tests and assessments
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            size="small"
            placeholder="Search tests..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
              sx: { bgcolor: '#fff', borderRadius: 2 }
            }}
            sx={{ minWidth: 200 }}
          />
          <TextField
            select
            size="small"
            value={filter}
            onChange={e => setFilter(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FilterListIcon />
                </InputAdornment>
              ),
              sx: { bgcolor: '#fff', borderRadius: 2 }
            }}
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="All">All Tests</MenuItem>
            <MenuItem value="Available">Available</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
          </TextField>
        </Box>
      </Box>
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            p: 2,
            bgcolor: "linear-gradient(120deg,#e3eafe,#b2f2ff)",
            borderRadius: 4,
            boxShadow: 6,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'scale(1.08)', boxShadow: 12 }
          }}>
            <PlayCircleFilledWhiteIcon sx={{ color: '#228be6', fontSize: 40, mb: 1, animation: 'pulse 1.5s infinite' }} />
            <Typography fontWeight={700} color="#228be6">Available</Typography>
            <Typography variant="h4" fontWeight={900} color="#228be6">{dashboardStats.available}</Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            p: 2,
            bgcolor: "linear-gradient(120deg,#d3f9d8,#b2f2bb)",
            borderRadius: 4,
            boxShadow: 6,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'scale(1.08)', boxShadow: 12 }
          }}>
            <AssignmentTurnedInIcon sx={{ color: '#51cf66', fontSize: 40, mb: 1, animation: 'pulse 1.5s infinite' }} />
            <Typography fontWeight={700} color="#51cf66">Completed</Typography>
            <Typography variant="h4" fontWeight={900} color="#51cf66">{dashboardStats.completed}</Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            p: 2,
            bgcolor: "linear-gradient(120deg,#fff0f6,#ffd6e0)",
            borderRadius: 4,
            boxShadow: 6,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'scale(1.08)', boxShadow: 12 }
          }}>
            <AccessTimeIcon sx={{ color: '#e64980', fontSize: 40, mb: 1, animation: 'pulse 1.5s infinite' }} />
            <Typography fontWeight={700} color="#e64980">Attempts Used</Typography>
            <Typography variant="h4" fontWeight={900} color="#e64980">{dashboardStats.attemptsUsed} / {dashboardStats.maxAttempts}</Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            p: 2,
            bgcolor: "linear-gradient(120deg,#fff3bf,#ffe066)",
            borderRadius: 4,
            boxShadow: 6,
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'scale(1.08)', boxShadow: 12 }
          }}>
            <EmojiEventsIcon sx={{ color: '#fab005', fontSize: 40, mb: 1, animation: 'pulse 1.5s infinite' }} />
            <Typography fontWeight={700} color="#fab005">Achievements</Typography>
            <Typography variant="h4" fontWeight={900} color="#fab005">{dashboardStats.achievements}</Typography>
            {dashboardStats.achievementsArr.length > 0 && (
              <Box sx={{ mt: 1 }}>
                {dashboardStats.achievementsArr.map((ach, idx) => (
                  <Typography key={idx} fontSize={13} color="#fab005">🏅 {ach}</Typography>
                ))}
              </Box>
            )}
          </Card>
        </Grid>
      </Grid>
      {/* Quick Action: Continue Last Test */}
      {inProgressTests > 0 && (
        <Box sx={{ mt: 2, mb: 2, textAlign: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{ fontWeight: 700, fontSize: 18, px: 5, py: 1.5, borderRadius: 3, background: 'linear-gradient(90deg,#6a82fb,#fc5c7d)' }}
            startIcon={<PlayCircleFilledWhiteIcon />}
            onClick={() => {
              // Find the first in-progress test and start it
              const inProg = exams.find(e => getExamStatus(e) === "In Progress");
              if (inProg) handleStart(inProg);
            }}
          >
            Continue Last Test
          </Button>
        </Box>
      )}
      <Grid container spacing={3}>
        {filteredExams.map((exam) => {
          const status = getExamStatus(exam);
          const score = getExamScore(exam);
          const attempts = getExamAttempts(exam);
          return (
            <Grid item xs={12} sm={6} md={4} key={exam.id}>
              <Card sx={{ p: 2, borderRadius: 4, boxShadow: 2, bgcolor: '#fff', minHeight: 240 }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="h6" fontWeight={700}>
                      {exam.title}
                    </Typography>
                    <Chip label={status} color={statusColor[status]} size="small" />
                  </Box>
                  <Typography color="text.secondary" fontSize={15} mb={1}>
                    {exam.subject}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                    <Tooltip title="Duration">
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <AccessTimeIcon fontSize="small" />
                        <span>{exam.subject === "Operating Systems" ? 12 : exam.duration} minutes</span>
                      </Box>
                    </Tooltip>
                    <Tooltip title="Questions">
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <DescriptionIcon fontSize="small" /> <span>{exam.questions} questions</span>
                      </Box>
                    </Tooltip>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                    <Chip label={exam.difficulty} color={difficultyColor[exam.difficulty]} size="small" />
                    <Typography color="text.secondary" fontSize={13}>{attempts}/{Math.max(attempts, exam.maxAttempts)} attempts</Typography>
                  </Box>
                  {/* Due date removed */}
                  {status === "Completed" && score != null && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                      <EmojiEventsIcon color="warning" fontSize="small" />
                      <Typography color="success.main" fontWeight={700} fontSize={15}>Score: {score}%</Typography>
                    </Box>
                  )}
                </CardContent>
                <CardActions>
                  {status === "Available" && !exam.locked && (
                    <Button fullWidth variant="contained" sx={{ background: "linear-gradient(90deg, #6a82fb, #fc5c7d)", color: "#fff", fontWeight: 700 }} onClick={() => handleStart(exam)}>
                      Start Test
                    </Button>
                  )}
                  {status === "In Progress" && !exam.locked && (
                    <Button fullWidth variant="contained" sx={{ background: "linear-gradient(90deg, #6a82fb, #fc5c7d)", color: "#fff", fontWeight: 700 }} onClick={() => handleStart(exam)}>
                      Continue Test
                    </Button>
                  )}
                  {exam.locked && (
                    <Button fullWidth variant="contained" color="warning" disabled sx={{ fontWeight: 700 }}>
                      No Questions Available
                    </Button>
                  )}
                  {status === "Completed" && (
                    <>
                      <Button fullWidth variant="outlined" color="success" sx={{ fontWeight: 700, mb: 1 }} onClick={() => handleViewResults(exam)}>
                        View Results
                      </Button>
                      <Button fullWidth variant="contained" color="primary" sx={{ fontWeight: 700 }} onClick={() => handleStart(exam, true)}>
                        Restart Test
                      </Button>
                    </>
                  )}
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogContent sx={{ p: 0, position: 'relative', bgcolor: 'background.default' }}>
          <IconButton onClick={handleClose} sx={{ position: 'absolute', top: 8, right: 8, zIndex: 2 }}>
            <CloseIcon />
          </IconButton>
          {activeExam && (
            <MCQTest
              amount={activeExam.questions}
              category={activeExam.subject === "Operating Systems" ? "OS" : activeExam.apiCategory}
              difficulty={activeExam.difficulty?.toLowerCase()}
              onComplete={handleComplete}
            />
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={!!viewResultExam} onClose={handleCloseResults} maxWidth="md" fullWidth>
        <DialogContent sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h5" fontWeight={700} mb={2}>Test Result</Typography>
          {viewResultExam && (
            <>
              <Typography variant="h6" mb={1}>{viewResultExam.title}</Typography>
              <Typography color="text.secondary" mb={2}>{viewResultExam.subject}</Typography>
              <Typography variant="h6" color="success.main" mb={2}>
                Score: {getExamScore(viewResultExam)}%
              </Typography>
              <Typography color="text.secondary" mb={2}>
                Attempts: {getExamAttempts(viewResultExam)} / {viewResultExam.maxAttempts}
              </Typography>
              {userProgress[viewResultExam.id]?.lastResult?.details && (
                <Box sx={{ textAlign: 'left', mt: 3, maxHeight: 350, overflowY: 'auto' }}>
                  {userProgress[viewResultExam.id].lastResult.details.map((res, idx) => (
                    <Box key={idx} sx={{ mb: 2, p: 2, borderRadius: 2, bgcolor: res.correct ? '#e6fcf5' : '#fff0f0' }}>
                      <Typography fontWeight={600} mb={0.5}>
                        Q{idx + 1}: {res.question.replace(/&quot;|&#039;/g, '"')}
                      </Typography>
                      <Typography fontSize={15} mb={0.5}>
                        Your answer: <b style={{ color: res.correct ? '#2b8a3e' : '#e03131' }}>{res.userAnswer ? res.userAnswer : <i>Not answered</i>}</b>
                      </Typography>
                      {!res.correct && (
                        <Typography fontSize={15} mb={0.5}>
                          Correct answer: <b style={{ color: '#1976d2' }}>{res.correctAnswer}</b>
                        </Typography>
                      )}
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                        {res.allAnswers.map((ans, i) => (
                          <span key={i} style={{
                            padding: '2px 8px',
                            borderRadius: 8,
                            background: ans === res.correctAnswer ? '#d0ebff' : '#f1f3f5',
                            color: ans === res.correctAnswer ? '#1976d2' : '#495057',
                            fontWeight: ans === res.userAnswer ? 700 : 400,
                          }}>{ans}</span>
                        ))}
                      </Box>
                    </Box>
                  ))}
                </Box>
              )}
              <Button variant="contained" onClick={handleCloseResults} sx={{ mt: 2 }}>Close</Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Tests;
