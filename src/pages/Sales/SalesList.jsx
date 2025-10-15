import React from 'react'
import { Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'

const demoSales = [
  { id: 1, customer: 'Ali Khan', device: 'SIM123', price: 5000, renewal: 1000 },
  { id: 2, customer: 'Sara Ahmed', device: 'DEV456', price: 7000, renewal: 1500 },
]

export default function SalesList(){
  return (
    <div>
      <Typography variant="h5">My Sales</Typography>
      <Paper sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Device</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Renewal</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {demoSales.map((row)=>(
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.customer}</TableCell>
                <TableCell>{row.device}</TableCell>
                <TableCell>{row.price}</TableCell>
                <TableCell>{row.renewal}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </div>
  )
}
