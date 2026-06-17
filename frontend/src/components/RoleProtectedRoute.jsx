import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/**
 * RoleProtectedRoute
 * Usage: <RoleProtectedRoute allowedRoles={['admin']}><AdminPanel /></RoleProtectedRoute>
 * - Shows loading screen while session is verifying
 * - Redirects to /login if not authenticated
 * - Redirects to /dashboard if authenticated but wrong role
 */
const RoleProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#070b14', flexDirection: 'column', gap: '20px' }}>
        <div style={{ width: '40px', height: '40px', border: '3px solid rgba(99,102,241,0.1)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ color: '#64748b', letterSpacing: '2px', fontSize: '0.8rem' }}>VERIFYING ACCESS...</p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(user.role)) {
    // Redirect to their correct home instead of a generic error
    if (user.role === 'admin') return <Navigate to="/admin-panel" replace />;
    if (user.role === 'staff') return <Navigate to="/staff-dashboard" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default RoleProtectedRoute;
