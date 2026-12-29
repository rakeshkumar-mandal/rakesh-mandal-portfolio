import { FiCheck, FiTrash2, FiClock, FiMapPin } from 'react-icons/fi';

export default function MessageCard({ m, onRead, onDelete }) {
  return (
    <div className={`message-card${!m.isRead ? ' message-card-new' : ''}`}>
      <div className="message-top">
        <div className="message-user">
          <div className="message-name-row">
            <span className="message-name">{m.name}</span>
            {!m.isRead && <span className="badge-unread">NEW</span>}
          </div>
          <a href={`mailto:${m.email}`} className="message-email">{m.email}</a>
        </div>
        <div className="message-actions">
          {!m.isRead && (
            <button
              className="btn-sm btn-sm-primary message-action-btn"
              onClick={() => onRead(m._id)}
              title="Mark as read"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <FiCheck />
            </button>
          )}
          <button
            className="btn-danger message-action-btn"
            onClick={() => onDelete(m._id)}
            title="Delete"
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
      {m.subject && <div className="message-subject">{m.subject}</div>}
      <div className="message-content">{m.message}</div>
      <div className="message-footer">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <FiClock /> {new Date(m.createdAt).toLocaleString()}
        </span>
        {m.ipAddress && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <FiMapPin /> {m.ipAddress}
          </span>
        )}
      </div>
    </div>
  );
}
