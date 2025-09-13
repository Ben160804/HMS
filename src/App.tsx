import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HotelProvider } from './context/HotelContext';
import Navbar from './components/Navbar';
import CustomerLayout from './components/CustomerLayout';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Services from './pages/Services';
import Reviews from './pages/Reviews';
import Bill from './pages/Bill';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminReservations from './pages/AdminReservations';
import AdminBilling from './pages/AdminBilling';
import AdminServices from './pages/AdminServices';
import AdminReports from './pages/AdminReports';
import AdminFeedback from './pages/AdminFeedback';
import './App.css';

function App() {
  return (
    <HotelProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<Landing />} />
            
            {/* Customer Routes */}
            <Route path="/customer" element={<CustomerLayout />}>
              <Route index element={<Home />} />
              <Route path="rooms" element={<Rooms />} />
              <Route path="services" element={<Services />} />
              <Route path="reviews" element={<Reviews />} />
              <Route path="bill" element={<Bill />} />
            </Route>
            
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/reservations" element={<AdminReservations />} />
            <Route path="/admin/billing" element={<AdminBilling />} />
            <Route path="/admin/services" element={<AdminServices />} />
            <Route path="/admin/reports" element={<AdminReports />} />
            <Route path="/admin/feedback" element={<AdminFeedback />} />
          </Routes>
        </div>
      </Router>
    </HotelProvider>
  );
}

export default App;