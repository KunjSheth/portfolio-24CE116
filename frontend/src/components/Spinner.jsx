import React from 'react';
import { Loader2 } from 'lucide-react';

// Practical 3: Loading Spinner Component
function Spinner({ message = 'Fetching data from REST API...' }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        gap: '1rem',
        textAlign: 'center'
      }}
    >
      <Loader2
        size={40}
        color="var(--accent-color)"
        style={{ animation: 'spin 1s linear infinite' }}
      />
      <p style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>
        {message}
      </p>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Spinner;
