import { FiPlus, FiX, FiEye, FiEyeOff, FiEdit2, FiTrash2, FiStar } from 'react-icons/fi';
import ProjectForm from './ProjectForm';

export default function ProjectsTab({
  projects,
  showAddProject,
  editingProject,
  newProject,
  setNewProject,
  addStatus,
  onOpenAdd,
  onOpenEdit,
  onCloseForm,
  onSubmit,
  onToggleVisible,
  onDelete,
}) {
  return (
    <>
      <button
        className="btn-primary mb20"
        onClick={showAddProject ? onCloseForm : onOpenAdd}
      >
        {showAddProject ? <><FiX /> Cancel</> : <><FiPlus /> Add New Project</>}
      </button>

      {showAddProject && (
        <ProjectForm
          editingProject={editingProject}
          newProject={newProject}
          setNewProject={setNewProject}
          addStatus={addStatus}
          onSubmit={onSubmit}
          onCancel={onCloseForm}
        />
      )}

      <div className="admin-card">
        <div className="admin-card-title">All Projects ({projects.length})</div>

        {projects.length === 0 && (
          <p className="empty-state">No projects yet. Add your first one above!</p>
        )}

        <div className="mobile-cards">
          {projects.map((p) => (
            <div key={p._id} className="project-mobile-card">
              <div className="project-mobile-top">
                <span className="fw600 fs15">{p.emoji} {p.title}</span>
                <div className="project-mobile-actions">
                  <button
                    className={`btn-sm ${p.isVisible ? 'btn-sm-primary' : 'btn-sm-outline'}`}
                    onClick={() => onToggleVisible(p._id, p.isVisible)}
                    title={p.isVisible ? 'Hide' : 'Show'}
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                  >
                    {p.isVisible ? <FiEye /> : <FiEyeOff />}
                  </button>
                  <button
                    className="btn-sm btn-sm-primary"
                    onClick={() => onOpenEdit(p)}
                    title="Edit"
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => onDelete(p._id)}
                    title="Delete"
                    style={{ display: 'inline-flex', alignItems: 'center' }}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
              <div className="muted2 fs12 mb8">{p.description?.slice(0, 80)}…</div>
              <div className="tag-row">
                {p.tags?.slice(0, 3).map((t) => (
                  <span key={t.name} className={`proj-tag tag-${t.type}`}>{t.name}</span>
                ))}
                {p.featured && (
                  <span className="badge-read" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <FiStar /> {p.featuredLabel}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="table-wrapper desktop-table">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Tags</th>
                <th>Featured</th>
                <th>Visibility</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id}>
                  <td>
                    <div className="fw600 fs15">{p.emoji} {p.title}</div>
                    <div className="muted2 fs12 mt4" style={{ maxWidth: 280 }}>
                      {p.description?.slice(0, 65)}…
                    </div>
                  </td>
                  <td>
                    <div className="tag-row">
                      {p.tags?.slice(0, 3).map((t) => (
                        <span key={t.name} className={`proj-tag tag-${t.type}`} style={{ fontSize: 10 }}>
                          {t.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    {p.featured
                      ? (
                        <span className="badge-read" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <FiStar /> {p.featuredLabel}
                        </span>
                      )
                      : <span className="muted2">—</span>}
                  </td>
                  <td>
                    <button
                      className={`btn-sm ${p.isVisible ? 'btn-sm-primary' : 'btn-sm-outline'}`}
                      onClick={() => onToggleVisible(p._id, p.isVisible)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      {p.isVisible ? <><FiEye /> Visible</> : <><FiEyeOff /> Hidden</>}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        className="btn-sm btn-sm-primary"
                        onClick={() => onOpenEdit(p)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                      >
                        <FiEdit2 /> Edit
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => onDelete(p._id)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
