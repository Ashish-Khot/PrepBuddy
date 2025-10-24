import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, TextField, Button, Paper, Stack, CircularProgress } from '@mui/material';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';

const GroupChat = ({ group }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!group) return;
    setLoading(true);
    const q = query(collection(db, 'groups', group.id, 'messages'), orderBy('createdAt'));
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => doc.data()));
      setLoading(false);
    });
    return () => unsub();
  }, [group]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    await addDoc(collection(db, 'groups', group.id, 'messages'), {
      user: 'Me', // Replace with real user if available
      text: input,
      createdAt: serverTimestamp(),
    });
    setInput('');
  };

  return (
    <Paper elevation={3} sx={{ p: 2, mt: 3, borderRadius: 3, bgcolor: 'rgba(248,250,252,0.95)' }}>
      <Typography variant="h6" fontWeight={600} sx={{ mb: 2, color: '#3b3b5c' }}>Chat: {group.name}</Typography>
      <Box sx={{ minHeight: 60, mb: 2, maxHeight: 220, overflowY: 'auto' }}>
        <Stack spacing={1}>
          {loading ? (
            <CircularProgress size={24} />
          ) : (
            messages.map((m, i) => (
              <Box key={i} sx={{ bgcolor: '#e0e7ff', px: 2, py: 1, borderRadius: 2, alignSelf: m.user === 'Me' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                <Typography variant="body2" fontWeight={m.user === 'Me' ? 700 : 500} color={m.user === 'Me' ? 'primary.main' : 'text.primary'}>
                  {m.user}: {m.text}
                </Typography>
              </Box>
            ))
          )}
          <div ref={messagesEndRef} />
        </Stack>
      </Box>
      <Stack direction="row" spacing={1}>
        <TextField
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
          size="small"
          fullWidth
          variant="outlined"
          onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
        />
        <Button variant="contained" color="primary" onClick={sendMessage} sx={{ fontWeight: 600 }}>
          Send
        </Button>
      </Stack>
    </Paper>
  );
};

export default GroupChat;
