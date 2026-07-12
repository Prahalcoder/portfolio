import { useEffect, useState } from 'react';
import { FiHome, FiBriefcase, FiBook, FiCode, FiAward, FiStar, FiMail, FiFileText } from 'react-icons/fi';

export default function Sidebar({ activeSection, theme, onResumeOpen }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home', icon: FiHome },
    { id: 'experience', label: 'Experience', icon: FiBriefcase },
    { id: 'education', label: 'Education', icon: FiBook },
    { id: 'projects', label: 'Projects', icon: FiCode },
    { id: 'achievements', label: 'Achievements', icon: FiAward },
    { id: 'patents', label: 'Patents', icon: FiAward },
    { id: 'funded-projects', label: 'Funded Projects', icon: FiAward },
    { id: 'skills', label: 'Skills', icon: FiStar },
    { id: 'certifications', label: 'Certifications', icon: FiAward },
    { id: 'resume', label: 'Resume', icon: FiFileText, action: 'resume' },
    { id: 'contact', label: 'Contact', icon: FiMail },
  ];

  return (
    <>
      {/* Hidden hotzone to trigger hover reveal on the left edge */}
      <div className="sidebar-trigger" aria-hidden="true">◀</div>

      <aside className={`sidebar ${mounted ? 'visible' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">PJ</div>
        </div>

        <nav className="sidebar-nav" aria-label="Main Navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.action === 'resume') {
                      onResumeOpen?.();
                      return;
                    }
                    document.querySelector(`#${item.id}`)?.scrollIntoView({
                      behavior: 'smooth',
                    });
                  }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

      </aside>
    </>
  );
}
