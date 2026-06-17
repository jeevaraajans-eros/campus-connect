import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import axios from 'axios';
import EventCarousel from '../components/EventCarousel';

const IMPORTANT_DATES = [
  {
    id: 1,
    title: 'Mid-Term Exams',
    date: 'Oct 15 - Oct 25',
    description: 'Fall semester mid-term examinations for all departments.',
    color: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.1)',
    border: 'rgba(244, 63, 94, 0.2)'
  },
  {
    id: 2,
    title: 'Project Submission',
    date: 'Nov 10',
    description: 'Final deadline for the capstone project phase 1.',
    color: '#6366f1',
    bg: 'rgba(99, 102, 241, 0.1)',
    border: 'rgba(99, 102, 241, 0.2)'
  },
  {
    id: 3,
    title: 'Cultural Fest',
    date: 'Dec 05',
    description: 'Annual cultural extravaganza featuring music, dance, and arts.',
    color: '#22c55e',
    bg: 'rgba(34, 197, 94, 0.1)',
    border: 'rgba(34, 197, 94, 0.2)'
  }
];

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ attendance: '0%', cgpa: '0.00' });
  const [isCritiLow, setIsCritLow] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    const token = localStorage.getItem('token');
    const config = { headers: { 'Authorization': `Bearer ${token}` } };
    try {
      setLoading(true);
      setError(null);
      
      const attRes = await axios.get('/api/attendance/report', config);
      const overall = attRes.data.overall?.percentage || '0%';
      
      // Use static value for CGPA if API not ready
      const staticAttendance = '60%';
      const staticCgpa = '8.75';
      setStats({ attendance: staticAttendance, cgpa: staticCgpa });
      
      // Check for Critical Shortage (< 75%)
      setIsCritLow(parseFloat(overall) < 75);

    } catch (err) { 
      console.error(err);
      setError('Failed to fetch student statistics.');
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = (name) => {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour >= 5 && hour < 12) {
      greeting = 'Good Morning';
    } else if (hour >= 12 && hour < 17) {
      greeting = 'Good Afternoon';
    } else if (hour >= 17 && hour < 22) {
      greeting = 'Good Evening';
    } else {
      greeting = 'Good Night';
    }
    
    return `${greeting}, ${name}`;
  };

  if (!user) return null;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title={`${getGreeting(user.name.split(' ')[0])}! ✨`} />
        
        <div className="content-surface animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingTop: '20px' }}>
          
          {/* MAIN LAYOUT */}
          <div className="main-layout" style={{ 
            display: 'flex', 
            gap: '20px', 
            flexWrap: 'wrap' 
          }}>
            {/* LEFT SECTION (70%) */}
            <div className="left-section" style={{ flex: '7 1 600px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
              
              <EventCarousel />

              <div className="glass-card" style={{ padding: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <span style={{ fontSize: '1.5rem' }}>📌</span>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Important Dates</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                  {IMPORTANT_DATES.map((dateItem) => (
                    <div key={dateItem.id} style={{ padding: '20px', background: dateItem.bg, borderRadius: '12px', border: `1px solid ${dateItem.border}` }}>
                      <div style={{ fontSize: '0.9rem', color: dateItem.color, fontWeight: '700', marginBottom: '5px' }}>{dateItem.title}</div>
                      <div style={{ fontWeight: '800', fontSize: '1.1rem', marginBottom: '10px', color: 'white' }}>{dateItem.date}</div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', opacity: 0.8 }}>{dateItem.description}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT SECTION (30%) */}
            <div className="right-section" style={{ flex: '3 1 300px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
              
              {loading ? (
                <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <div style={{ margin: '20px auto', width: '40px', height: '40px', border: '4px solid rgba(99, 102, 241, 0.2)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                  <p>Loading stats...</p>
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
              ) : error ? (
                <div className="glass-card" style={{ padding: '30px', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
                  <span style={{ fontSize: '2rem', display: 'block', marginBottom: '10px' }}>⚠️</span>
                  <p style={{ color: '#ef4444', fontWeight: '600' }}>{error}</p>
                  <button onClick={fetchDashboardData} style={{ marginTop: '15px', padding: '8px 16px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Retry</button>
                </div>
              ) : (
                <>
                  <div className="glass-card" style={{ 
                    padding: '30px', 
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '6rem', opacity: '0.05' }}>📊</div>
                    <h4 style={{ color: 'var(--text-muted)', marginBottom: '10px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Attendance</h4>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: 'white', 
                      width: '110px', 
                      height: '110px', 
                      borderRadius: '50%', 
                      border: `6px solid ${isCritiLow ? '#ef4444' : 'var(--primary)'}`,
                      marginBottom: '10px',
                      boxShadow: `0 0 15px ${isCritiLow ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)'}`
                    }}>
                      <h2 style={{ fontSize: '2rem', fontWeight: '900', color: isCritiLow ? '#ef4444' : 'white' }}>{stats.attendance}</h2>
                    </div>
                    {isCritiLow && (
                      <p style={{ color: '#ef4444', fontSize: '0.85rem', fontWeight: '600' }}>Shortage Detected!</p>
                    )}
                  </div>

                  <div className="glass-card" style={{ 
                    padding: '30px', 
                    textAlign: 'center',
                    background: 'linear-gradient(180deg, var(--glass) 0%, rgba(99, 102, 241, 0.05) 100%)'
                  }}>
                    <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '10px' }}>🏆</span>
                    <h4 style={{ color: 'var(--text-muted)', marginBottom: '5px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Current CGPA</h4>
                    <h2 style={{ 
                      fontSize: '2.8rem', 
                      fontWeight: '900', 
                      background: 'linear-gradient(to right, #fff, #a5b4fc)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>
                      {stats.cgpa}
                    </h2>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* BOTTOM SECTION - NAVIGATION CARDS */}
          <div className="bottom-section">
            <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '20px' }}>Quick Actions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
              
              <Link to="/attendance" style={{ textDecoration: 'none' }}>
                <div className="glass-card nav-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', transition: 'all 0.3s' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>
                    🙋‍♂️
                  </div>
                  <h4 style={{ color: 'white', fontWeight: '600' }}>Attendance</h4>
                </div>
              </Link>

              <Link to="/notes" style={{ textDecoration: 'none' }}>
                <div className="glass-card nav-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', transition: 'all 0.3s' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(244, 63, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>
                    📚
                  </div>
                  <h4 style={{ color: 'white', fontWeight: '600' }}>Notes</h4>
                </div>
              </Link>

              <Link to="/qa" style={{ textDecoration: 'none' }}>
                <div className="glass-card nav-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', transition: 'all 0.3s' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>
                    💬
                  </div>
                  <h4 style={{ color: 'white', fontWeight: '600' }}>Forum</h4>
                </div>
              </Link>

              <Link to="/performance" style={{ textDecoration: 'none' }}>
                <div className="glass-card nav-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', transition: 'all 0.3s' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '15px', background: 'rgba(234, 179, 8, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>
                    📈
                  </div>
                  <h4 style={{ color: 'white', fontWeight: '600' }}>Performance</h4>
                </div>
              </Link>

            </div>
          </div>

        </div>
      </main>
      <style>{`
        .nav-card:hover {
          background: rgba(255, 255, 255, 0.08) !important;
          transform: translateY(-8px) !important;
          border-color: rgba(255, 255, 255, 0.3) !important;
          box-shadow: 0 15px 30px rgba(0,0,0,0.3) !important;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
