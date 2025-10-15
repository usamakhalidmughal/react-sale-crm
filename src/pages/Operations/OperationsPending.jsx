import React from 'react'
import { Typography, Paper, List, ListItem, ListItemText } from '@mui/material'

const pending = [
  { id: 1, detail: 'Verify Sale for Ali Khan' },
  { id: 2, detail: 'Assign Device for Sara Ahmed' },
]

export default function OperationsPending(){
  return (
    <div>
      <Typography variant="h5">Pending Queries</Typography>
      <Paper sx={{ mt: 2 }}>
        <List>
          {pending.map((q)=>(
            <ListItem key={q.id}>
              <ListItemText primary={q.detail} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </div>
  )
}
