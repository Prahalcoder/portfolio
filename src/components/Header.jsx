import { FiSun, FiMoon } from 'react-icons/fi';
import '../styles/Header.css';

export default function Header({ theme, onThemeToggle, onResumeOpen }) {
  return (
    <header className="app-header">
      <div className="header-left">
        {/* Decorative sword element */}
        <div className="sword-icon" aria-hidden="true">刀</div>
        <div className="header-title">
          <span className="title-main">Prahaladhan</span>
          <span className="title-sub">Engineer & AI Developer</span>
        </div>
      </div>

      <div className="header-right">
        <button
          className={`theme-toggle lantern lantern-red ${theme}`}
          onClick={onThemeToggle}
          title="Toggle Theme"
          aria-label="Toggle Theme"
        >
          <span className="lantern-rope" aria-hidden="true"></span>
          <span className="lantern-shell" aria-hidden="true">
            <span className="lantern-glow"></span>
            <span className="lantern-top"></span>
            <span className="lantern-body lantern-ribbed">
              {theme === 'dark' ? <FiMoon size={18} /> : <FiSun size={18} />}
            </span>
            <span className="lantern-bottom"></span>
          </span>
        </button>
      </div>
    </header>
  );
}
