import React, { useState, useEffect } from 'react';
import { Box, Typography, List, ListItem, ListItemButton, ListItemText, Button, Paper, CircularProgress, Grid } from '@mui/material';
import GroupChat from './GroupChat';
import QuizBattle from './QuizBattle';
import CollaborativeNotes from './CollaborativeNotes';
import Flashcards from './Flashcards';
import Leaderboard from './Leaderboard';
import { db } from '../firebase';
import { collection, onSnapshot, addDoc } from 'firebase/firestore';

const GroupList = () => {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [showCall, setShowCall] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'groups'), (snapshot) => {
      setGroups(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) return;
    setCreating(true);
    await addDoc(collection(db, 'groups'), { name: newGroupName });
    setNewGroupName('');
    setCreating(false);
  };

  const handleStartCall = () => {
    setShowCall(true);
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} sx={{ mb: 2, color: '#3b3b5c' }}>My Groups</Typography>
      <Paper elevation={2} sx={{ mb: 2, borderRadius: 3 }}>
        {loading ? (
          <Box sx={{ p: 2, textAlign: 'center' }}><CircularProgress /></Box>
        ) : (
          <List>
            {groups.map(g => (
              <ListItem key={g.id} disablePadding>
                <ListItemButton selected={selectedGroup?.id === g.id} onClick={() => { setSelectedGroup(g); setShowCall(false); }}>
                  <ListItemText primary={g.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <input
          value={newGroupName}
          onChange={e => setNewGroupName(e.target.value)}
          placeholder="New group name"
          style={{ flex: 1, padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
        />
        <Button variant="contained" color="primary" disabled={creating} onClick={handleCreateGroup} sx={{ borderRadius: 3, fontWeight: 600 }}>
          {creating ? 'Creating...' : '+ Create Group'}
        </Button>
      </Box>
      {selectedGroup && (
        <Box sx={{ mt: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <GroupChat group={selectedGroup} />
              <Button variant="contained" color="secondary" fullWidth sx={{ mt: 2, fontWeight: 700, borderRadius: 3 }} onClick={handleStartCall}>
                Start Group Call
              </Button>
              {showCall && (
                <Box sx={{ mt: 2 }}>
                  <iframe
                    src={`https://meet.jit.si/${selectedGroup.id}`}
                    allow="camera; microphone; fullscreen; display-capture"
                    style={{ width: '100%', height: 400, border: 'none', borderRadius: 8 }}
                    title="Group Video Call"
                  />
                </Box>
              )}
            </Grid>
            <Grid item xs={12} md={6}>
              <QuizBattle group={selectedGroup} />
              <CollaborativeNotes group={selectedGroup} />
              <Flashcards group={selectedGroup} />
              <Leaderboard group={selectedGroup} />
            </Grid>
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default GroupList;
