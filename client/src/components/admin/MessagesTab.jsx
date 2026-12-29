import MessageCard from './MessageCard';

export default function MessagesTab({ messages, unread, onRead, onDelete }) {
  return (
    <div className="admin-card">
      <div className="admin-card-title">
        All Messages ({messages.length}) ·{' '}
        <span style={{ color: '#f87171' }}>{unread} unread</span>
      </div>
      {messages.length === 0
        ? <p className="empty-state">No messages yet. Share your portfolio!</p>
        : messages.map((m) => (
            <MessageCard key={m._id} m={m} onRead={onRead} onDelete={onDelete} />
          ))}
    </div>
  );
}
