import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Pause, Play } from 'lucide-react';
import { siteConfig } from '../config';

export function PublicFiguresGallery() {
  const items = siteConfig.publicFiguresPinGallery || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchStartY, setTouchStartY] = useState(null);

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  if (items.length === 0) return null;

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % items.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    if (e.touches && e.touches[0]) {
      setTouchStartX(e.touches[0].clientX);
      setTouchStartY(e.touches[0].clientY);
    }
  };

  const handleTouchEnd = (e) => {
    setIsPaused(false);
    if (touchStartX === null || !e.changedTouches || !e.changedTouches[0]) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    const deltaY = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) nextSlide();
      else prevSlide();
    }
    setTouchStartX(null);
    setTouchStartY(null);
  };

  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  const renderCard = (item, variant, onClickHandler) => {
    const isActive = variant === 'active';
    const Tag = isActive ? 'article' : 'button';
    return (
      <Tag
        key={`${item.id}-${variant}`}
        type={isActive ? undefined : 'button'}
        className={`pf-card ${isActive ? 'pf-card-active' : 'pf-card-side'}`}
        onClick={onClickHandler}
        aria-label={item.alt}
      >
        <div className="pf-portrait-mat" style={{ marginBottom: 0 }}>
          <div className="pf-portrait-frame">
            <img
              src={item.img}
              alt={item.alt}
              className="pf-portrait-img"
              loading="lazy"
              decoding="async"
              width="400"
              height="400"
            />
          </div>
        </div>
      </Tag>
    );
  };

  return (
    <section
      id="public-figures-section"
      className="public-figures-section"
      aria-labelledby="public-figures-title"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="section-container">
        <div className="section-header public-figures-header">
          <h2 id="public-figures-title" className="section-title">
            במרחב הציבורי
          </h2>
        </div>

        <div
          className="pf-carousel-shell"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="pf-toolbar">
            <span className="pf-counter" aria-live="polite">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              className="pf-pause-btn"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
            >
              {isPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
              <span>{isPaused ? 'המשך' : 'השהה'}</span>
            </button>
          </div>

          <div className="pf-stage-wrapper">
            <button
              type="button"
              className="pf-nav-btn"
              onClick={prevSlide}
              aria-label="התמונה הקודמת"
            >
              <ChevronRight size={20} />
            </button>

            <div className="pf-stage-track">
              {renderCard(items[prevIndex], 'side', prevSlide)}
              {renderCard(items[activeIndex], 'active')}
              {renderCard(items[nextIndex], 'side', nextSlide)}
            </div>

            <button
              type="button"
              className="pf-nav-btn"
              onClick={nextSlide}
              aria-label="התמונה הבאה"
            >
              <ChevronLeft size={20} />
            </button>
          </div>

          <div className="pf-tabs-strip" role="tablist" aria-label="בחירת תמונה">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`pf-thumb-tab ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPaused(true);
                }}
              >
                <img src={item.img} alt={item.alt} className="pf-thumb-img" loading="lazy" />
                <span className="pf-thumb-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
