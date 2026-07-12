import { useState, useEffect } from 'react';
import '../styles/ResumeViewer.css';

function ResumeCard({ title, eyebrow, children, className = '' }) {
  return (
    <section className={`resume-card ${className}`.trim()}>
      <div className="resume-card-heading">
        {eyebrow && <span className="resume-card-eyebrow">{eyebrow}</span>}
        <h3>{title}</h3>
      </div>
      {children}
    </section>
  );
}

function ResumeEntry({ item }) {
  return (
    <article className="resume-entry">
      <div className="resume-entry-header">
        <div>
          <h4>{item.title}</h4>
          <p className="resume-entry-org">{item.org}</p>
        </div>
        {item.period && <span className="resume-entry-period">{item.period}</span>}
      </div>
      {item.points?.length > 0 && (
        <ul className="resume-entry-points">
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

function ResumeSectionList({ items }) {
  return (
    <div className="resume-section-list">
      {items.map((item) => (
        <ResumeEntry key={`${item.title}-${item.period}`} item={item} />
      ))}
    </div>
  );
}

function ResumeSkillBlock({ item }) {
  return (
    <article className="resume-skill-block">
      <div className="resume-entry-header">
        <div>
          <h4>{item.title}</h4>
          <p className="resume-entry-org">{item.org}</p>
        </div>
        <span className="resume-entry-period">{item.period}</span>
      </div>
      <ul className="resume-entry-points">
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  );
}

export default function ResumeViewer({ isOpen, onClose, resumeData }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if (isOpen && e.key === '+') setScale(s => Math.min(s + 0.1, 2));
      if (isOpen && e.key === '-') setScale(s => Math.max(s - 0.1, 0.5));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const data = resumeData ?? {};
  const contact = data.contact ?? {};

  return (
    <div className="resume-overlay" onClick={onClose}>
      <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
        <div className="resume-header">
          <h2>My Resume</h2>
          <div className="resume-controls">
            <button
              className="zoom-btn"
              onClick={() => setScale((s) => Math.max(s - 0.1, 0.75))}
              title="Zoom Out (Press -)"
            >
              −
            </button>
            <span className="zoom-level">{Math.round(scale * 100)}%</span>
            <button
              className="zoom-btn"
              onClick={() => setScale((s) => Math.min(s + 0.1, 1.25))}
              title="Zoom In (Press +)"
            >
              +
            </button>
            <button 
              className="close-btn" 
              onClick={onClose}
              title="Close (Press Esc)"
            >
              ✕
            </button>
          </div>
        </div>
        
        <div className="resume-container">
          <div
            className="resume-sheet"
            style={{ '--resume-scale': scale }}
          >
            <header className="resume-top">
              <div>
                <p className="resume-kicker">Updated Curriculum Vitae</p>
                <h3>{data.name ?? 'J Prahaladhan'}</h3>
                <p className="resume-role">{data.role ?? ''}</p>
              </div>
              <div className="resume-contact-stack">
                {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
                {contact.phone && <a href={`tel:${contact.phone}`}>{contact.phone}</a>}
                {contact.linkedin && <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer">{contact.linkedin}</a>}
                {data.contact?.portfolio && <span>{data.contact.portfolio}</span>}
              </div>
            </header>

            <div className="resume-columns">
              <div className="resume-column">
                <ResumeCard title="Profile" eyebrow="Overview">
                  <p className="resume-summary">{data.tagline}</p>
                  <ul className="resume-meta-list">
                    {data.location && <li>{data.location}</li>}
                    {data.currentPosts?.slice(0, 4).map((post) => (
                      <li key={post}>{post}</li>
                    ))}
                  </ul>
                </ResumeCard>

                <ResumeCard title="Education" eyebrow="Academic Background">
                  <ResumeSectionList items={data.education ?? []} />
                </ResumeCard>

                <ResumeCard title="Experience" eyebrow="Research Work">
                  <ResumeSectionList items={data.experience ?? []} />
                </ResumeCard>

                <ResumeCard title="Skills" eyebrow="Technical Stack">
                  <div className="resume-skill-list">
                    {(data.skills ?? []).map((item) => (
                      <ResumeSkillBlock key={item.title} item={item} />
                    ))}
                  </div>
                </ResumeCard>

                <ResumeCard title="Creative & Social Initiatives" eyebrow="Community">
                  <ResumeSectionList items={data.initiatives ?? []} />
                </ResumeCard>
              </div>

              <div className="resume-column">
                <ResumeCard title="Funded Projects" eyebrow="Grants">
                  <ResumeSectionList items={data.fundedProjects ?? []} />
                </ResumeCard>

                <ResumeCard title="Projects" eyebrow="Selected Work">
                  <ResumeSectionList items={data.projects ?? []} />
                </ResumeCard>

                <ResumeCard title="Patents" eyebrow="Intellectual Property">
                  <ResumeSectionList items={data.patents ?? []} />
                </ResumeCard>

                <ResumeCard title="Achievements" eyebrow="Recognition">
                  <ResumeSectionList items={data.achievements ?? []} />
                </ResumeCard>

                <ResumeCard title="Professional Engagement & Leadership" eyebrow="IEEE & Campus Roles">
                  <ResumeSectionList items={data.leadership ?? []} />
                </ResumeCard>
              </div>
            </div>
          </div>
        </div>
        
        <div className="resume-footer">
          <p className="hint">Use zoom controls or press + / - keys to adjust size | Scroll to review the two-column CV | Press Esc to close</p>
        </div>
      </div>
    </div>
  );
}
