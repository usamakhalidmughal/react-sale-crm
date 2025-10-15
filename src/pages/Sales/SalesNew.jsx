import React from 'react'
import { Typography, TextField, Button, Paper, Box } from '@mui/material'

export default function SalesNew(){
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>New Sale</Typography>
      <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField label="Customer Name" fullWidth />
        <TextField label="Device ID" fullWidth />
        <TextField label="Price" fullWidth type="number" />
        <TextField label="Renewal Amount" fullWidth type="number" />
        <Button variant="contained" color="primary">Submit</Button>
      </Box>
    </Paper>
  )
}
