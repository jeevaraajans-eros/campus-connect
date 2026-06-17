import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ title }) => {
  const { user } = useContext(AuthContext);

  return (
    <nav className="top-navbar glass-card">
      <div className="navbar-left" style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: '800', margin: 0 }}>
          {title}
        </h2>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>
          Portal Dashboard
        </span>
      </div>
      
      <div className="navbar-right">
        <div className="search-bar-mini glass-card">
            <span style={{ marginRight: '10px' }}>🔍</span>
            <input type="text" placeholder="Search resources..." style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '0.8rem' }} />
        </div>
        
        <div className="nav-profile">
            <div className="profile-info">
                <span className="profile-name">{user?.name}</span>
                <span className="profile-role">{user?.role}</span>
            </div>
            <div className="profile-avatar">
                {user?.name?.charAt(0)}
            </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
