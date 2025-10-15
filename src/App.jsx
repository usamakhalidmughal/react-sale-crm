import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import CssBaseline from '@mui/material/CssBaseline'
import Box from '@mui/material/Box'
import Topbar from './components/Topbar'
import Sidebar from './components/Sidebar'
import Login from './pages/Auth/Login'
import Dashboard from './pages/Dashboard'
import SalesNew from './pages/Sales/SalesNew'
import SalesList from './pages/Sales/SalesList'
import CustomerForm from './pages/Sales/CustomerForm'
import SaleForm from './pages/Sales/SaleForm'
import OperationsPending from './pages/Operations/OperationsPending'
import Inventory from './pages/Inventory/Inventory'
import TechnicianJobs from './pages/Technician/TechnicianJobs'
import NotificationsPage from './pages/Notifications'
import NotFound from './pages/NotFound'
import { AnimatePresence, motion } from 'framer-motion'

export default function App() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    setIsAuthenticated(loggedIn);
  }, []);

  const handleLogin = (status) => {
    setIsAuthenticated(status);
    localStorage.setItem('loggedIn', status);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('loggedIn');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      <CssBaseline />
      <Topbar />
      <Box sx={{ display: 'flex', pt: 8 }}>
        <Sidebar onLogout={handleLogout} />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
              <Route path="/sales/new" element={<PageWrapper><SalesNew /></PageWrapper>} />
              <Route path="/sales/create" element={<PageWrapper><SaleForm /></PageWrapper>} />
              <Route path="/sales/list" element={<PageWrapper><SalesList /></PageWrapper>} />
              <Route path="/sales/customer" element={<PageWrapper><CustomerForm /></PageWrapper>} />
              <Route path="/operations/pending" element={<PageWrapper><OperationsPending /></PageWrapper>} />
              <Route path="/inventory" element={<PageWrapper><Inventory /></PageWrapper>} />
              <Route path="/technician/jobs" element={<PageWrapper><TechnicianJobs /></PageWrapper>} />
              <Route path="/notifications" element={<PageWrapper><NotificationsPage /></PageWrapper>} />
              <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />

            </Routes>
          </AnimatePresence>
        </Box>
      </Box>
    </>
  )
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
