import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronRight, ChevronLeft, Pause, Play, ArrowUp, Maximize2, X } from 'lucide-react';
import { siteConfig } from '../config';
import { BrandEmblem, WhatsAppIcon } from './Icons';
import { useAccessibility } from '../context/AccessibilityContext';

export function PublicFiguresGallery() {
  const { publicFigures, contact } = siteConfig;
  const items = publicFigures?.items || [];
  const { reducedMotion } = useAccessibility();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [liveStatus, setLiveStatus] = useState('');
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchStartY, setTouchStartY] = useState(null);

  const dialogRef = useRef(null);
  const total = items.length;
  const isPaused = isManuallyPaused || isInteracting || lightboxOpen || reducedMotion || total <= 1;

  const announceSlide = useCallback(
    (idx) => {
      const item = items[idx];
      if (item) {
        setLiveStatus(`תמונה ${idx + 1} מתוך ${total}: ${item.label} — ${item.title}`);
      }
    },
    [items, total]
  );

  const goNext = useCallback(
    (manual = false) => {
      if (total <= 1) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % total;
        if (manual) announceSlide(next);
        return next;
      });
    },
    [total, announceSlide]
  );

  const goPrev = useCallback(
    (manual = false) => {
      if (total <= 1) return;
      setActiveIndex((prev) => {
        const next = (prev - 1 + total) % total;
        if (manual) announceSlide(next);
        return next;
      });
    },
    [total, announceSlide]
  );

  const selectSlide = useCallback(
    (idx) => {
      setActiveIndex(idx);
      announceSlide(idx);
    },
    [announceSlide]
  );

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => goNext(false), 3800);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  // ניהול <dialog> תקני באמצעות showModal() ותמיכת light-dismiss לדפדפנים ללא closedby (כגון Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxOpen && !dialog.open) {
      dialog.showModal();
    } else if (!lightboxOpen && dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setLightboxOpen(false);
    };

    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without closedby="any" support (Safari)
    let cleanupFallback;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (cleanupFallback) cleanupFallback();
    };
  }, []);

  const handleTouchStart = (e) => {
    setIsInteracting(true);
    if (e.touches && e.touches[0]) {
      setTouchStartX(e.touches[0].clientX);
      setTouchStartY(e.touches[0].clientY);
    }
  };

  const handleTouchEnd = (e) => {
    setIsInteracting(false);
    if (touchStartX === null || !e.changedTouches || !e.changedTouches[0]) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    const deltaY = e.changedTouches[0].clientY - touchStartY;

    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext(true);
      } else {
        goPrev(true);
      }
    }
    setTouchStartX(null);
    setTouchStartY(null);
  };

  const handleCarouselKeyDown = (e) => {
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goNext(true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goPrev(true);
    }
  };

  const scrollToProduct = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      const navOffset = 90;
      const targetY = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      el.classList.add('highlight-target-card');
      setTimeout(() => {
        el.classList.remove('highlight-target-card');
      }, 2200);
    }
  };

  if (total === 0) return null;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const activeItem = items[activeIndex];

  const visibleSlots = total >= 3
    ? [
        { slot: 'prev', idx: prevIndex, item: items[prevIndex] },
        { slot: 'center', idx: activeIndex, item: activeItem },
        { slot: 'next', idx: nextIndex, item: items[nextIndex] }
      ]
    : [{ slot: 'center', idx: activeIndex, item: activeItem }];

  const pinWaUrl = `https://wa.me/${contact.whatsappPhone}?text=${encodeURIComponent(
    'שלום משכן לב ✨ אשמח לפרטים והזמנה של סיכת דש "שער המקדש"'
  )}`;

  return (
    <section
      id="public-figures-section"
      className="public-figures-section"
      aria-labelledby="public-figures-heading"
    >
      <div className="section-container">

        {/* כותרת מקטע ממלכתית ומכובדת */}
        <div className="section-header public-figures-header">
          <div className="section-badge">
            <BrandEmblem size={16} />
            <span>{publicFigures.badge}</span>
          </div>
          <h2 id="public-figures-heading" className="section-title">
            {publicFigures.title}
          </h2>
          <p className="section-subtitle">
            {publicFigures.subtitle}
          </p>
        </div>

        {/* גלריה מסתובבת ברזולוציית HD */}
        <div
          className="pf-carousel-shell"
          role="region"
          aria-roledescription="carousel"
          aria-label="גלריה מסתובבת של אישי ציבור עם סיכת המקדש"
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          onFocus={() => setIsInteracting(true)}
          onBlur={() => setIsInteracting(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleCarouselKeyDown}
        >
          {/* פס עליון עם חיווי סבב וכפתור השהייה תקני (WCAG 2.2.2) */}
          <div className="pf-toolbar">
            <span className="pf-counter">
              {activeItem.label} • {activeIndex + 1} מתוך {total}
            </span>
            <button
              type="button"
              className="pf-pause-btn"
              onClick={() => setIsManuallyPaused((prev) => !prev)}
              aria-pressed={isManuallyPaused}
            >
              {isManuallyPaused || reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              <span>{isManuallyPaused || reducedMotion ? 'המשך סיבוב' : 'השהיית סיבוב'}</span>
            </button>
          </div>

          <div className="pf-stage-wrapper">
            {/* כפתור קודם (ימין ב-RTL) */}
            <button
              type="button"
              className="pf-nav-btn pf-nav-prev"
              onClick={() => goPrev(true)}
              aria-label="התמונה הקודמת בגלריה"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>

            {/* במת הכרטיסיות המסתובבת */}
            <div className="pf-stage-track">
              {visibleSlots.map(({ slot, idx, item }) => {
                const isCenter = slot === 'center';
                const slideAriaLabel = `${idx + 1} מתוך ${total}: ${item.title}`;

                if (!isCenter) {
                  return (
                    <button
                      key={`${slot}-${item.id}`}
                      type="button"
                      className="pf-card pf-card-side"
                      onClick={() => selectSlide(idx)}
                      aria-label={`הצג תמונה ${idx + 1} מתוך ${total}: ${item.label}`}
                    >
                      <div className="pf-portrait-mat">
                        <div className="pf-portrait-frame">
                          <img
                            src={item.img}
                            alt={item.alt}
                            className="pf-portrait-img"
                            loading="lazy"
                            decoding="async"
                            width="1024"
                            height="1024"
                          />
                          <span className="pf-pin-pill" aria-hidden="true">
                            <BrandEmblem size={12} />
                            <span>סיכת המקדש</span>
                          </span>
                        </div>
                      </div>

                      <div className="pf-card-body">
                        <span className="pf-role-tag">{item.role}</span>
                        <span className="pf-card-title">{item.title}</span>
                      </div>
                    </button>
                  );
                }

                return (
                  <article
                    key={`${slot}-${item.id}`}
                    className="pf-card pf-card-active"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={slideAriaLabel}
                  >
                    <div className="pf-portrait-mat">
                      <button
                        type="button"
                        className="pf-portrait-frame pf-portrait-trigger"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`הגדלת תמונה: ${item.title}`}
                      >
                        <img
                          src={item.img}
                          alt={item.alt}
                          className="pf-portrait-img"
                          loading="lazy"
                          decoding="async"
                          width="1024"
                          height="1024"
                        />
                        <span className="pf-pin-pill" aria-hidden="true">
                          <BrandEmblem size={12} />
                          <span>סיכת המקדש</span>
                        </span>
                        <span className="pf-zoom-badge" aria-hidden="true">
                          <Maximize2 size={15} />
                        </span>
                      </button>
                    </div>

                    <div className="pf-card-body">
                      <span className="pf-role-tag">{item.role}</span>
                      <h3 className="pf-card-title">{item.title}</h3>
                      <p className="pf-card-context">{item.context}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* כפתור הבא (שמאל ב-RTL) */}
            <button
              type="button"
              className="pf-nav-btn pf-nav-next"
              onClick={() => goNext(true)}
              aria-label="התמונה הבאה בגלריה"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          </div>

          {/* אזור הכרזה שקט לקוראי מסך במעבר יזום בלבד */}
          <p className="visually-hidden" role="status" aria-live="polite">
            {liveStatus}
          </p>

          {/* לשוניות בחירה מהירה (תמונות ממוזערות) למעבר ישיר */}
          <nav className="pf-tabs-strip" aria-label="בחירת תמונה בגלריית אישי ציבור">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  className={`pf-thumb-tab ${isActive ? 'active' : ''}`}
                  onClick={() => selectSlide(idx)}
                  aria-label={`מעבר לתמונה ${idx + 1}: ${item.label}`}
                >
                  <img
                    src={item.img}
                    alt=""
                    className="pf-thumb-img"
                    loading="lazy"
                    decoding="async"
                    width="64"
                    height="64"
                  />
                  <span className="pf-thumb-label">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* הערת הקשר אתית + קישור ישיר להזמנת סיכת הדש בקולקציה (₪10) */}
        <div className="pf-footer-bridge">
          <p className="pf-disclaimer-note">{publicFigures.note}</p>
          <div className="pf-cta-row">
            <button
              type="button"
              className="btn btn-primary-gold pf-cta-pin"
              onClick={() => scrollToProduct('product-gold-temple-pin')}
            >
              <ArrowUp size={16} aria-hidden="true" />
              <span>להזמנת סיכת דש זהב (₪10)</span>
            </button>
            <button
              type="button"
              className="btn btn-outline pf-cta-collection"
              onClick={() => scrollToProduct('product-silver-temple-pin')}
            >
              <ArrowUp size={16} aria-hidden="true" />
              <span>סיכת דש כסף (₪10)</span>
            </button>
            <a
              href={pinWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp pf-cta-wa"
            >
              <WhatsAppIcon size={18} />
              <span>הזמנה ב-WhatsApp</span>
            </a>
          </div>
        </div>

      </div>

      {/* מודאל <dialog> תקני בהגדלת HD לצפייה מקרוב בסיכת המקדש */}
      <dialog
        ref={dialogRef}
        className="pf-lightbox-dialog"
        aria-labelledby="pf-lightbox-title"
        {...({ closedby: 'any' })}
        onKeyDown={handleCarouselKeyDown}
      >
        <div className="pf-lightbox-surface">
          <button
            type="button"
            className="pf-lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="סגור תצוגה מוגדלת"
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="pf-lightbox-media">
            <img
              src={activeItem.img}
              alt={activeItem.alt}
              className="pf-lightbox-img"
              width="1024"
              height="1024"
              fetchPriority="low"
            />
            <button
              type="button"
              className="pf-nav-btn pf-lightbox-nav pf-lightbox-prev"
              onClick={() => goPrev(true)}
              aria-label="תמונה קודמת"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="pf-nav-btn pf-lightbox-nav pf-lightbox-next"
              onClick={() => goNext(true)}
              aria-label="תמונה הבאה"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="pf-lightbox-caption">
            <span className="pf-role-tag">{activeItem.label} • {activeItem.role}</span>
            <h1 id="pf-lightbox-title">{activeItem.title}</h1>
            <p>{activeItem.context}</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
