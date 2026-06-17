import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';

// Same regex the backend uses — detects roll number (e.g., 23td0684) anywhere in email
const STUDENT_ROLL_PATTERN = /\d{2}td\d{4}/i;

function detectRoleFromEmail(email) {
  if (!email) return null;
  const localPart = email.split('@')[0];
  return STUDENT_ROLL_PATTERN.test(localPart) ? 'student' : 'staff';
}

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // Auto-detect role as the user types their email
  const detectedRole = useMemo(() => detectRoleFromEmail(formData.email), [formData.email]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email.endsWith('@svcet.ac.in')) {
      return setError("Only @svcet.ac.in college emails are permitted.");
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await authAPI.signup(formData);
      alert(`✅ Account created! Your role: ${detectedRole?.toUpperCase()}. You can now log in.`);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '40px' }}>
      <div className="glass-card animate-fade-in" style={{ padding: '45px', width: '100%', maxWidth: '520px' }}>

        {/* Header */}
        <h2 style={{ fontWeight: '800', marginBottom: '8px' }}>Create Account</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '35px' }}>
          Register your official SVCET portal account
        </p>

        {/* Error Banner */}
        {error && (
          <div className="glass-card" style={{ color: '#f87171', padding: '15px', border: '1px solid rgba(239,68,68,0.4)', marginBottom: '25px', borderRadius: '12px' }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Full Name */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Full Name</label>
            <input type="text" name="name" placeholder="e.g. Jeeva Kumar"
              className="glass-card"
              style={{ width: '100%', padding: '13px 18px', background: 'rgba(255,255,255,0.04)' }}
              value={formData.name} onChange={onChange} required
            />
          </div>

          {/* Email */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>College Email</label>
            <input type="email" name="email" placeholder="e.g. 23td0684@svcet.ac.in"
              className="glass-card"
              style={{ width: '100%', padding: '13px 18px', background: 'rgba(255,255,255,0.04)' }}
              value={formData.email} onChange={onChange} required
            />
          </div>

          {/* Auto-detected Role Indicator */}
          {formData.email && formData.email.includes('@') && (
            <div className="glass-card animate-fade-in" style={{
              padding: '14px 18px',
              borderRadius: '12px',
              border: detectedRole === 'student'
                ? '1px solid rgba(34,197,94,0.4)'
                : '1px solid rgba(99,102,241,0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span style={{ fontSize: '1.3rem' }}>
                {detectedRole === 'student' ? '🎓' : '🏫'}
              </span>
              <div>
                <span style={{
                  fontWeight: '700',
                  fontSize: '0.85rem',
                  color: detectedRole === 'student' ? '#22c55e' : 'var(--primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {detectedRole === 'student' ? 'Student Account' : 'Staff Account'}
                </span>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '2px 0 0' }}>
                  {detectedRole === 'student'
                    ? 'Roll number detected — you will be registered as a student.'
                    : 'Non-roll-number email — you will be registered as staff.'}
                </p>
              </div>
            </div>
          )}

          {/* Password */}
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Password</label>
            <input type="password" name="password" placeholder="Min. 6 characters"
              className="glass-card"
              style={{ width: '100%', padding: '13px 18px', background: 'rgba(255,255,255,0.04)' }}
              value={formData.password} onChange={onChange} required minLength={6}
            />
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary"
            style={{ width: '100%', padding: '14px', fontSize: '1rem', marginTop: '5px', opacity: isSubmitting ? 0.7 : 1 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p style={{ marginTop: '25px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '700' }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
