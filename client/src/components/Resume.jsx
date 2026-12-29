import { useState, useEffect } from 'react';
import { FiDownload, FiEye, FiX } from 'react-icons/fi';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const RESUME_DOWNLOAD_URL = `${API_BASE_URL}/resume/download`;
const RESUME_PREVIEW_URL = `${API_BASE_URL}/resume/preview`;

export default function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  const handleDownload = () => {
    window.open(RESUME_DOWNLOAD_URL, '_blank');
  };

  return (
    <section id="resume">
      <div className="resume-section reveal">
        <div className="section-label" style={{ display: 'flex', justifyContent: 'center' }}>Resume</div>
        <h2 className="section-title">Download My <span className="grad-text">Resume</span></h2>
        <p style={{ color: 'var(--muted)', marginTop: 8 }}>
          Grab a copy of my resume to see my full experience, education, and skill set.
        </p>
        <div className="resume-preview">
          <div className="resume-line heading" />
          <div className="resume-line short" />
          <div className="resume-line med" style={{ marginBottom: 20 }} />
          <div className="resume-line heading" />
          <div className="resume-line full" />
          <div className="resume-line full" />
          <div className="resume-line med" style={{ marginBottom: 20 }} />
          <div className="resume-line heading" />
          <div className="resume-line full" />
          <div className="resume-line med" />
        </div>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => setPreviewOpen(true)} className="btn-outline">
            <FiEye /> Preview Resume
          </button>
          <button type="button" onClick={handleDownload} className="btn-primary">
            <FiDownload /> Download PDF Resume
          </button>
        </div>
      </div>

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          onClick={() => setPreviewOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            background: 'rgba(5, 8, 22, 0.82)',
            backdropFilter: 'blur(10px)',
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
              maxWidth: 900,
              height: '85vh',
              background: 'var(--bg2)',
              border: '1px solid var(--border2)',
              borderRadius: 18,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.6)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 20px',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16 }}>
                Resume Preview
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="btn-sm btn-sm-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px' }}
                >
                  <FiDownload /> Download
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                  }}
                >
                  <FiX />
                </button>
              </div>
            </div>
            <iframe
              src={RESUME_PREVIEW_URL}
              title="Rakesh Kumar Mandal Resume"
              style={{ width: '100%', flex: 1, border: 'none', background: '#fff' }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
