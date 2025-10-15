import React from 'react'
import { Typography, Paper, List, ListItem, ListItemText } from '@mui/material'

const notifications = [
  { id: 1, message: 'Renewal due for Ali Khan next week' },
  { id: 2, message: 'Low stock alert: SIM cards below threshold' },
  { id: 3, message: 'Device returned and re-added to inventory' },
]

export default function NotificationsPage(){
  return (
    <div>
      <Typography variant="h5">Notifications & Alerts</Typography>
      <Paper sx={{ mt: 2 }}>
        <List>
          {notifications.map((n)=>(
            <ListItem key={n.id}>
              <ListItemText primary={n.message} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </div>
  )
}
