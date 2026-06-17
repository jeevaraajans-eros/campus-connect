import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { staffAPI } from '../services/api';

const ClassStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    staffAPI.getAllStudents()
      .then(res => {
        setStudents(res.data.filter(u => u.role === 'student'));
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Student Directory" />
        <div className="content-surface animate-fade-in">
          <h2 style={{ marginBottom: '20px' }}>All Students</h2>
          {loading ? <p>Loading students...</p> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {students.map(student => (
                <div key={student._id} className="glass-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <h4 style={{ margin: 0 }}>{student.name}</h4>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.email}</p>
                    </div>
                  </div>
                  <div style={{ marginTop: '15px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px' }}>
                    <p style={{ fontSize: '0.9rem' }}>Questions Asked: <strong style={{color:'var(--primary)'}}>{student.questionsCount || 0}</strong></p>
                    <p style={{ fontSize: '0.9rem' }}>Answers Given: <strong style={{color:'var(--primary)'}}>{student.answersCount || 0}</strong></p>
                  </div>
                </div>
              ))}
              {students.length === 0 && <p>No students found.</p>}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ClassStudents;
