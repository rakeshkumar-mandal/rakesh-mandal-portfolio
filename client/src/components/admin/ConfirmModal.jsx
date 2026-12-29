import { useEffect } from 'react';

export default function ConfirmModal({ open, title, message, confirmLabel = 'Delete', onConfirm, onCancel }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={onCancel}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        background: 'rgba(5, 8, 22, 0.72)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 400,
          background: 'var(--bg2)',
          border: '1px solid var(--border2)',
          borderRadius: 18,
          padding: 28,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
        }}
      >
        <h3
          id="confirm-modal-title"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 20,
            fontWeight: 700,
            marginBottom: 10,
          }}
        >
          {title}
        </h3>
        <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 24 }}>
          {message}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="btn-sm btn-sm-outline" onClick={onCancel} style={{ padding: '10px 18px' }}>
            Cancel
          </button>
          <button type="button" className="btn-danger" onClick={onConfirm} style={{ padding: '10px 18px' }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
