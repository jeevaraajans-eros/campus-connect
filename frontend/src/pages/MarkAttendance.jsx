import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { staffAPI } from '../services/api';

const MarkAttendance = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    studentId: '',
    subjectId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    // Fetch all students. Staff can assign attendance to any student for simplicity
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.studentId || !formData.subjectId) {
        setMsg('Please fill all required fields');
        return;
      }
      const res = await staffAPI.markAttendance(formData);
      setMsg(res.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error marking attendance');
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Mark Attendance" />
        <div className="content-surface animate-fade-in">
          <div className="glass-card" style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>Record Attendance</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Mark daily attendance for students.</p>
            
            {msg && (
              <div className="glass-card" style={{ padding: '15px', border: '1px solid var(--primary)', color: 'white', marginBottom: '20px' }}>
                {msg}
              </div>
            )}

            {loading ? <p>Loading students...</p> : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px' }}>Select Student</label>
                  <select name="studentId" onChange={handleChange} value={formData.studentId} className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                    <option value="">-- Choose Student --</option>
                    {students.map(s => (
                      <option key={s._id} value={s._id} style={{ color: 'black' }}>{s.name} ({s.email})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px' }}>Subject Code / Name</label>
                  <input type="text" name="subjectId" onChange={handleChange} value={formData.subjectId} placeholder="e.g. CS101" className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px' }}>Date</label>
                  <input type="date" name="date" onChange={handleChange} value={formData.date} className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '8px' }}>Status</label>
                  <select name="status" onChange={handleChange} value={formData.status} className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                    <option value="Present" style={{ color: 'black' }}>Present</option>
                    <option value="Absent" style={{ color: 'black' }}>Absent</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Submit Attendance</button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarkAttendance;
