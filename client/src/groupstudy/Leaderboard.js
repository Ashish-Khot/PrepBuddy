import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemAvatar, Avatar, ListItemText } from '@mui/material';

const mockLeaderboard = [
  { user: 'Alice', xp: 120 },
  { user: 'Bob', xp: 100 },
  { user: 'You', xp: 80 },
];

const Leaderboard = () => (
  <Paper elevation={3} sx={{ mt: 2, borderRadius: 3, p: 3, bgcolor: 'rgba(248,250,252,0.97)' }}>
    <Typography variant="h5" fontWeight={700} sx={{ mb: 2, color: '#3b3b5c' }}>Leaderboard</Typography>
    <List>
      {mockLeaderboard.map((entry, i) => (
        <ListItem key={i}>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: i === 0 ? 'gold' : i === 1 ? 'silver' : 'bronze', color: '#fff' }}>{entry.user[0]}</Avatar>
          </ListItemAvatar>
          <ListItemText primary={entry.user} secondary={`${entry.xp} XP`} />
        </ListItem>
      ))}
    </List>
  </Paper>
);

export default Leaderboard;
