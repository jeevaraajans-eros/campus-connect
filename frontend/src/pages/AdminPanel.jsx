import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import axios from 'axios';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get('http://localhost:5000/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Could not fetch users:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBan = async (userId, currentStatus) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://localhost:5000/api/admin/ban/${userId}`,
        { status: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchUsers();
    } catch (err) {
      alert("Action failed");
    }
  };

  const handleDeleteQuestion = async (qId) => {
    const token = localStorage.getItem('token');
    if (!window.confirm("Delete this question permanently?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/question/${qId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Question removed.");
    } catch (err) {
      alert("Could not delete question.");
    }
  };

  const roleColor = { admin: '#f43f5e', staff: '#6366f1', student: '#10b981' };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Admin Control Panel" />
        <div className="content-surface animate-fade-in">
          <div style={{ marginBottom: '40px' }}>
            <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>
              Campus Administration
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>Manage all users, content, and platform settings.</p>
          </div>

          {/* User Management Table */}
          <div className="glass-card" style={{ padding: '35px' }}>
            <h3 style={{ marginBottom: '25px' }}>👥 User Management</h3>
            {loading ? <p>Loading users...</p> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {users.map(u => (
                  <div key={u._id} className="glass-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: roleColor[u.role] || '#94a3b8', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: '800' }}>
                        {u.name?.charAt(0)}
                      </div>
                      <div>
                        <p style={{ fontWeight: '700' }}>{u.name}</p>
                        <small style={{ color: 'var(--text-muted)' }}>{u.email}</small>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: '800', padding: '4px 12px', borderRadius: '20px', background: roleColor[u.role] + '20', color: roleColor[u.role] }}>
                        {u.role?.toUpperCase()}
                      </span>
                      {u.role !== 'admin' && (
                        <button
                          className="btn"
                          onClick={() => handleBan(u._id, u.isBanned)}
                          style={{ fontSize: '0.8rem', padding: '8px 16px', background: u.isBanned ? '#10b981' : '#ef4444', color: 'white' }}
                        >
                          {u.isBanned ? '✅ Unban' : '🚫 Suspend'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
