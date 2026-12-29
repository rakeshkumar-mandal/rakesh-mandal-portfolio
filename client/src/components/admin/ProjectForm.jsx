import { FiEdit2, FiPlus, FiCheckCircle, FiAlertCircle, FiSave } from 'react-icons/fi';

export default function ProjectForm({
  editingProject,
  newProject,
  setNewProject,
  addStatus,
  onSubmit,
  onCancel,
}) {
  return (
    <div className="admin-card mb20">
      <div className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {editingProject ? <><FiEdit2 /> Edit Project</> : <><FiPlus /> Add New Project</>}
      </div>

      {addStatus === 'success' && (
        <div className="alert alert-success" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiCheckCircle /> {editingProject ? 'Project updated!' : 'Project added!'}
        </div>
      )}
      {addStatus === 'error' && (
        <div className="alert alert-error" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiAlertCircle /> Something went wrong. Try again.
        </div>
      )}

      <form onSubmit={onSubmit}>
        <div className="form-grid-2 mb14">
          <div className="form-group">
            <label className="form-label">PROJECT TITLE *</label>
            <input
              className="form-input"
              value={newProject.title}
              onChange={(e) => setNewProject((p) => ({ ...p, title: e.target.value }))}
              placeholder="Project name"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">EMOJI</label>
            <input
              className="form-input"
              value={newProject.emoji}
              onChange={(e) => setNewProject((p) => ({ ...p, emoji: e.target.value }))}
              placeholder="🚀"
            />
          </div>
        </div>

        <div className="form-group mb14">
          <label className="form-label">DESCRIPTION *</label>
          <textarea
            className="form-input"
            value={newProject.description}
            onChange={(e) => setNewProject((p) => ({ ...p, description: e.target.value }))}
            placeholder="Describe your project…"
            required
            style={{ height: 90 }}
          />
        </div>

        <div className="form-grid-half mb14">
          <div className="form-group">
            <label className="form-label">LIVE URL</label>
            <input
              className="form-input"
              value={newProject.liveUrl}
              onChange={(e) => setNewProject((p) => ({ ...p, liveUrl: e.target.value }))}
              placeholder="https://…"
            />
          </div>
          <div className="form-group">
            <label className="form-label">GITHUB URL</label>
            <input
              className="form-input"
              value={newProject.githubUrl}
              onChange={(e) => setNewProject((p) => ({ ...p, githubUrl: e.target.value }))}
              placeholder="https://github.com/…"
            />
          </div>
        </div>

        <div className="form-group mb14">
          <label className="form-label">TAGS (comma separated)</label>
          <input
            className="form-input"
            value={newProject.tags}
            onChange={(e) => setNewProject((p) => ({ ...p, tags: e.target.value }))}
            placeholder="React, Node.js, MongoDB, Express"
          />
          <div style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 6 }}>
            Node/Express → violet · Mongo → green · AI/Gemini → orange · others → cyan
          </div>
        </div>

        <div className="form-flex mb20">
          <input
            type="checkbox"
            id="feat"
            checked={newProject.featured}
            onChange={(e) => setNewProject((p) => ({ ...p, featured: e.target.checked }))}
          />
          <label htmlFor="feat" className="checkbox-label">Mark as Featured</label>
          {newProject.featured && (
            <input
              className="form-input"
              style={{ width: 180 }}
              value={newProject.featuredLabel}
              onChange={(e) => setNewProject((p) => ({ ...p, featuredLabel: e.target.value }))}
              placeholder="Badge label e.g. Featured"
            />
          )}
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <button
            type="submit"
            className="btn-primary"
            disabled={addStatus === 'loading'}
          >
            {addStatus === 'loading'
              ? 'Saving…'
              : editingProject
                ? <><FiSave /> Update Project</>
                : <><FiPlus /> Add Project</>}
          </button>
          <button type="button" className="btn-outline" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
