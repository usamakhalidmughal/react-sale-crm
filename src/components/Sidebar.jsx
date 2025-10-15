import React from 'react'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Button from '@mui/material/Button'
import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'

const drawerWidth = 240

export default function Sidebar({ onLogout }){
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { 
          width: drawerWidth, 
          boxSizing: 'border-box', 
          top: 64,
          borderRadius: '0 20px 20px 0',
          backgroundColor: '#1e1e2f',
          color: '#fff'
        }
      }}
    >
      <Box sx={{ overflow: 'auto', mt: 2 }}>
        <List>
          {menuItems.map((item) => (
            <ListItemButton 
              key={item.text} 
              component={RouterLink} 
              to={item.to} 
              sx={{ borderRadius: '10px', my: 0.5, mx: 1 }}
            >
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ p:2 }}>
          <Button variant="contained" color="secondary" fullWidth onClick={onLogout}>
            Logout
          </Button>
        </Box>
      </Box>
    </Drawer>
  )
}

const menuItems = [
  { text: 'Dashboard', to: '/dashboard' },
  { text: 'New Sale', to: '/sales/new' },
  { text: 'Create Sale (Form)', to: '/sales/create' },
  { text: 'My Sales', to: '/sales/list' },
  { text: 'Customer Form', to: '/sales/customer' },
  { text: 'Operations', to: '/operations/pending' },
  { text: 'Inventory', to: '/inventory' },
  { text: 'Technician Jobs', to: '/technician/jobs' },
  { text: 'Notifications', to: '/notifications' }
]
