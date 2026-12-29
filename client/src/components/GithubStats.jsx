import { FiLayout, FiServer, FiDatabase, FiUploadCloud, FiArrowRight } from 'react-icons/fi';

const steps = [
  {
    step: '01',
    icon: <FiLayout />,
    title: 'UI & Frontend',
    desc: 'Responsive, component-driven interfaces using React, modern CSS, and clean state management.',
    tools: ['React.js', 'Tailwind CSS', 'Vite'],
  },
  {
    step: '02',
    icon: <FiServer />,
    title: 'APIs & Backend',
    desc: 'Structured REST APIs with Express, input validation, error handling, and JWT authentication.',
    tools: ['Node.js', 'Express.js', 'JWT'],
  },
  {
    step: '03',
    icon: <FiDatabase />,
    title: 'Database & Security',
    desc: 'Clean MongoDB schemas with Mongoose, password hashing, Helmet headers, and rate limiting.',
    tools: ['MongoDB', 'Mongoose', 'Helmet'],
  },
  {
    step: '04',
    icon: <FiUploadCloud />,
    title: 'Deploy & Maintain',
    desc: 'Environment-based configs, Git workflows, and live deployments with frontend/backend separation.',
    tools: ['Git & GitHub', 'Vercel', 'Render'],
  },
];

export default function GithubStats() {
  return (
    <section id="workflow" style={{ paddingTop: 0 }}>
      <div className="reveal">
        <div className="section-label">Engineering Process</div>
        <h2 className="section-title">
          How I <span className="grad-text">Build Apps</span>
        </h2>
        <p className="section-sub">
          From UI design to backend security and live deployment — the full-stack workflow behind every project I ship.
        </p>
        <div className="mobile-swipe-hint">Swipe to explore →</div>
      </div>

      <div className="gh-section reveal">
        <div className="workflow-grid">
          {steps.map((s) => (
            <div
              key={s.step}
              className="gh-stat"
              style={{
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <span style={{ fontSize: 26, color: 'var(--cyan)', display: 'flex' }}>{s.icon}</span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      color: 'var(--cyan)',
                      opacity: 0.8,
                    }}
                  >
                    {s.step}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 17,
                    fontWeight: 700,
                    marginBottom: 8,
                  }}
                >
                  {s.title}
                </div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
                  {s.desc}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {s.tools.map((tool) => (
                  <span key={tool} className="proj-tag tag-cyan" style={{ fontSize: 10 }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24, textAlign: 'right' }}>
          <a
            href="https://github.com/rakeshkumar-mandal"
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 13, color: 'var(--cyan)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            Explore my code on GitHub <FiArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
