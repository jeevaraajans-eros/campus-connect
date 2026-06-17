import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/Attendance.css';

const DUMMY_ATTENDANCE = {
  overall: {
    percentage: 78.5,
    total: 120,
    attended: 94,
    missed: 26
  },
  subjects: [
    { name: 'Computer Networks', attended: 22, total: 24, percentage: 91.6, type: 'Theory', absent: 2 },
    { name: 'Machine Learning', attended: 18, total: 25, percentage: 72.0, type: 'Practical', absent: 7 },
    { name: 'Software Engineering', attended: 28, total: 30, percentage: 93.3, type: 'Theory', absent: 2 },
    { name: 'Database Management', attended: 15, total: 21, percentage: 71.4, type: 'Practical', absent: 6 },
    { name: 'Theory of Computation', attended: 11, total: 20, percentage: 55.0, type: 'Theory', absent: 9 }
  ]
};

const Attendance = () => {
  const [data, setData] = useState(DUMMY_ATTENDANCE);
  const [loading, setLoading] = useState(false); // Set to false since we are using dummy data

  // Circular Progress calculations
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (data.overall.percentage / 100) * circumference;

  const getProgressColor = (percent) => {
    if (percent >= 85) return 'success';
    if (percent >= 75) return 'warning';
    return 'danger';
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Attendance Progress" />
        
        <div className="content-surface animate-fade-in">
          <header className="attendance-header">
            <div className="overall-stats-card glass-card">
              <div className="circular-progress-container">
                <svg className="circular-progress-svg">
                  <circle className="progress-bg" cx="90" cy="90" r={radius} />
                  <circle 
                    className={`progress-bar bg-${getProgressColor(data.overall.percentage)}`}
                    cx="90" 
                    cy="90" 
                    r={radius}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                  />
                </svg>
                <div className="progress-text">
                  <span className={`progress-percentage text-${getProgressColor(data.overall.percentage)}`}>
                    {data.overall.percentage}%
                  </span>
                  <span className="progress-label">Overall</span>
                </div>
              </div>

              <div className="stats-grid-compact">
                <div className="stat-item-mini glass-card">
                  <span className="stat-value-mini text-gradient">{data.overall.total}</span>
                  <span className="stat-label-mini">Total Classes</span>
                </div>
                <div className="stat-item-mini glass-card">
                  <span className="stat-value-mini text-success">{data.overall.attended}</span>
                  <span className="stat-label-mini">Attended</span>
                </div>
                <div className="stat-item-mini glass-card">
                  <span className="stat-value-mini text-danger">{data.overall.missed}</span>
                  <span className="stat-label-mini">Missed</span>
                </div>
              </div>
            </div>
          </header>

          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.3rem', fontWeight: '700' }}>Subject Analysis</h2>
          
          <div className="subject-attendance-grid">
            {data.subjects.map((sub, index) => {
              const colorClass = getProgressColor(sub.percentage);
              return (
                <div key={index} className="subject-card glass-card">
                  <div className="subject-type-badge">{sub.type}</div>
                  <div className="subject-info">
                    <span className="subject-name">{sub.name}</span>
                    <span className={`subject-percentage text-${colorClass}`}>
                      {sub.percentage}%
                    </span>
                  </div>

                  <div className="linear-progress-container">
                    <div 
                      className={`linear-progress-bar bg-${colorClass}`} 
                      style={{ width: `${sub.percentage}%` }}
                    />
                  </div>

                  <div className="subject-details">
                    <span>{sub.attended} Attended</span>
                    <span className="text-danger">{sub.absent} Absent</span>
                  </div>

                  {sub.percentage < 75 && (
                    <div className="low-attendance-warning">
                      ⚠️ Low Attendance: Needs attention
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Attendance;
