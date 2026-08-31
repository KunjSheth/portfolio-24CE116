import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

function Toast({ toasts = [], onClose }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? (
            <CheckCircle size={20} color="#10b981" />
          ) : (
            <AlertCircle size={20} color="#ef4444" />
          )}
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{toast.message}</span>
          <button
            onClick={() => onClose(toast.id)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Toast;
