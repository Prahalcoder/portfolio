import PhotoDisplay from './PhotoDisplay';

export default function Hero({ id, name, role, location, tagline, currentPosts, sectionId }) {
  return (
    <section className="panel hero" data-id={id} id={id}>
      <div className="pattern-seigaiha"></div>
      <div className="kanji-watermark" aria-hidden="true">自己紹介</div>
      <div className="content-area">
        <div className="hero-content">
          <p className="eyebrow" style={{ animationDelay: '0.1s' }}>Hello, I am</p>
          <h1 className="hero-name skewer-name" style={{ animationDelay: '0.2s' }}>
            {name.split('').map((char, index) => (
              <span key={index} className="skewer-letter">{char === ' ' ? '\u00A0' : char}</span>
            ))}
          </h1>
        </div>
      </div>
    </section>
  );
}
