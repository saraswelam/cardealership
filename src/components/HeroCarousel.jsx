import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function HeroCarousel({ slides, dir }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const go = (direction) => {
    setActive((index) => (index + direction + slides.length) % slides.length);
  };

  const slide = slides[active];
  const previousIcon = dir === 'rtl' ? <ChevronRight size={24} /> : <ChevronLeft size={24} />;
  const nextIcon = dir === 'rtl' ? <ChevronLeft size={24} /> : <ChevronRight size={24} />;

  return (
    <section className="hero-section" id="home">
      <div className="hero-media">
        <img src={slide.image} alt={slide.title} />
      </div>
      <div className="hero-content">
        <span className="eyebrow">{slide.eyebrow}</span>
        <h1>{slide.title}</h1>
        <p>{slide.summary}</p>
        <div className="hero-dots" aria-label="Carousel slides">
          {slides.map((item, index) => (
            <button key={item.title} className={index === active ? 'active' : ''} type="button" onClick={() => setActive(index)} aria-label={`Show ${item.title}`} />
          ))}
        </div>
      </div>
      <div className="hero-controls">
        <button className="icon-button" type="button" onClick={() => go(-1)} aria-label="Previous slide">
          {previousIcon}
        </button>
        <button className="icon-button" type="button" onClick={() => go(1)} aria-label="Next slide">
          {nextIcon}
        </button>
      </div>
    </section>
  );
}
