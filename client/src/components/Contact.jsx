import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle, FiBriefcase, FiCopy, FiCheck } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import api from '../utils/api';

const EMAIL = 'rakeshmandaltech@gmail.com';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      await api.post('/contact', form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      const msgs = err.response?.data?.errors;
      setErrorMsg(msgs ? msgs.map(e => e.msg).join(', ') : (err.response?.data?.message || 'Failed to send. Please try again.'));
    }
  };

  return (
    <section id="contact">
      <div className="reveal">
        <div className="section-label">Contact</div>
        <h2 className="section-title">Let's <span className="grad-text">Work Together</span></h2>
        {/* Sub-heading updated for placement focus */}
        <p className="section-sub">Currently exploring SDE opportunities. Let's connect to discuss how my skills align with your team.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-info reveal">
          {[
            { icon: <FiMail />, label: 'EMAIL', value: EMAIL, href: `mailto:${EMAIL}`, copyable: true },
            { icon: <FiPhone />, label: 'PHONE', value: '+91 88266 73734', href: 'tel:+918826673734' },
            { icon: <FiMapPin />, label: 'LOCATION', value: 'Delhi-NCR, India', href: null },
            { icon: <FaLinkedin />, label: 'LINKEDIN', value: 'linkedin.com/in/rakesh-mandal', href: 'https://www.linkedin.com/in/rakesh-kumar-mandal/' },
            { icon: <FaGithub />, label: 'GITHUB', value: 'github.com/rakesh-mandal', href: 'https://github.com/rakeshkumar-mandal' },
            { icon: <FiBriefcase />, label: 'AVAILABILITY', value: 'Available for SDE Roles', href: null },
          ].map((c) =>
            c.href ? (
              <a href={c.href} className="contact-item" key={c.label} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <div className="contact-icon" style={{ color: 'var(--cyan)' }}>{c.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="contact-label">{c.label}</div>
                  <div className="contact-value">{c.value}</div>
                </div>
                {c.copyable && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title={copied ? 'Copied!' : 'Copy email'}
                    aria-label="Copy email address"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '6px 10px',
                      borderRadius: 8,
                      border: '1px solid var(--border2)',
                      background: copied ? 'rgba(16,185,129,0.15)' : 'rgba(0,245,255,0.08)',
                      color: copied ? '#34d399' : 'var(--cyan)',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
                  </button>
                )}
              </a>
            ) : (
              <div className="contact-item" key={c.label}>
                <div className="contact-icon" style={{ color: 'var(--cyan)' }}>{c.icon}</div>
                <div><div className="contact-label">{c.label}</div><div className="contact-value">{c.value}</div></div>
              </div>
            )
          )}
        </div>
        <div className="contact-form reveal reveal-delay2">
          {status === 'success' && (
            <div className="alert alert-success" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiCheckCircle /> Message sent! I'll get back to you within 24-48 hours.
            </div>
          )}
          {status === 'error' && (
            <div className="alert alert-error" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiAlertCircle /> {errorMsg}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">YOUR NAME</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label className="form-label">EMAIL ADDRESS</label>
                <input className="form-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">SUBJECT</label>
              <input className="form-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Project Collaboration" required />
            </div>
            <div className="form-group">
              <label className="form-label">MESSAGE</label>
              <textarea className="form-input" name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." required />
            </div>
            <button type="submit" className="form-submit" disabled={status === 'loading'} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              {status === 'loading' ? 'Sending...' : <><FiSend /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}