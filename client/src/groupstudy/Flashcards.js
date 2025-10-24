import React, { useState } from 'react';
import { Box, Typography, Paper, Button, Stack } from '@mui/material';

const initialCards = [
  { front: 'React', back: 'A JavaScript library for building UIs' },
  { front: 'JSX', back: 'JavaScript XML' },
];

const Flashcards = ({ group }) => {
  const [cards, setCards] = useState(initialCards);
  const [showBack, setShowBack] = useState(Array(initialCards.length).fill(false));

  const flipCard = idx => {
    setShowBack(showBack.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3, borderRadius: 3, bgcolor: 'rgba(248,250,252,0.97)' }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: '#3b3b5c' }}>Group Flashcards: {group.name}</Typography>
      <Stack spacing={2}>
        {cards.map((card, i) => (
          <Button key={i} onClick={() => flipCard(i)} variant="outlined" sx={{ py: 2, borderRadius: 2, fontWeight: 600, bgcolor: '#fff', boxShadow: 1 }}>
            {showBack[i] ? card.back : card.front}
          </Button>
        ))}
      </Stack>
    </Paper>
  );
};

export default Flashcards;
