import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { NavLink } from 'react-router-dom';

const StaffDashboard = () => {
  const { user } = useContext(AuthContext);

  const tools = [
    { icon: '📊', title: 'Mark Attendance', desc: 'Record today\'s subject-wise attendance for your class.', path: '/mark-attendance' },
    { icon: '📁', title: 'Upload Notes', desc: 'Share lecture materials, PDFs, and slides with students.', path: '/upload-notes' },
    { icon: '👨‍🎓', title: 'View Students', desc: 'Check student list and manage classes.', path: '/students' },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Staff Control Center" />
        <div className="content-surface animate-fade-in">
          <div style={{ marginBottom: '40px' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>
              Welcome, {user?.name}
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>Manage your classes, materials, and student queries.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
            {tools.map((tool, i) => (
              <NavLink key={i} to={tool.path} style={{ textDecoration: 'none' }}>
                <div className="glass-card" style={{ padding: '35px', cursor: 'pointer' }}>
                  <span style={{ fontSize: '2.5rem' }}>{tool.icon}</span>
                  <h3 style={{ margin: '15px 0 10px 0' }}>{tool.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{tool.desc}</p>
                  <div style={{ marginTop: '20px', color: 'var(--primary)', fontWeight: '700', fontSize: '0.85rem' }}>
                    Go to module →
                  </div>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StaffDashboard;
