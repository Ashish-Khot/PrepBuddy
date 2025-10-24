import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Paper, CircularProgress } from '@mui/material';
import { db } from '../firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const CollaborativeNotes = ({ group }) => {
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!group) return;
    const notesRef = doc(db, 'groups', group.id, 'notes', 'main');
    const unsub = onSnapshot(notesRef, (snapshot) => {
      setNotes(snapshot.exists() ? snapshot.data().text : '');
      setLoading(false);
    });
    return () => unsub();
  }, [group]);

  const handleChange = async (e) => {
    const value = e.target.value;
    setNotes(value);
    const notesRef = doc(db, 'groups', group.id, 'notes', 'main');
    await setDoc(notesRef, { text: value }, { merge: true });
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 3, borderRadius: 3, bgcolor: 'rgba(248,250,252,0.97)' }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: '#3b3b5c' }}>Collaborative Notes: {group.name}</Typography>
      {loading ? (
        <CircularProgress size={24} />
      ) : (
        <TextField
          value={notes}
          onChange={handleChange}
          multiline
          rows={6}
          fullWidth
          variant="outlined"
          sx={{ bgcolor: '#fff', borderRadius: 2 }}
        />
      )}
    </Paper>
  );
};

export default CollaborativeNotes;
