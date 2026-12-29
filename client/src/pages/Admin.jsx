import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiGrid,
  FiFolder,
  FiMail,
  FiBarChart2,
  FiFileText,
  FiLogOut,
  FiZap,
  FiMenu,
  FiX,
  FiArrowLeft,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import OverviewTab from '../components/admin/OverviewTab';
import ProjectsTab from '../components/admin/ProjectsTab';
import MessagesTab from '../components/admin/MessagesTab';
import AnalyticsTab from '../components/admin/AnalyticsTab';
import ResumeTab from '../components/admin/ResumeTab';
import Toast from '../components/admin/Toast';
import ConfirmModal from '../components/admin/ConfirmModal';

const TABS = [
  { id: 'overview', label: 'Overview', icon: <FiGrid /> },
  { id: 'projects', label: 'Projects', icon: <FiFolder /> },
  { id: 'messages', label: 'Messages', icon: <FiMail /> },
  { id: 'analytics', label: 'Analytics', icon: <FiBarChart2 /> },
  { id: 'resume', label: 'Resume', icon: <FiFileText /> },
];

const EMPTY_PROJECT = {
  title: '',
  description: '',
  emoji: '🚀',
  liveUrl: '',
  githubUrl: '',
  tags: '',
  featured: false,
  featuredLabel: '',
};

const parseTags = (tagsStr) =>
  tagsStr
    .split(',')
    .map((tag) => {
      const name = tag.trim();
      if (!name) return null;
      let type = 'cyan';
      const n = name.toLowerCase();
      if (n.includes('node') || n.includes('express')) type = 'violet';
      if (n.includes('mongo')) type = 'green';
      if (n.includes('ai') || n.includes('gemini')) type = 'orange';
      return { name, type };
    })
    .filter(Boolean);

export default function Admin() {
  const [activeTab, setActiveTab] = useState('overview');
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [addStatus, setAddStatus] = useState(null);
  const [newProject, setNewProject] = useState(EMPTY_PROJECT);
  const [toast, setToast] = useState(null);
  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', onConfirm: null });

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    let cancelled = false;

    const loadAll = async () => {
      try {
        const [p, m, a] = await Promise.allSettled([
          api.get('/projects/all'),
          api.get('/contact'),
          api.get('/analytics'),
        ]);
        if (cancelled) return;
        if (p.status === 'fulfilled') setProjects(p.value.data.data || []);
        if (m.status === 'fulfilled') setMessages(m.value.data.data || []);
        if (a.status === 'fulfilled') setAnalytics(a.value.data.data);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  const switchTab = (id) => {
    setActiveTab(id);
    setSidebarOpen(false);
  };

  const resetForm = () => {
    setNewProject(EMPTY_PROJECT);
    setEditingProject(null);
    setAddStatus(null);
  };

  const openAddForm = () => {
    resetForm();
    setShowAddProject(true);
  };

  const closeForm = () => {
    resetForm();
    setShowAddProject(false);
  };

  const openEditForm = (p) => {
    setEditingProject(p);
    setNewProject({
      title: p.title || '',
      description: p.description || '',
      emoji: p.emoji || '🚀',
      liveUrl: p.liveUrl || '',
      githubUrl: p.githubUrl || '',
      tags: p.tags?.map((t) => t.name).join(', ') || '',
      featured: p.featured || false,
      featuredLabel: p.featuredLabel || '',
    });
    setAddStatus(null);
    setShowAddProject(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const closeConfirm = useCallback(() => {
    setConfirmState({ open: false, title: '', message: '', onConfirm: null });
  }, []);

  const deleteProject = (id) => {
    setConfirmState({
      open: true,
      title: 'Delete Project?',
      message: 'This project will be permanently removed from your portfolio.',
      onConfirm: async () => {
        closeConfirm();
        try {
          await api.delete(`/projects/${id}`);
          setProjects((p) => p.filter((x) => x._id !== id));
          showToast('Project deleted');
        } catch (err) {
          console.error('Delete project failed:', err);
          showToast('Failed to delete project', 'error');
        }
      },
    });
  };

  const toggleVisible = async (id, cur) => {
    try {
      await api.put(`/projects/${id}`, { isVisible: !cur });
      setProjects((p) => p.map((x) => (x._id === id ? { ...x, isVisible: !cur } : x)));
      showToast(!cur ? 'Project is now visible' : 'Project hidden from portfolio');
    } catch (err) {
      console.error('Toggle visibility failed:', err);
      showToast('Failed to update visibility', 'error');
    }
  };

  const markRead = async (id) => {
    try {
      await api.put(`/contact/${id}/read`);
      setMessages((m) => m.map((x) => (x._id === id ? { ...x, isRead: true } : x)));
      showToast('Message marked as read');
    } catch (err) {
      console.error('Mark read failed:', err);
      showToast('Failed to mark message as read', 'error');
    }
  };

  const deleteMessage = (id) => {
    setConfirmState({
      open: true,
      title: 'Delete Message?',
      message: 'This message will be permanently deleted from your inbox.',
      onConfirm: async () => {
        closeConfirm();
        try {
          await api.delete(`/contact/${id}`);
          setMessages((m) => m.filter((x) => x._id !== id));
          showToast('Message deleted');
        } catch (err) {
          console.error('Delete message failed:', err);
          showToast('Failed to delete message', 'error');
        }
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAddStatus('loading');
    try {
      const payload = {
        ...newProject,
        tags: parseTags(newProject.tags),
        gradient: 'linear-gradient(135deg,#0a1628,#1a0540)',
      };

      if (editingProject) {
        const res = await api.put(`/projects/${editingProject._id}`, payload);
        setProjects((prev) =>
          prev.map((p) => (p._id === editingProject._id ? res.data.data : p))
        );
        showToast('Project updated');
      } else {
        const res = await api.post('/projects', payload);
        setProjects((prev) => [res.data.data, ...prev]);
        showToast('Project added');
      }

      setAddStatus('success');
      setTimeout(() => closeForm(), 1200);
    } catch (err) {
      console.error(err);
      setAddStatus('error');
      showToast('Failed to save project', 'error');
    }
  };

  const unread = messages.filter((m) => !m.isRead).length;

  return (
    <div className="admin-root">
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {sidebarOpen ? <FiX /> : <FiMenu />}
      </button>

      <aside className={`admin-sidebar${sidebarOpen ? ' show' : ''}`}>
        <div className="admin-logo" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiZap /> Admin Panel
        </div>

        <ul className="admin-nav">
          {TABS.map((t) => (
            <li key={t.id}>
              <button
                onClick={() => switchTab(t.id)}
                className={activeTab === t.id ? 'active' : ''}
              >
                {t.icon} {t.label}
                {t.id === 'messages' && unread > 0 && (
                  <span className="nav-badge">{unread}</span>
                )}
              </button>
            </li>
          ))}
          <li className="nav-divider" />
          <li>
            <button onClick={handleLogout} className="logout-btn">
              <FiLogOut /> Logout
            </button>
          </li>
        </ul>

        <div className="sidebar-footer">
          <div className="sidebar-footer-label">Logged in as</div>
          <div className="sidebar-footer-email">{user?.email}</div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h1 className="admin-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {TABS.find((t) => t.id === activeTab)?.icon}
            {TABS.find((t) => t.id === activeTab)?.label}
          </h1>
          <Link to="/" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <FiArrowLeft /> Portfolio
          </Link>
        </header>

        {loading ? (
          <div className="loading-state">Loading dashboard data…</div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <OverviewTab
                projects={projects}
                messages={messages}
                unread={unread}
                analytics={analytics}
                onRead={markRead}
                onDelete={deleteMessage}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsTab
                projects={projects}
                showAddProject={showAddProject}
                editingProject={editingProject}
                newProject={newProject}
                setNewProject={setNewProject}
                addStatus={addStatus}
                onOpenAdd={openAddForm}
                onOpenEdit={openEditForm}
                onCloseForm={closeForm}
                onSubmit={handleSubmit}
                onToggleVisible={toggleVisible}
                onDelete={deleteProject}
              />
            )}

            {activeTab === 'messages' && (
              <MessagesTab
                messages={messages}
                unread={unread}
                onRead={markRead}
                onDelete={deleteMessage}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsTab analytics={analytics} />
            )}

            {activeTab === 'resume' && (
              <ResumeTab showToast={showToast} />
            )}
          </>
        )}
      </main>

      <ConfirmModal
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        onConfirm={confirmState.onConfirm}
        onCancel={closeConfirm}
      />

      <Toast toast={toast} onClose={clearToast} />
    </div>
  );
}
