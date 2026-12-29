import {
  FiTarget,
  FiCode,
  FiBox,
  FiServer,
  FiDatabase,
  FiGitBranch,
  FiAward,
  FiCheckCircle,
  FiStar,
  FiShield,
} from 'react-icons/fi';

const certs = [
  { icon: <FiTarget />, name: 'Data Structures & Algorithms', issuer: 'Consistent Practice (C++)', date: 'Present', badge: <FiAward /> },
  { icon: <FiCode />, name: 'Modern Full-Stack Development', issuer: 'Self-Taught & Projects', date: '2023 - Present', badge: <FiStar /> },
  { icon: <FiBox />, name: 'Object-Oriented Programming', issuer: 'Academic Curriculum', date: 'Completed', badge: <FiCheckCircle /> },
  { icon: <FiServer />, name: 'RESTful API Development', issuer: 'Hands-on Implementation', date: '2024 - Present', badge: <FiAward /> },
  { icon: <FiDatabase />, name: 'Database Management Systems', issuer: 'Academic Curriculum', date: 'Completed', badge: <FiCheckCircle /> },
  { icon: <FiGitBranch />, name: 'Git & Version Control', issuer: 'Project Collaboration', date: '2023 - Present', badge: <FiShield /> },
];

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="reveal">
        <div className="section-label">Milestones</div>
        <h2 className="section-title">Training &amp; <span className="grad-text">Achievements</span></h2>
        <p className="section-sub">Key milestones, practical training, and problem-solving achievements that build a strong technical foundation.</p>
        <div className="mobile-swipe-hint">Swipe to explore →</div>
      </div>
      <div className="cert-grid">
        {certs.map((c) => (
          <div className="cert-card reveal" key={c.name}>
            <div className="cert-badge" style={{ color: 'var(--cyan)' }}>{c.badge}</div>
            <span className="cert-icon" style={{ color: 'var(--cyan)', display: 'flex', fontSize: 30 }}>{c.icon}</span>
            <div className="cert-name">{c.name}</div>
            <div className="cert-issuer">{c.issuer}</div>
            <div className="cert-date">{c.date}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
