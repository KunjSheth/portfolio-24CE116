import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

// Practical 3: Error Message Component with Retry Button
function ErrorMessage({ message = 'An error occurred while loading data.', onRetry }) {
  return (
    <div
      style={{
        padding: '1.5rem 2rem',
        borderRadius: '12px',
        background: 'rgba(239, 68, 68, 0.1)',
        border: '1px solid rgba(239, 68, 68, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '1rem',
        margin: '1.5rem 0'
      }}
    >
      <AlertTriangle size={36} color="#ef4444" />
      <div>
        <h4 style={{ color: '#ef4444', marginBottom: '0.3rem', fontSize: '1.1rem' }}>
          API Request Failed
        </h4>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          {message}
        </p>
      </div>

      {onRetry && (
        <button onClick={onRetry} className="btn btn-secondary btn-sm" style={{ gap: '0.4rem' }}>
          <RefreshCw size={15} /> Retry Request
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
