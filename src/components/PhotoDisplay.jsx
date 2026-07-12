import { useEffect, useState } from 'react';

const photoModules = import.meta.glob('../assets/photos/**/*.{png,jpg,jpeg,webp,avif,gif,PNG,JPG,JPEG,WEBP,AVIF,GIF}', {
  eager: true,
  import: 'default',
});

const images = Object.values(photoModules).sort((left, right) => String(left).localeCompare(String(right)));

export default function PhotoDisplay({ sectionId }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Small delay to allow sections to load
    const timer = setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (!section) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(entry.isIntersecting);
        },
        { threshold: 0.5 }
      );

      observer.observe(section);
      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, [sectionId]);

  if (images.length < 2) return null;

  if (sectionId === 'about') {
    return (
      <div className={`photo-display ${isVisible ? 'is-visible' : ''}`}>
        <div className="photo-circle hero-photo" style={{ backgroundImage: `url(${images[1]})` }} />
      </div>
    );
  }

  if (sectionId === 'contact') {
    return (
      <div className={`photo-display ${isVisible ? 'is-visible' : ''}`}>
        <div className="photo-circle" style={{ backgroundImage: `url(${images[0]})` }} />
        <p className="smile-text" style={{ textAlign: 'center', marginTop: '16px', fontFamily: 'var(--font-display)', color: 'var(--text-secondary)', fontStyle: 'italic', letterSpacing: '1px' }}>smile pls</p>
      </div>
    );
  }

  return null;
}
