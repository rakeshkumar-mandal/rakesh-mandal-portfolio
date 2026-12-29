import { useEffect } from 'react';
import { FiCheckCircle, FiAlertCircle, FiX } from 'react-icons/fi';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '12px 18px',
        borderRadius: 12,
        fontSize: 14,
        fontWeight: 500,
        background: isError ? 'rgba(239, 68, 68, 0.16)' : 'rgba(16, 185, 129, 0.16)',
        border: `1px solid ${isError ? 'rgba(239, 68, 68, 0.45)' : 'rgba(16, 185, 129, 0.45)'}`,
        color: isError ? '#fca5a5' : '#6ee7b7',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        maxWidth: 360,
      }}
    >
      <span style={{ display: 'flex', fontSize: 18 }}>
        {isError ? <FiAlertCircle /> : <FiCheckCircle />}
      </span>
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button
        onClick={onClose}
        aria-label="Dismiss notification"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          fontSize: 16,
          display: 'flex',
          opacity: 0.8,
        }}
      >
        <FiX />
      </button>
    </div>
  );
}
