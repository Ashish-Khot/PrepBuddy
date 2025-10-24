import React, { useState } from 'react';
import { Box, Typography, Paper, Button, TextField, Avatar, IconButton, Divider } from '@mui/material';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';

const Settings = () => {
  const [avatar, setAvatar] = useState(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Avatar upload handler
  const handleAvatarChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Save profile info
  const handleSaveProfile = () => {
    // TODO: Implement save logic (API call)
    alert('Profile updated!');
  };

  // Change password
  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    // TODO: Implement password change logic (API call)
    alert('Password updated!');
  };

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, bgcolor: '#f8f9fb', minHeight: '100vh' }}>
      <Typography variant="h4" fontWeight={800} mb={1}>Settings</Typography>
      <Typography color="text.secondary" mb={3}>Manage your account preferences</Typography>
      <Paper sx={{ p: 3, borderRadius: 3, mb: 3, boxShadow: 0 }}>
        <Typography variant="h6" fontWeight={700} mb={1}>Profile Information</Typography>
        <Typography color="text.secondary" mb={2}>Update your personal details</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Avatar src={avatar} sx={{ width: 64, height: 64 }} />
          <label htmlFor="avatar-upload">
            <input
              accept="image/*"
              id="avatar-upload"
              type="file"
              style={{ display: 'none' }}
              onChange={handleAvatarChange}
            />
            <Button variant="outlined" component="span" startIcon={<PhotoCamera />}>Change Avatar</Button>
          </label>
        </Box>
        <Typography color="text.secondary" fontSize={13} mb={2}>JPG, PNG or GIF, max 2MB</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }}>
          <TextField
            label="Full Name"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            InputProps={{ startAdornment: <PersonIcon sx={{ mr: 1, color: '#6a82fb' }} /> }}
          />
          <TextField
            label="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            InputProps={{ startAdornment: <EmailIcon sx={{ mr: 1, color: '#6a82fb' }} /> }}
          />
        </Box>
        <Button variant="contained" onClick={handleSaveProfile}>Save Changes</Button>
      </Paper>
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 0 }}>
        <Typography variant="h6" fontWeight={700} mb={1}>Change Password</Typography>
        <Typography color="text.secondary" mb={2}>Update your password to keep your account secure</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }}>
          <TextField
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
            InputProps={{ startAdornment: <LockIcon sx={{ mr: 1, color: '#6a82fb' }} /> }}
          />
          <TextField
            label="New Password"
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            InputProps={{ startAdornment: <LockIcon sx={{ mr: 1, color: '#6a82fb' }} /> }}
          />
          <TextField
            label="Confirm New Password"
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            InputProps={{ startAdornment: <LockIcon sx={{ mr: 1, color: '#6a82fb' }} /> }}
          />
        </Box>
        <Button variant="contained" color="primary" onClick={handleChangePassword}>Update Password</Button>
      </Paper>
    </Box>
  );
};

export default Settings;
