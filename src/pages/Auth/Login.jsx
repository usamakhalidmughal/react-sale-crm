import React, { useState } from 'react'
import { Box, TextField, Button, Typography, Paper } from '@mui/material'
import { motion } from 'framer-motion'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if(username === 'admin' && password === 'admin'){
      onLogin(true)
    } else {
      setError('Invalid credentials. Try admin/admin')
    }
  }

  return (
    <Box sx={{ 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(to right, #667eea, #764ba2)'
    }}>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <Paper elevation={10} sx={{ p: 4, borderRadius: 3, width: 350, textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>Welcome Back</Typography>
          <Typography variant="body2" gutterBottom>Please login to continue</Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField fullWidth label="Username" margin="normal" value={username} onChange={(e)=>setUsername(e.target.value)} />
            <TextField fullWidth type="password" label="Password" margin="normal" value={password} onChange={(e)=>setPassword(e.target.value)} />
            {error && <Typography color="error" variant="body2">{error}</Typography>}
            <Button fullWidth type="submit" variant="contained" sx={{ mt: 2 }}>Login</Button>
          </Box>
        </Paper>
      </motion.div>
    </Box>
  )
}
