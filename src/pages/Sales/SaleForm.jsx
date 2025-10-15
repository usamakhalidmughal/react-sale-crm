import React, { useState, useEffect } from 'react'
import { Paper, Typography, TextField, Button, Box, MenuItem, Select, FormControl, InputLabel, IconButton } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'

export default function SaleForm(){
  const [customers, setCustomers] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState('')
  const [newCustomer, setNewCustomer] = useState({ idNumber:'', fullName:'', contactNumber:'', email:'', address:'', city:'' })
  const [cars, setCars] = useState([{ maker:'', model:'', color:'' }])
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [renewal, setRenewal] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('Cash')
  const [paymentStatus, setPaymentStatus] = useState('Pending')
  const [sales, setSales] = useState([])

  useEffect(()=>{
    const storedCust = JSON.parse(localStorage.getItem('customers') || '[]')
    setCustomers(storedCust)
    const storedSales = JSON.parse(localStorage.getItem('sales') || '[]')
    setSales(storedSales)
  },[])

  const addCar = () => setCars([...cars, { maker:'', model:'', color:'' }])
  const removeCar = (idx) => setCars(cars.filter((c,i)=>i!==idx))
  const updateCar = (idx, field, value) => {
    const copy = [...cars]; copy[idx][field]=value; setCars(copy)
  }

  const handleSaveCustomer = () => {
    if(!newCustomer.idNumber || !newCustomer.fullName){ alert('Provide ID and name'); return }
    const cust = {...newCustomer, id: Date.now()}
    const updated = [...customers, cust]
    setCustomers(updated)
    localStorage.setItem('customers', JSON.stringify(updated))
    setSelectedCustomer(cust.id)
    setNewCustomer({ idNumber:'', fullName:'', contactNumber:'', email:'', address:'', city:'' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!selectedCustomer){ alert('Select or add a customer'); return }
    if(cars.length===0){ alert('Add at least one car'); return }
    const sale = {
      id: Date.now(),
      customerId: selectedCustomer,
      cars,
      location,
      date,
      renewal,
      paymentMethod,
      paymentStatus
    }
    const updated = [...sales, sale]
    setSales(updated)
    localStorage.setItem('sales', JSON.stringify(updated))
    alert('Sale saved locally (demo)')
    // reset
    setCars([{ maker:'', model:'', color:'' }])
    setLocation('')
    setDate('')
    setRenewal('')
    setPaymentMethod('Cash')
    setPaymentStatus('Pending')
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Create Sale</Typography>
      <Paper sx={{ p:2 }}>
        <Box component="form" onSubmit={handleSubmit} sx={{ display:'flex', flexDirection:'column', gap:2 }}>
          <FormControl fullWidth>
            <InputLabel id="cust-label">Customer</InputLabel>
            <Select labelId="cust-label" value={selectedCustomer} label="Customer" onChange={(e)=>{
              setSelectedCustomer(e.target.value)
            }}>
              <MenuItem value="">-- Select existing --</MenuItem>
              {customers.map(c=> <MenuItem key={c.id} value={c.id}>{c.fullName} — {c.idNumber}</MenuItem>)}
              <MenuItem value="__new">+ Add New Customer</MenuItem>
            </Select>
          </FormControl>

          {selectedCustomer==='__new' && (
            <Paper sx={{ p:2 }} elevation={1}>
              <Typography variant="subtitle1">New Customer (demo)</Typography>
              <Box sx={{ display:'flex', flexDirection:'column', gap:1 }}>
                <TextField label="ID Number" value={newCustomer.idNumber} onChange={(e)=>setNewCustomer({...newCustomer, idNumber:e.target.value})} />
                <TextField label="Full Name" value={newCustomer.fullName} onChange={(e)=>setNewCustomer({...newCustomer, fullName:e.target.value})} />
                <TextField label="Contact Number" value={newCustomer.contactNumber} onChange={(e)=>setNewCustomer({...newCustomer, contactNumber:e.target.value})} />
                <TextField label="Email" value={newCustomer.email} onChange={(e)=>setNewCustomer({...newCustomer, email:e.target.value})} />
                <TextField label="Address" value={newCustomer.address} onChange={(e)=>setNewCustomer({...newCustomer, address:e.target.value})} />
                <TextField label="City" value={newCustomer.city} onChange={(e)=>setNewCustomer({...newCustomer, city:e.target.value})} />
                <Button variant="contained" onClick={handleSaveCustomer} sx={{ mt:1 }}>Save Customer</Button>
              </Box>
            </Paper>
          )}

          <Typography variant="subtitle1">Cars</Typography>
          {cars.map((car, idx)=>(
            <Paper sx={{ p:1, mb:1 }} key={idx}>
              <Box sx={{ display:'flex', gap:1, alignItems:'center' }}>
                <TextField label="Maker" value={car.maker} onChange={(e)=>updateCar(idx,'maker',e.target.value)} />
                <TextField label="Model" value={car.model} onChange={(e)=>updateCar(idx,'model',e.target.value)} />
                <TextField label="Color" value={car.color} onChange={(e)=>updateCar(idx,'color',e.target.value)} />
                <IconButton onClick={()=>removeCar(idx)} disabled={cars.length===1}><RemoveIcon /></IconButton>
              </Box>
            </Paper>
          ))}

          <Button variant="outlined" startIcon={<AddIcon />} onClick={addCar}>Add Another Car</Button>

          <TextField label="Location" value={location} onChange={(e)=>setLocation(e.target.value)} />
          <TextField label="Day/Date" type="date" InputLabelProps={{ shrink:true }} value={date} onChange={(e)=>setDate(e.target.value)} />
          <TextField label="Annual Renewal Amount" type="number" value={renewal} onChange={(e)=>setRenewal(e.target.value)} />

          <FormControl fullWidth>
            <InputLabel id="pay-method">Payment Method</InputLabel>
            <Select labelId="pay-method" value={paymentMethod} label="Payment Method" onChange={(e)=>setPaymentMethod(e.target.value)}>
              <MenuItem value="Cash">Cash</MenuItem>
              <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
              <MenuItem value="EasyPaisa">EasyPaisa</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="pay-status">Payment Status</InputLabel>
            <Select labelId="pay-status" value={paymentStatus} label="Payment Status" onChange={(e)=>setPaymentStatus(e.target.value)}>
              <MenuItem value="Paid">Paid</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
            </Select>
          </FormControl>

          <Button type="submit" variant="contained">Save Sale</Button>
        </Box>
      </Paper>

      <Typography variant="h6" sx={{ mt:3 }}>Saved Sales (demo)</Typography>
      <Paper sx={{ p:2, mt:1 }}>
        {sales.length===0 ? <div>No sales yet</div> : (
          <ul>
            {sales.map(s=> (
              <li key={s.id}>Sale #{s.id} - Customer: {customers.find(c=>c.id===s.customerId)?.fullName || 'Unknown'} - Cars: {s.cars.length} - Status: {s.paymentStatus}</li>
            ))}
          </ul>
        )}
      </Paper>
    </Box>
  )
}
