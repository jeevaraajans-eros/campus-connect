import React from 'react';

const LoadingSpinner = ({ message = 'Synchronizing data...' }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '300px',
      width: '100%'
    }}>
      <div className="spinner"></div>
      <p style={{ marginTop: '20px', color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '1px' }}>
        {message.toUpperCase()}
      </p>
      <style>{`
        .spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(99, 102, 241, 0.1);
          border-top-color: var(--primary);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
