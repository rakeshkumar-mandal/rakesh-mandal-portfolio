import { useState, useEffect, useRef } from 'react';
import { FiUploadCloud, FiFileText, FiDownload, FiClock, FiDatabase } from 'react-icons/fi';
import api from '../../utils/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResumeTab({ showToast }) {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const fileInputRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    api.get('/resume/info')
      .then((res) => {
        if (!cancelled) setInfo(res.data?.data || null);
      })
      .catch(() => {
        if (!cancelled) showToast('Failed to load resume details', 'error');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [showToast]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Please select a PDF file only', 'error');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      showToast('PDF size must be under 5 MB', 'error');
      e.target.value = '';
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const res = await api.put('/resume/upload', arrayBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'X-File-Name': selectedFile.name,
        },
        transformRequest: [(data) => data],
      });

      setInfo(res.data?.data || null);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setPreviewKey((k) => k + 1);
      showToast('Resume updated successfully!');
    } catch (err) {
      console.error('Resume upload failed:', err);
      showToast(err.response?.data?.message || 'Failed to upload resume', 'error');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="loading-state">Loading resume info…</div>;
  }

  const previewUrl = `${API_BASE_URL}/resume/preview?v=${previewKey}`;
  const downloadUrl = `${API_BASE_URL}/resume/download`;

  return (
    <>
      {/* Current resume stats */}
      <div className="admin-card">
        <div className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiFileText /> Current Resume
        </div>

        {!info ? (
          <p className="empty-state">No resume uploaded yet. Upload a PDF below.</p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="fw600 fs15" style={{ color: 'var(--text)' }}>{info.filename}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 13, color: 'var(--muted)' }}>
                <span>Size: {formatBytes(info.size)}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <FiDownload /> {info.downloadCount || 0} downloads
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <FiDatabase /> {info.source === 'database' ? 'Stored in MongoDB' : 'Default local file'}
                </span>
                {info.updatedAt && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <FiClock /> Updated {new Date(info.updatedAt).toLocaleString()}
                  </span>
                )}
              </div>
            </div>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-sm btn-sm-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none', padding: '10px 16px' }}
            >
              <FiDownload /> Download
            </a>
          </div>
        )}
      </div>

      {/* Upload new resume */}
      <div className="admin-card">
        <div className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiUploadCloud /> Upload / Replace Resume (PDF)
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label
            htmlFor="resume-file-input"
            style={{
              border: '1px dashed var(--border2)',
              borderRadius: 14,
              padding: '28px 20px',
              textAlign: 'center',
              cursor: 'pointer',
              background: 'rgba(0, 245, 255, 0.03)',
            }}
          >
            <div style={{ fontSize: 30, color: 'var(--cyan)', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>
              <FiUploadCloud />
            </div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
              {selectedFile ? selectedFile.name : 'Click to choose a PDF resume'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted2)' }}>
              {selectedFile
                ? `${formatBytes(selectedFile.size)} · Ready to upload`
                : 'PDF only · Max 5 MB · Saved permanently in MongoDB'}
            </div>
            <input
              ref={fileInputRef}
              id="resume-file-input"
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </label>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-primary"
              disabled={!selectedFile || uploading}
              onClick={handleUpload}
            >
              <FiUploadCloud /> {uploading ? 'Uploading…' : 'Upload & Replace Resume'}
            </button>
            {selectedFile && (
              <button
                type="button"
                className="btn-outline"
                disabled={uploading}
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live inline preview */}
      {info && (
        <div className="admin-card">
          <div className="admin-card-title">Live Preview</div>
          <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)', height: 520, background: '#fff' }}>
            <iframe
              key={previewKey}
              src={previewUrl}
              title="Current Resume Preview"
              style={{ width: '100%', height: '100%', border: 'none' }}
            />
          </div>
        </div>
      )}
    </>
  );
}
