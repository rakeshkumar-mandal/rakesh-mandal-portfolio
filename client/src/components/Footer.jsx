import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-logo">Dev.Portfolio</div>
      <div className="footer-copy" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
        © {year} Rakesh Mandal · Built with MERN Stack <FaHeart style={{ color: '#f87171', fontSize: 12 }} />
      </div>
      <div className="footer-socials">
        {[
          { href: 'https://github.com/rakeshkumar-mandal', icon: <FaGithub />, label: 'GitHub' },
          { href: 'https://www.linkedin.com/in/rakesh-kumar-mandal/', icon: <FaLinkedin />, label: 'LinkedIn' },
          { href: 'mailto:rakeshmandaltech@gmail.com', icon: <MdEmail />, label: 'Email' },
        ].map((s) => (
          <a key={s.label} href={s.href} className="social-link" target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" title={s.label}>
            {s.icon}
          </a>
        ))}
      </div>
    </footer>
  );
}
