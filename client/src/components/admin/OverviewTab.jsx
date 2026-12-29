import MessageCard from './MessageCard';

export default function OverviewTab({ projects, messages, unread, analytics, onRead, onDelete }) {
  return (
    <>
      <div className="stat-cards">
        {[
          { num: projects.length, label: 'Projects' },
          { num: messages.length, label: 'Messages' },
          { num: unread, label: 'Unread' },
          { num: analytics?.totalVisits || 0, label: 'Total Visits' },
          { num: analytics?.todayVisits || 0, label: "Today's Visits" },
          { num: analytics?.uniqueVisitors || 0, label: 'Unique IPs' },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-card-num">{s.num}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <div className="admin-card-title">Recent Messages</div>
        {messages.length === 0 ? (
          <p className="empty-state">No messages yet.</p>
        ) : (
          <>
            <div className="mobile-cards">
              {messages.slice(0, 5).map((m) => (
                <MessageCard key={m._id} m={m} onRead={onRead} onDelete={onDelete} />
              ))}
            </div>
            <div className="table-wrapper desktop-table">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>From</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.slice(0, 5).map((m) => (
                    <tr key={m._id}>
                      <td>
                        <div className="fw600">{m.name}</div>
                        <div className="muted2 fs12">{m.email}</div>
                      </td>
                      <td>{m.subject}</td>
                      <td className="fs13">{new Date(m.createdAt).toLocaleDateString()}</td>
                      <td>
                        <span className={m.isRead ? 'badge-read' : 'badge-unread'}>
                          {m.isRead ? 'Read' : 'New'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </>
  );
}
