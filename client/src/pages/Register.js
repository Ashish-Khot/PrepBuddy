

import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, InputAdornment, IconButton, Alert } from '@mui/material';
import { motion } from 'framer-motion';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebase';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      setSuccess('Registration successful! You can now log in.');
      setName(''); setEmail(''); setPassword(''); setConfirmPassword('');
    } catch (err) {
      console.log('Firebase registration error:', err);
      setError(err.message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8 }}>
        <motion.div initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
          <Typography variant="h4" gutterBottom>Register</Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
          <form onSubmit={handleRegister}>
            <TextField label="Full Name" fullWidth margin="normal" value={name} onChange={e => setName(e.target.value)} required />
            <TextField label="Email" type="email" fullWidth margin="normal" value={email} onChange={e => setEmail(e.target.value)} required />
            <TextField label="Password" type={showPassword ? 'text' : 'password'} fullWidth margin="normal" value={password} onChange={e => setPassword(e.target.value)} required 
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? '🙈' : '👁️'}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <TextField label="Confirm Password" type={showPassword ? 'text' : 'password'} fullWidth margin="normal" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
            <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>Register</Button>
          </form>
        </motion.div>
      </Box>
    </Container>
  );
};

export default Register;
