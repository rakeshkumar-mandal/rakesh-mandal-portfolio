const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'current', unique: true },
    filename: { type: String, required: true, trim: true },
    contentType: { type: String, default: 'application/pdf' },
    data: { type: Buffer, required: true },
    size: { type: Number, required: true },
    downloadCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
