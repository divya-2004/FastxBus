import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import NavBar from './components/common/NavBar';
import Footer from './components/common/Footer';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import UserDashboard from './components/user/UserDashboard';
import SearchBus from './components/user/SearchBus';
import SelectSeats from './components/user/SelectSeats';
import BookingHistory from './components/user/BookingHistory';

import MakePayment from './components/user/MakePayment';
import OperatorDashboard from './components/operator/OperatorDashboard';
import ManageRoutes from './components/operator/ManageRoutes';
import ManageSchedules from './components/operator/ManageSchedules';
import AdminDashboard from './components/admin/AdminDashboard';
import ManageBookings from './components/admin/ManageBookings';
import ManageRoutesAdmin from './components/admin/ManageRoutes';
import ManageUsers from './components/admin/ManageUsers';
import ManageOperators from './components/admin/ManageOperators';
import Refund from './components/admin/Refund';
import Home from './components/common/Home'; 

import Back from './components/common/Back';
const ProtectedRoute = ({ children, allowedRoles }) => {
  const role = localStorage.getItem('role');
  if (!role) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(role)) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (<>
    <Router>
      <NavBar />
      
        <Routes>
          <Route path="/" element={<Home />} /> {/* New public homepage */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/user"
            element={<ProtectedRoute allowedRoles={['User']}><UserDashboard /></ProtectedRoute>}
          />
          <Route
            path="/user/search"
            element={<ProtectedRoute allowedRoles={['User']}><SearchBus /></ProtectedRoute>}
          />
          <Route
            path="/user/select-seats/:scheduleId"
            element={<ProtectedRoute allowedRoles={['User']}><SelectSeats /></ProtectedRoute>}
          />
          <Route
            path="/user/booking-history"
            element={<ProtectedRoute allowedRoles={['User']}><BookingHistory /></ProtectedRoute>}
          />
     
          <Route
            path="/user/make-payment/:bookingId"
            element={<ProtectedRoute allowedRoles={['User']}><MakePayment /></ProtectedRoute>}
          />
          <Route
            path="/operator"
            element={<ProtectedRoute allowedRoles={['Operator']}><OperatorDashboard /></ProtectedRoute>}
          />
          <Route
            path="/operator/manage-routes"
            element={<ProtectedRoute allowedRoles={['Operator']}><ManageRoutes /></ProtectedRoute>}
          />
          <Route
            path="/operator/manage-schedules"
            element={<ProtectedRoute allowedRoles={['Operator']}><ManageSchedules /></ProtectedRoute>}
          />
          <Route
            path="/admin"
            element={<ProtectedRoute allowedRoles={['Admin']}><AdminDashboard /></ProtectedRoute>}
          />
          <Route
            path="/admin/manage-users"
            element={<ProtectedRoute allowedRoles={['Admin']}><ManageUsers /></ProtectedRoute>}
          />
          <Route
            path="/admin/manage-operators"
            element={<ProtectedRoute allowedRoles={['Admin']}><ManageOperators /></ProtectedRoute>}
          />
          <Route
            path="/admin/manage-bookings"
            element={<ProtectedRoute allowedRoles={['Admin']}><ManageBookings /></ProtectedRoute>}
          />
          <Route
            path="/admin/manage-routes"
            element={<ProtectedRoute allowedRoles={['Admin']}><ManageRoutes /></ProtectedRoute>}
          />
          <Route
            path="/admin/manage-refund"
            element={<ProtectedRoute allowedRoles={['Admin']}><Refund /></ProtectedRoute>}
          />
          <Route path="*" element={<Navigate to="/" replace />} /> {/* Redirect unknown to home */}
        </Routes>
        <Back />
      
      <Footer />
    </Router>
    
    </>
  );
}

export default App;