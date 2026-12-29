import { useEffect } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiVercel,
  SiRender,
  SiCplusplus,
  SiPython,
  SiPostman,
  SiGooglegemini,
} from 'react-icons/si';
import { FiLock, FiServer, FiBox, FiCode } from 'react-icons/fi';

const categories = [
  {
    label: 'Frontend',
    skills: [
      { icon: <SiReact color="#61DAFB" />, name: 'React.js', pct: 92 },
      { icon: <SiNextdotjs color="#FFFFFF" />, name: 'Next.js', pct: 78 },
      { icon: <SiJavascript color="#F7DF1E" />, name: 'JavaScript (ES6+)', pct: 90 },
      { icon: <SiTailwindcss color="#06B6D4" />, name: 'Tailwind CSS', pct: 88 },
      { icon: <SiHtml5 color="#E34F26" />, name: 'HTML5 / CSS3', pct: 95 },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { icon: <SiNodedotjs color="#5FA04E" />, name: 'Node.js', pct: 85 },
      { icon: <SiExpress color="#FFFFFF" />, name: 'Express.js', pct: 88 },
      { icon: <FiServer color="#00F5FF" />, name: 'REST APIs', pct: 90 },
      { icon: <FiLock color="#A78BFA" />, name: 'JWT Auth', pct: 82 },
      { icon: <SiGooglegemini color="#8E75B2" />, name: 'Gemini AI', pct: 75 },
    ],
  },
  {
    label: 'Database & Deployment',
    skills: [
      { icon: <SiMongodb color="#47A248" />, name: 'MongoDB', pct: 85 },
      { icon: <SiMysql color="#4479A1" />, name: 'MySQL', pct: 70 },
      { icon: <SiGit color="#F05032" />, name: 'Git & GitHub', pct: 90 },
      { icon: <SiVercel color="#FFFFFF" />, name: 'Vercel', pct: 85 },
      { icon: <SiRender color="#46E3B7" />, name: 'Render', pct: 80 },
    ],
  },
  {
    label: 'Core & Tools',
    skills: [
      { icon: <SiCplusplus color="#00599C" />, name: 'C++ / DSA', pct: 80 },
      { icon: <FiBox color="#00F5FF" />, name: 'OOP', pct: 87 },
      { icon: <SiPython color="#3776AB" />, name: 'Python (Basics)', pct: 72 },
      { icon: <SiPostman color="#FF6C37" />, name: 'Postman', pct: 88 },
      { icon: <FiCode color="#007ACC" />, name: 'VS Code', pct: 95 },
    ],
  },
];

export default function Skills() {
  useEffect(() => {
    const fills = document.querySelectorAll('.skill-fill');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const w = e.target.getAttribute('data-w');
          e.target.style.width = w + '%';
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    fills.forEach(f => observer.observe(f));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills">
      <div className="reveal">
        <div className="section-label">Technical Skills</div>
        <h2 className="section-title">The Stack I <span className="grad-text">Build With</span></h2>
        <p className="section-sub">
          Proficient in the MERN stack, with strong problem-solving skills in C++ and a solid foundation in core computer science.
        </p>
      </div>
      <div className="skills-wrap">
        {categories.map(cat => (
          <div className="skills-cat reveal" key={cat.label}>
            <div className="cat-label">{cat.label}</div>
            <div className="skills-grid">
              {cat.skills.map(s => (
                <div className="skill-card" key={s.name}>
                  <span className="skill-icon" style={{ display: 'flex', justifyContent: 'center', fontSize: 28 }}>{s.icon}</span>
                  <div className="skill-name">{s.name}</div>
                  <div className="skill-bar">
                    <div className="skill-fill" data-w={s.pct} style={{ width: 0 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
