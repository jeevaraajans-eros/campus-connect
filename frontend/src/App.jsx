import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Route Guards
import ProtectedRoute from './components/ProtectedRoute';
import RoleProtectedRoute from './components/RoleProtectedRoute';

// Public Pages
import Login from './pages/Login';
import Register from './pages/Register';

// Student Pages
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Notes from './pages/Notes';
import QA from './pages/QA';
import GPACalculator from './pages/GPACalculator';
import Schedule from './pages/Schedule';
import StaffFinder from './pages/StaffFinder';
import MealMap from './pages/MealMap';

// Staff Pages
import StaffDashboard from './pages/StaffDashboard';
import MarkAttendance from './pages/MarkAttendance';
import UploadNotes from './pages/UploadNotes';
import ClassStudents from './pages/ClassStudents';

// Admin Pages
import AdminPanel from './pages/AdminPanel';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>

          {/* ── PUBLIC ROUTES ── */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ── STUDENT ROUTES ── */}
          <Route path="/dashboard" element={
            <RoleProtectedRoute allowedRoles={['student']}>
              <Dashboard />
            </RoleProtectedRoute>
          } />
          <Route path="/attendance" element={
            <ProtectedRoute><Attendance /></ProtectedRoute>
          } />
          <Route path="/notes" element={
            <ProtectedRoute><Notes /></ProtectedRoute>
          } />
          <Route path="/qa" element={
            <ProtectedRoute><QA /></ProtectedRoute>
          } />
          <Route path="/gpa-calculator" element={
            <ProtectedRoute><GPACalculator /></ProtectedRoute>
          } />
          <Route path="/schedule" element={
            <ProtectedRoute><Schedule /></ProtectedRoute>
          } />
          <Route path="/staff-finder" element={
            <ProtectedRoute><StaffFinder /></ProtectedRoute>
          } />
          <Route path="/mess-menu" element={
            <ProtectedRoute><MealMap /></ProtectedRoute>
          } />

          {/* ── STAFF ROUTES ── */}
          <Route path="/staff-dashboard" element={
            <RoleProtectedRoute allowedRoles={['staff', 'admin']}>
              <StaffDashboard />
            </RoleProtectedRoute>
          } />
          <Route path="/mark-attendance" element={
            <RoleProtectedRoute allowedRoles={['staff', 'admin']}>
              <MarkAttendance />
            </RoleProtectedRoute>
          } />
          <Route path="/upload-notes" element={
            <RoleProtectedRoute allowedRoles={['staff', 'admin']}>
              <UploadNotes />
            </RoleProtectedRoute>
          } />
          <Route path="/students" element={
            <RoleProtectedRoute allowedRoles={['staff', 'admin']}>
              <ClassStudents />
            </RoleProtectedRoute>
          } />

          {/* ── ADMIN ROUTES ── */}
          <Route path="/admin-panel" element={
            <RoleProtectedRoute allowedRoles={['admin']}>
              <AdminPanel />
            </RoleProtectedRoute>
          } />

          {/* ── DEFAULT ── */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
