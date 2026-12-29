import { FiMapPin, FiBarChart2, FiLayers } from 'react-icons/fi';

export default function AnalyticsTab({ analytics }) {
  const dailyVisits = analytics?.dailyVisits || [];
  const maxDaily = Math.max(...dailyVisits.map((d) => d.count), 1);

  const pageBreakdown = analytics?.pageBreakdown || [];
  const totalPages = pageBreakdown.reduce((sum, p) => sum + p.count, 0) || 1;

  return (
    <>
      <div className="stat-cards">
        {[
          { num: analytics?.totalVisits || 0, label: 'Total Visits' },
          { num: analytics?.todayVisits || 0, label: 'Today' },
          { num: analytics?.weekVisits || 0, label: 'Last 7 Days' },
          { num: analytics?.uniqueVisitors || 0, label: 'Unique IPs' },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-card-num">{s.num}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* 7-Day Visits Bar Chart */}
      {dailyVisits.length > 0 && (
        <div className="admin-card">
          <div className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiBarChart2 /> Visits — Last 7 Days
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 10,
              alignItems: 'end',
              height: 170,
              paddingTop: 20,
            }}
          >
            {dailyVisits.map((day) => {
              const heightPct = day.count > 0 ? Math.max((day.count / maxDaily) * 100, 10) : 4;
              return (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.count} visits`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    justifyContent: 'flex-end',
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 600, color: day.count > 0 ? 'var(--cyan)' : 'var(--muted2)' }}>
                    {day.count}
                  </span>
                  <div
                    style={{
                      width: '100%',
                      maxWidth: 46,
                      height: `${heightPct}%`,
                      borderRadius: '8px 8px 4px 4px',
                      background:
                        day.count > 0
                          ? 'linear-gradient(180deg, var(--cyan), var(--violet))'
                          : 'rgba(255, 255, 255, 0.08)',
                      transition: 'height 0.4s ease',
                    }}
                  />
                  <span style={{ fontSize: 11, color: 'var(--muted2)' }}>{day.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Page Breakdown */}
      {pageBreakdown.length > 0 && (
        <div className="admin-card">
          <div className="admin-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiLayers /> Top Pages
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {pageBreakdown.map((p) => {
              const pct = Math.round((p.count / totalPages) * 100);
              return (
                <div key={p._id || 'unknown'}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                    <span className="fw600" style={{ color: 'var(--text)' }}>{p._id || 'unknown'}</span>
                    <span style={{ color: 'var(--cyan)' }}>{p.count} ({pct}%)</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 4, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        borderRadius: 4,
                        background: 'linear-gradient(90deg, var(--cyan), var(--violet))',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="admin-card">
        <div className="admin-card-title">Recent Visits (Last 20)</div>

        <div className="mobile-cards">
          {(analytics?.recentVisits || []).map((v, i) => (
            <div key={v._id || i} className="visit-mobile-card">
              <div className="visit-mobile-top">
                <span className="badge-read">{v.page}</span>
                <span className="muted2 fs11">{new Date(v.createdAt).toLocaleString()}</span>
              </div>
              {v.ipAddress && (
                <div className="muted2 fs11 mono mt4" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <FiMapPin /> {v.ipAddress}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="table-wrapper desktop-table">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>IP Address</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {(analytics?.recentVisits || []).map((v, i) => (
                <tr key={v._id || i}>
                  <td><span className="badge-read">{v.page}</span></td>
                  <td className="mono fs12">{v.ipAddress || '—'}</td>
                  <td className="fs13">{new Date(v.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
