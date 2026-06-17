import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar glass-card">
      <div className="sidebar-brand">SVCET Portal</div>
      <nav className="sidebar-nav">
        {user?.role === 'staff' || user?.role === 'admin' ? (
          <>
            <NavLink to="/staff-dashboard" className={({ isActive }) => isActive ? 'active' : ''}>🏠 Staff Home</NavLink>
            <NavLink to="/mark-attendance" className={({ isActive }) => isActive ? 'active' : ''}>📋 Mark Attendance</NavLink>
            <NavLink to="/upload-notes" className={({ isActive }) => isActive ? 'active' : ''}>📤 Upload Notes</NavLink>
            <NavLink to="/students" className={({ isActive }) => isActive ? 'active' : ''}>👨‍🎓 View Students</NavLink>
            <NavLink to="/staff-finder" className={({ isActive }) => isActive ? 'active' : ''}>🔍 Staff Finder</NavLink>
            <NavLink to="/qa" className={({ isActive }) => isActive ? 'active' : ''}>💬 Forum (Q&A)</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>🏠 Home</NavLink>
            <NavLink to="/attendance" className={({ isActive }) => isActive ? 'active' : ''}>📊 My Attendance</NavLink>
            <NavLink to="/schedule" className={({ isActive }) => isActive ? 'active' : ''}>📅 My Schedule</NavLink>
            <NavLink to="/notes" className={({ isActive }) => isActive ? 'active' : ''}>📁 My Notes</NavLink>
            <NavLink to="/staff-finder" className={({ isActive }) => isActive ? 'active' : ''}>🔍 Staff Finder</NavLink>
            <NavLink to="/mess-menu" className={({ isActive }) => isActive ? 'active' : ''}>🍴 Mess Menu</NavLink>
            <NavLink to="/gpa-calculator" className={({ isActive }) => isActive ? 'active' : ''}>🎓 GPA Calculator</NavLink>
            <NavLink to="/qa" className={({ isActive }) => isActive ? 'active' : ''}>💬 Forum (Q&A)</NavLink>
          </>
        )}
      </nav>
      <div className="sidebar-footer">
        <div className="user-tab">
          <small>{user?.role}</small>
          <p>{user?.name}</p>
        </div>
        <button onClick={onLogout} className="btn logout-btn">Logout</button>
      </div>
    </aside>
  );
};

export default Sidebar;
