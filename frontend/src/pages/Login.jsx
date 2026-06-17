import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [localError, setLocalError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login, error, clearError, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    clearError();
    if (user) handleRedirection(user.role);
  }, [user]);

  const handleRedirection = (role) => {
    switch (role) {
      case 'admin': navigate('/admin-panel'); break;
      case 'staff': navigate('/staff-dashboard'); break;
      default: navigate('/dashboard'); // Student dashboard
    }
  };

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLocalError(null);
    try {
      const loggedInUser = await login(formData.email, formData.password);
      handleRedirection(loggedInUser.role);
    } catch (err) {
      setLocalError("Authentication failed. Please check your SVCET credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', padding: '20px' }}>
      <div className="glass-card animate-fade-in" style={{ padding: '40px', width: '100%', maxWidth: '450px' }}>
        <h2 style={{ marginBottom: '10px' }}>SVCET Central Login</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Access your personalized academic portal</p>
        
        {(error || localError) && (
          <div className="glass-card" style={{ color: 'var(--error)', marginBottom: '20px', padding: '15px', border: '1px solid var(--error)' }}>
            {localError || error}
          </div>
        )}
        
        <form onSubmit={onSubmit}>
          <div className="input-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Email Address</label>
            <input type="email" name="email" className="glass-card" style={{ width: '100%', padding: '12px' }} value={formData.email} onChange={onChange} required />
          </div>
          <div className="input-group" style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Password</label>
            <input type="password" name="password" className="glass-card" style={{ width: '100%', padding: '12px' }} value={formData.password} onChange={onChange} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
            {isSubmitting ? 'Verifying Identity...' : 'Sign In'}
          </button>
        </form>

        {/* Role info */}
        <div style={{
          marginTop: '20px',
          padding: '12px 16px',
          borderRadius: '12px',
          background: 'rgba(99,102,241,0.08)',
          border: '1px solid rgba(99,102,241,0.2)',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            🎓 Students &amp; 🏫 Staff — <strong style={{ color: 'var(--primary)' }}>Single login for everyone</strong>
          </span>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '4px 0 0' }}>
            Your role is automatically detected from your email
          </p>
        </div>

        {/* Register link */}
        <p style={{ marginTop: '22px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '700' }}>Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
