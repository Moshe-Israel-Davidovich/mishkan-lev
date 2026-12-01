import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, ArrowDown } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { siteConfig } from '../config';

export function ProductCard({ product }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchStartY, setTouchStartY] = useState(null);

  const images = product.images && product.images.length > 0
    ? product.images
    : ['/images/products/gold_heart_stone.jpg'];

  // התמונות הנעות: החלפה חלקה ואוטומטית של התמונות כל 3.8 שניות
  useEffect(() => {
    if (isPaused || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3800);

    return () => clearInterval(timer);
  }, [isPaused, images.length]);

  const nextImage = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // תמיכה מלאה בסווייפ (Swipe Gestures) במובייל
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
      if (deltaX < 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
    setTouchStartX(null);
    setTouchStartY(null);
  };

  const hasPrice = typeof product.price === 'number' && product.price > 0;

  // קישור ישיר ל-WhatsApp עם הודעה מוכנה ומדויקת לפריט זה
  const waPriceLine = hasPrice ? `\nמחיר: ₪${product.price}` : '';
  const waMessage = `שלום משכן לב,\nאני מעוניין/ת להזמין את: ${product.name} (${product.subtitle})${waPriceLine}\n\nאשמח לקבל פרטים ${hasPrice ? 'לביצוע תשלום ב-Bit ומשלוח' : 'ומחיר להזמנה ב-Bit ומשלוח'}. תודה!`;
  const waUrl = `https://wa.me/${siteConfig.contact.whatsappPhone}?text=${encodeURIComponent(waMessage)}`;

  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) {
      const navOffset = 90;
      const targetY = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    }
  };

  return (
    <article 
      id={`product-${product.id}`}
      className="product-card" 
      aria-label={product.name}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      
      {/* אזור תמונות נעות עם תמיכת סווייפ במובייל */}
      <div 
        className="product-media-wrapper"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        
        {/* תצוגת התמונה הנעה עם אנימציית מעבר חלקה */}
        <div className="carousel-view">
          {images.map((imgSrc, idx) => (
            <img
              key={`${imgSrc}-${idx}`}
              src={imgSrc}
              alt={idx === currentImageIndex ? `${product.name} - תצוגה ${idx + 1}` : ''}
              aria-hidden={idx !== currentImageIndex}
              className={`product-image product-slide-img ${idx === currentImageIndex ? 'is-active' : ''}`}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              width="600"
              height="600"
            />
          ))}

          {/* חיצי מעבר ידני */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="carousel-btn carousel-btn-next"
                onClick={nextImage}
                aria-label="תמונה הבאה"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                className="carousel-btn carousel-btn-prev"
                onClick={prevImage}
                aria-label="תמונה קודמת"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}

          {/* נקודות ניווט */}
          {images.length > 1 && (
            <div className="carousel-dots" role="tablist" aria-label="בחירת תמונה">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentImageIndex}
                  className={`dot-indicator ${idx === currentImageIndex ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(idx);
                  }}
                  aria-label={`מעבר לתמונה ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* שורת תמונות ממוזערות */}
        {images.length > 1 && (
          <div className="thumbnail-strip">
            {images.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                className={`thumb-btn ${idx === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(idx)}
                aria-label={`תצוגה מקדימה ${idx + 1}`}
              >
                <img src={imgUrl} alt="" className="thumb-img" />
              </button>
            ))}
          </div>
        )}

      </div>

      {/* פרטי המוצר */}
      <div className="product-info">
        
        <div className="product-header">
          <h3 className="product-title">{product.name}</h3>
          <div className="product-pricing">
            {hasPrice ? (
              <span className="current-price">₪{product.price}</span>
            ) : (
              <span className="current-price price-tbd">מחיר יתעדכן</span>
            )}
          </div>
        </div>

        <p className="product-subtitle">{product.subtitle}</p>

        {/* כפתור הזמנה ישיר ב-WhatsApp + קישור עדין לשאר דרכי ההזמנה למטה */}
        <div className="compact-order-bar">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-compact-wa"
            title={`הזמנה מהירה ב-WhatsApp של ${product.name}`}
          >
            <WhatsAppIcon size={18} />
            <span>הזמנה ב-WhatsApp</span>
          </a>

          <button
            type="button"
            className="btn-more-ways"
            onClick={scrollToContact}
            title="מעבר לתשלום ב-Bit, דוא&quot;ל ודרכי יצירת קשר נוספות"
          >
            <span>לעוד דרכים</span>
            <ArrowDown size={13} aria-hidden="true" />
          </button>
        </div>

      </div>

    </article>
  );
}
