import React, { useState } from 'react';
import { Box, Typography, Button, Paper, Stack, LinearProgress } from '@mui/material';

const sampleQuestions = [
  { q: 'What is 2 + 2?', options: ['3', '4', '5'], answer: 1 },
  { q: 'Capital of France?', options: ['Berlin', 'Paris', 'Rome'], answer: 1 },
];

const QuizBattle = ({ group }) => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = idx => {
    if (idx === sampleQuestions[current].answer) setScore(score + 1);
    if (current + 1 < sampleQuestions.length) setCurrent(current + 1);
    else setShowResult(true);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3, borderRadius: 3, bgcolor: 'rgba(248,250,252,0.97)' }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: '#3b3b5c' }}>Quiz Battle: {group.name}</Typography>
      <LinearProgress variant="determinate" value={((current) / sampleQuestions.length) * 100} sx={{ mb: 2, height: 8, borderRadius: 5 }} />
      {showResult ? (
        <Box textAlign="center">
          <Typography variant="h5" color="success.main" fontWeight={700} mb={2}>Your Score: {score} / {sampleQuestions.length}</Typography>
        </Box>
      ) : (
        <Box>
          <Typography variant="subtitle1" fontWeight={600} mb={2}>{sampleQuestions[current].q}</Typography>
          <Stack spacing={2}>
            {sampleQuestions[current].options.map((opt, i) => (
              <Button key={i} variant="contained" color="primary" onClick={() => handleAnswer(i)} sx={{ fontWeight: 600 }}>
                {opt}
              </Button>
            ))}
          </Stack>
        </Box>
      )}
    </Paper>
  );
};

export default QuizBattle;
