import { useEffect, useState } from 'react';

const photoModules = import.meta.glob('../assets/photos/**/*.{png,jpg,jpeg,webp,avif,gif,PNG,JPG,JPEG,WEBP,AVIF,GIF}', {
  eager: true,
  import: 'default',
});

const images = Object.values(photoModules).sort((left, right) => String(left).localeCompare(String(right)));

export default function Slideshow({ theme }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) {
      return undefined;
    }

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`slideshow theme-${theme}`} aria-hidden="true">
      {images.length > 0 ? (
        images.map((image, imageIndex) => (
          <div
            key={image}
            className={`slide ${imageIndex === index ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))
      ) : (
        <div className="slide active" />
      )}
      <div className="slideshow-overlay" />
    </div>
  );
}
