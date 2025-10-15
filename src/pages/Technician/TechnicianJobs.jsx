import React from 'react'
import { Typography, Paper, List, ListItem, ListItemText } from '@mui/material'

const jobs = [
  { id: 1, customer: 'Ali Khan', location: 'Islamabad', devices: 2 },
  { id: 2, customer: 'Sara Ahmed', location: 'Lahore', devices: 1 },
]

export default function TechnicianJobs(){
  return (
    <div>
      <Typography variant="h5">Assigned Jobs</Typography>
      <Paper sx={{ mt: 2 }}>
        <List>
          {jobs.map((j)=>(
            <ListItem key={j.id}>
              <ListItemText primary={`${j.customer} - ${j.location}`} secondary={`Devices: ${j.devices}`} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </div>
  )
}
