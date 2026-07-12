import { useState, useRef, useEffect } from 'react';
import PhotoDisplay from './PhotoDisplay';
import ProjectAnimation from './ProjectAnimation';

export default function Section({ id, title, kanji, items, sectionId, itemsPerPage = 1 }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getPatternClass = (sectionId) => {
    if (sectionId === 'about') return 'pattern-asanoha';
    if (sectionId === 'experience') return 'pattern-shippo';
    if (sectionId === 'projects') return 'pattern-asanoha'; // Reusing for alternating variation
    return 'pattern-shippo';
  };

  const maxPage = items ? Math.ceil(items.length / itemsPerPage) - 1 : 0;

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(maxPage, prev + 1));
  };

  const currentItems = items ? items.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage) : [];

  return (
    <section className="panel" data-id={id} id={id} ref={sectionRef}>
      <div className={getPatternClass(id)}></div>
      {kanji && <div className="kanji-watermark" aria-hidden="true">{kanji}</div>}
      <PhotoDisplay sectionId={sectionId} />
      <div className="content-area" style={{ maxWidth: itemsPerPage > 1 ? '1400px' : undefined }}>
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h2>{title}</h2>
          {items && items.length > 1 && (
            <div className="card-pagination" style={{ display: 'flex', alignItems: 'center', gap: '16px', paddingBottom: '12px' }}>
              <button
                className="pagination-arrow"
                onClick={handlePrev}
                disabled={currentPage === 0}
                aria-label="Previous item"
              >
                ◀
              </button>
              <div style={{ fontSize: '20px', fontFamily: 'var(--font-display)', color: 'var(--text-tertiary)', minWidth: '60px', textAlign: 'center' }}>
                {currentPage + 1} / {maxPage + 1}
              </div>
              <button
                className="pagination-arrow"
                onClick={handleNext}
                disabled={currentPage === maxPage}
                aria-label="Next item"
              >
                ▶
              </button>
            </div>
          )}
        </div>

        <div className="pagination-container" style={{
          display: 'grid',
          gridTemplateColumns: currentItems.length > 1 ? 'repeat(2, 1fr)' : '1fr',
          gap: '32px',
          width: '100%',
          alignItems: 'stretch'
        }}>
          {currentItems.map((currentItem, index) => (
            <div className="card-wrapper" key={`${id}-${currentItem.title}-${currentPage}`} style={{ display: 'flex', width: '100%' }}>
              <article
                className="info-card"
                style={{
                  animation: isVisible ? `scrollUnroll 0.8s cubic-bezier(0.25, 1, 0.5, 1) ${index * 0.15}s forwards` : 'none',
                  opacity: 0,
                  maxWidth: '100%' /* Let grid control width */
                }}
              >
                <header className="card-header">
                  <h3>{currentItem.title}</h3>
                  <p className="card-org">{currentItem.org}</p>
                  <span className="card-period">{currentItem.period}</span>
                  {/* Inject Custom SVG Animation specifically for Projects */}
                  {id === 'projects' && <ProjectAnimation title={currentItem.title} />}
                </header>
                <ul className="card-points">
                  {currentItem.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
