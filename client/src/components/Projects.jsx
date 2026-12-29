import { useEffect, useState } from 'react';
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi';
import api from '../utils/api';

// Fallback demo projects when API is unavailable
const demoProjects = [
  {
    _id: '1',
    title: 'AI Blog Platform',
    description: 'Full-stack blogging platform with Gemini AI content generation, JWT auth, ImageKit CDN, and real-time analytics dashboard.',
    emoji: '🤖',
    gradient: 'linear-gradient(135deg, #0d1128, #1a0540)',
    featured: true,
    featuredLabel: 'AI Powered',
    tags: [{ name: 'React', type: 'cyan' }, { name: 'Node.js', type: 'green' }, { name: 'MongoDB', type: 'green' }, { name: 'Gemini AI', type: 'violet' }],
    liveUrl: '',
    githubUrl: '',
  },
  {
    _id: '2',
    title: 'E-Commerce Store',
    description: 'Production-ready e-commerce app with Stripe payments, admin dashboard, inventory management, and order tracking.',
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, #0d2040, #051020)',
    featured: false,
    tags: [{ name: 'Next.js', type: 'cyan' }, { name: 'Express', type: 'orange' }, { name: 'MongoDB', type: 'green' }, { name: 'Stripe', type: 'violet' }],
    liveUrl: '',
    githubUrl: '',
  },
  {
    _id: '3',
    title: 'DevCollab – Real-time IDE',
    description: 'Collaborative code editor with Socket.io, syntax highlighting, live cursors, and GitHub OAuth integration.',
    emoji: '💻',
    gradient: 'linear-gradient(135deg, #0a0f1e, #1a1040)',
    featured: true,
    featuredLabel: 'Open Source',
    tags: [{ name: 'React', type: 'cyan' }, { name: 'Socket.io', type: 'orange' }, { name: 'Node.js', type: 'green' }, { name: 'Redis', type: 'violet' }],
    liveUrl: '',
    githubUrl: '',
  },
  {
    _id: '4',
    title: 'DSA Tracker Pro',
    description: 'Personal DSA progress tracker with problem tagging, difficulty stats, revision scheduling, and LeetCode sync.',
    emoji: '📊',
    gradient: 'linear-gradient(135deg, #051020, #0d1128)',
    featured: false,
    tags: [{ name: 'React', type: 'cyan' }, { name: 'TypeScript', type: 'cyan' }, { name: 'MongoDB', type: 'green' }],
    liveUrl: '',
    githubUrl: '',
  },
  {
    _id: '5',
    title: 'Weather Intelligence',
    description: 'Weather app with 7-day forecasts, interactive maps, air quality index, and PWA support for offline usage.',
    emoji: '🌦️',
    gradient: 'linear-gradient(135deg, #0a1520, #05080f)',
    featured: false,
    tags: [{ name: 'React', type: 'cyan' }, { name: 'OpenWeather API', type: 'orange' }, { name: 'PWA', type: 'violet' }],
    liveUrl: '',
    githubUrl: '',
  },
  {
    _id: '6',
    title: 'Chat-GPT Clone',
    description: 'Feature-rich ChatGPT interface with conversation history, multi-model support, markdown rendering, and code export.',
    emoji: '💬',
    gradient: 'linear-gradient(135deg, #1a0530, #0d0820)',
    featured: false,
    tags: [{ name: 'React', type: 'cyan' }, { name: 'Gemini API', type: 'violet' }, { name: 'Node.js', type: 'green' }],
    liveUrl: '',
    githubUrl: '',
  },
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects');
        setProjects(res.data.data || []);
      } catch (err) {
        console.error('Projects fetch error:', err);
        setProjects(demoProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const displayProjects = projects.length > 0 ? projects : demoProjects;

  return (
    <section id="projects">
      <div className="reveal">
        <div className="section-label">Featured Projects</div>
        <h2 className="section-title">Things I've <span className="grad-text">Shipped</span></h2>
        <p className="section-sub">Real projects with real users, real bugs debugged, and real deployment pipelines — not just tutorials.</p>
        <div className="mobile-swipe-hint">Swipe to explore →</div>
      </div>

      {loading ? (
        <div className="proj-grid" aria-busy="true" aria-label="Loading projects">
          {[1, 2, 3].map((n) => (
            <div className="proj-card skeleton-card" key={n}>
              <div className="skeleton skeleton-img" />
              <div className="proj-body">
                <div className="skeleton skeleton-title" />
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line short" />
                <div className="proj-tags" style={{ marginTop: 18 }}>
                  <div className="skeleton skeleton-pill" />
                  <div className="skeleton skeleton-pill" />
                  <div className="skeleton skeleton-pill" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="proj-grid">
          {displayProjects.map((p, i) => (
            <div
              className={`proj-card revealed${i % 3 === 1 ? ' reveal-delay1' : i % 3 === 2 ? ' reveal-delay2' : ''}`}
              key={p._id}
              onClick={() => setSelectedProject(p)}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(p);
                }
              }}
            >
              <div className="proj-img" style={{ background: p.gradient }}>
                <div className="proj-img-inner">{p.emoji}</div>
                {p.featured && <span className="proj-featured">{p.featuredLabel || 'Featured'}</span>}
              </div>
              <div className="proj-body">
                <div className="proj-title">{p.title}</div>
                <div className="proj-desc">{p.description}</div>
                <div className="proj-tags">
                  {p.tags?.map((t) => (
                    <span className={`proj-tag tag-${t.type || 'cyan'}`} key={t.name}>{t.name}</span>
                  ))}
                </div>
                <div className="proj-btns">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="proj-btn proj-btn-primary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="proj-btn proj-btn-outline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FiGithub /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            background: 'rgba(5, 8, 22, 0.8)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 560,
              background: 'var(--bg2)',
              border: '1px solid var(--border2)',
              borderRadius: 22,
              overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.6)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 2,
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(5,8,22,0.7)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
              }}
            >
              <FiX />
            </button>

            <div
              style={{
                height: 180,
                background: selectedProject.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 64,
                position: 'relative',
              }}
            >
              <span>{selectedProject.emoji}</span>
              {selectedProject.featured && (
                <span className="proj-featured" style={{ right: 'auto', left: 16 }}>
                  {selectedProject.featuredLabel || 'Featured'}
                </span>
              )}
            </div>

            <div style={{ padding: 28 }}>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                {selectedProject.title}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.75, marginBottom: 20 }}>
                {selectedProject.description}
              </p>

              <div className="proj-tags" style={{ marginBottom: 24 }}>
                {selectedProject.tags?.map((t) => (
                  <span className={`proj-tag tag-${t.type || 'cyan'}`} key={t.name}>{t.name}</span>
                ))}
              </div>

              <div className="proj-btns">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn proj-btn-primary"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-btn proj-btn-outline"
                  >
                    <FiGithub /> View Source
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
