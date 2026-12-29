const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const Resume = require('../models/Resume');
const { verifyToken } = require('../middleware/auth');

const DEFAULT_RESUME_PATH = path.join(__dirname, '../uploads/Rakesh_resume.pdf');
const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
let fallbackDownloadCount = 0;

function isPdfBuffer(buf) {
  // Valid PDF files start with ASCII "%PDF-"
  return (
    Buffer.isBuffer(buf) &&
    buf.length >= 5 &&
    buf.slice(0, 5).toString('ascii') === '%PDF-'
  );
}

function sanitizeFilename(name = 'Rakesh_resume.pdf') {
  const cleaned = String(name)
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 80);
  if (!cleaned) return 'Rakesh_resume.pdf';
  return cleaned.toLowerCase().endsWith('.pdf') ? cleaned : `${cleaned}.pdf`;
}

async function getCurrentResumeDoc() {
  return Resume.findOne({ key: 'current' });
}

function setPreviewHeaders(res, filename) {
  res.removeHeader('X-Frame-Options');
  const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
  res.setHeader(
    'Content-Security-Policy',
    `frame-ancestors 'self' ${allowedOrigin} http://localhost:5173`
  );
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
  res.setHeader('Cache-Control', 'no-store');
}

// GET /api/resume/info — Admin: current resume metadata
router.get('/info', verifyToken, async (req, res) => {
  try {
    const doc = await getCurrentResumeDoc().select('-data');
    if (doc) {
      return res.json({
        success: true,
        data: {
          filename: doc.filename,
          size: doc.size,
          downloadCount: doc.downloadCount || 0,
          updatedAt: doc.updatedAt,
          source: 'database',
        },
      });
    }

    if (fs.existsSync(DEFAULT_RESUME_PATH)) {
      const stat = fs.statSync(DEFAULT_RESUME_PATH);
      return res.json({
        success: true,
        data: {
          filename: 'Rakesh_resume.pdf',
          size: stat.size,
          downloadCount: fallbackDownloadCount,
          updatedAt: stat.mtime.toISOString(),
          source: 'default',
        },
      });
    }

    return res.json({ success: true, data: null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/resume/upload — Admin: upload/replace resume PDF (stored in MongoDB)
router.put(
  '/upload',
  verifyToken,
  express.raw({ type: 'application/pdf', limit: MAX_RESUME_BYTES }),
  async (req, res) => {
    try {
      const fileBuffer = req.body;

      if (!Buffer.isBuffer(fileBuffer) || fileBuffer.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Please upload a valid PDF file.',
        });
      }

      if (fileBuffer.length > MAX_RESUME_BYTES) {
        return res.status(413).json({
          success: false,
          message: 'PDF must be smaller than 5 MB.',
        });
      }

      if (!isPdfBuffer(fileBuffer)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid file format. Only real PDF files are allowed.',
        });
      }

      const filename = sanitizeFilename(req.headers['x-file-name'] || 'Rakesh_resume.pdf');

      const doc = await Resume.findOneAndUpdate(
        { key: 'current' },
        {
          key: 'current',
          filename,
          contentType: 'application/pdf',
          data: fileBuffer,
          size: fileBuffer.length,
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      ).select('-data');

      res.json({
        success: true,
        message: 'Resume updated successfully!',
        data: {
          filename: doc.filename,
          size: doc.size,
          downloadCount: doc.downloadCount || 0,
          updatedAt: doc.updatedAt,
          source: 'database',
        },
      });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// GET /api/resume/preview — Public: preview resume PDF inline in iframe
router.get('/preview', async (req, res) => {
  try {
    const doc = await getCurrentResumeDoc();
    if (doc && doc.data) {
      setPreviewHeaders(res, doc.filename);
      return res.send(doc.data);
    }

    if (!fs.existsSync(DEFAULT_RESUME_PATH)) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found. Please upload one from the admin panel.',
      });
    }

    setPreviewHeaders(res, 'Rakesh_resume.pdf');
    return res.sendFile(DEFAULT_RESUME_PATH, (err) => {
      if (err && !res.headersSent) {
        res.status(500).json({ success: false, message: 'Error loading preview.' });
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/resume/download — Public: download resume PDF
router.get('/download', async (req, res) => {
  try {
    const doc = await Resume.findOneAndUpdate(
      { key: 'current' },
      { $inc: { downloadCount: 1 } },
      { new: true }
    );

    if (doc && doc.data) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${doc.filename}"`);
      res.setHeader('Cache-Control', 'no-store');
      return res.send(doc.data);
    }

    if (!fs.existsSync(DEFAULT_RESUME_PATH)) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found. Please upload one from the admin panel.',
      });
    }

    fallbackDownloadCount++;
    return res.download(DEFAULT_RESUME_PATH, 'Rakesh_resume.pdf', (err) => {
      if (err && !res.headersSent) {
        res.status(500).json({ success: false, message: 'Error downloading file.' });
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/resume/count — Public: get download count
router.get('/count', async (req, res) => {
  try {
    const doc = await getCurrentResumeDoc().select('downloadCount');
    res.json({
      success: true,
      count: doc ? doc.downloadCount || 0 : fallbackDownloadCount,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
