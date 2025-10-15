import React, { useState, useEffect } from 'react'
import { Paper, Typography, TextField, Button, Box } from '@mui/material'

export default function CustomerForm(){
  const [customers, setCustomers] = useState([])
  const [form, setForm] = useState({
    idNumber: '',
    fullName: '',
    contactNumber: '',
    email: '',
    address: '',
    city: ''
  })

  useEffect(()=>{
    const stored = JSON.parse(localStorage.getItem('customers') || '[]')
    setCustomers(stored)
  },[])

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!form.idNumber || !form.fullName) {
      alert('Please provide ID number and full name')
      return
    }
    const newCust = {...form, id: Date.now()}
    const updated = [...customers, newCust]
    setCustomers(updated)
    localStorage.setItem('customers', JSON.stringify(updated))
    setForm({idNumber:'', fullName:'', contactNumber:'', email:'', address:'', city:''})
    alert('Customer saved locally (demo)')
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Customer Details</Typography>
      <Paper sx={{ p: 2, mt:2 }}>
        <Box component="form" onSubmit={handleSubmit} sx={{ display:'flex', flexDirection:'column', gap:2 }}>
          <TextField name="idNumber" label="ID Number" value={form.idNumber} onChange={handleChange} required />
          <TextField name="fullName" label="Full Name" value={form.fullName} onChange={handleChange} required />
          <TextField name="contactNumber" label="Contact Number" value={form.contactNumber} onChange={handleChange} />
          <TextField name="email" label="Email Address (Optional)" value={form.email} onChange={handleChange} />
          <TextField name="address" label="Address" value={form.address} onChange={handleChange} />
          <TextField name="city" label="City" value={form.city} onChange={handleChange} />
          <Button type="submit" variant="contained">Save Customer</Button>
        </Box>
      </Paper>

      <Typography variant="h6" sx={{ mt:3 }}>Saved Customers (demo)</Typography>
      <Paper sx={{ p:2, mt:1 }}>
        {customers.length===0 ? <div>No customers yet</div> : (
          <ul>
            {customers.map(c => (
              <li key={c.id}><strong>{c.fullName}</strong> — {c.idNumber} — {c.contactNumber} — {c.city}</li>
            ))}
          </ul>
        )}
      </Paper>
    </Box>
  )
}
