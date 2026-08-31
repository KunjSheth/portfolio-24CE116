import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home } from 'lucide-react';

// Practical 2 Supplementary: 404 Not Found Custom Route Component
function NotFound() {
  return (
    <div style={{ maxWidth: '600px', margin: '3rem auto', textAlign: 'center' }}>
      <div className="glass-card">
        <div style={{ display: 'inline-flex', padding: '1.2rem', background: 'rgba(239, 68, 68, 0.15)', borderRadius: '50%', marginBottom: '1.2rem' }}>
          <AlertCircle size={54} color="#ef4444" />
        </div>

        <h1 style={{ fontSize: '3rem', color: '#ef4444', marginBottom: '0.5rem' }}>404</h1>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.8rem' }}>
          The path you attempted to access does not exist in the React Router configuration.
        </p>

        <Link to="/" className="btn btn-primary" style={{ gap: '0.5rem' }}>
          <Home size={18} /> Return to Homepage
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
