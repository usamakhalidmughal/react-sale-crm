import React from 'react'
import { Typography, Grid, Paper } from '@mui/material'

const stats = [
  { label: 'Available Stock', value: 120 },
  { label: 'Assigned Stock', value: 80 },
  { label: 'Returned Stock', value: 15 },
  { label: 'Dead Stock', value: 5 },
]

export default function Inventory(){
  return (
    <div>
      <Typography variant="h5">Inventory</Typography>
      <Grid container spacing={2} sx={{ mt: 1 }}>
        {stats.map((s)=>(
          <Grid item xs={12} md={3} key={s.label}>
            <Paper sx={{ p:2, textAlign:'center' }}>
              <Typography variant="h6">{s.label}</Typography>
              <Typography variant="h4">{s.value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </div>
  )
}
