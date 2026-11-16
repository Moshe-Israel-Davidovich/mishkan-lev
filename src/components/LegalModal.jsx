import React, { useState, useEffect, useRef } from 'react';
import { X, ShieldCheck, Printer, Send, CheckCircle2 } from 'lucide-react';
import { defaultLegalContent } from '../data/legalContent';
import { siteConfig } from '../config';
import { WhatsAppIcon } from './Icons';

export function LegalModal({ activeDocId, onClose, onSelectDoc }) {
  const dialogRef = useRef(null);
  const [cancelName, setCancelName] = useState('');
  const [cancelContact, setCancelContact] = useState('');
  const [cancelOrder, setCancelOrder] = useState('');
  const [cancelReason, setCancelReason] = useState('');
  const [cancelSent, setCancelSent] = useState(false);

  // Modern Web Guidance: native <dialog> with showModal() and declarative light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeDocId) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [activeDocId]);

  if (!activeDocId) return null;

  const currentDoc = defaultLegalContent[activeDocId] || defaultLegalContent.terms;

  const docTabs = [
    { id: 'terms', label: 'תקנון האתר' },
    { id: 'cancellation', label: 'ביטול עסקה (חוק הגנת הצרכן)' },
    { id: 'warranty', label: 'תעודת אחריות על תכשיטים' },
    { id: 'privacy', label: 'מדיניות פרטיות (תיקון 13)' },
    { id: 'accessibility', label: 'הצהרת נגישות (ת"י 5568)' }
  ];

  const handlePrint = () => {
    window.print();
  };

  // Fallback for browsers without native closedby="any" support
  const handleDialogClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (e.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isInside = (
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width
    );

    if (!isInside) {
      onClose();
    }
  };

  const handleSendCancellationWa = (e) => {
    e.preventDefault();
    if (!cancelName.trim() || !cancelContact.trim()) {
      alert('נא למלא שם וטלפון/מייל ליצירת קשר');
      return;
    }
    const msg = `שלום הנהלת ${siteConfig.brand.name},\nברצוני להודיע על ביטול עסקה בהתאם לחוק הגנת הצרכן:\n• שם מלא: ${cancelName}\n• טלפון/מייל: ${cancelContact}\n• מספר הזמנה/תאריך: ${cancelOrder || 'לא צוין'}\n• סיבה/הערות: ${cancelReason || 'אין'}\n\nאשמח לקבל אישור ופרטי החזר. תודה!`;
    const url = `https://wa.me/${siteConfig.contact.whatsappPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    setCancelSent(true);
  };

  const handleSendCancellationMail = (e) => {
    e.preventDefault();
    if (!cancelName.trim() || !cancelContact.trim()) {
      alert('נא למלא שם וטלפון/מייל ליצירת קשר');
      return;
    }
    const subject = encodeURIComponent(`הודעת ביטול עסקה - ${cancelName}`);
    const body = encodeURIComponent(
      `שלום הנהלת ${siteConfig.brand.name},\n\nברצוני להודיע על ביטול עסקה בהתאם לחוק הגנת הצרכן:\n• שם מלא: ${cancelName}\n• טלפון/דוא"ל לחזרה: ${cancelContact}\n• מספר הזמנה או תאריך: ${cancelOrder || 'לא צוין'}\n• סיבת הביטול / הערות: ${cancelReason || 'ללא'}\n\nבברכה,\n${cancelName}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setCancelSent(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog-native"
      closedby="any"
      aria-labelledby="legal-modal-title"
      onClick={handleDialogClick}
      onClose={onClose}
    >
      <div className="modal-card legal-modal-card">
        
        {/* Header */}
        <div className="modal-header">
          <div className="legal-header-titles">
            <h2 id="legal-modal-title" className="modal-title">{currentDoc.title}</h2>
            <p className="legal-doc-subtitle">{currentDoc.subtitle}</p>
          </div>

          <div className="legal-header-actions">
            <button
              type="button"
              className="btn-icon-print"
              onClick={handlePrint}
              title="הדפס מסמך זה"
              aria-label="הדפס מסמך"
            >
              <Printer size={18} />
            </button>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="סגור חלונית נהלים"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation Tabs between legal docs */}
        <div className="legal-tabs-bar" role="tablist" aria-label="לשוניות מסמכים משפטיים">
          {docTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeDocId === tab.id}
              className={`legal-tab-btn ${activeDocId === tab.id ? 'active' : ''}`}
              onClick={() => onSelectDoc(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="modal-body legal-modal-body">
          
          {/* טופס ייעודי לביטול עסקה כחוק בלשונית ביטול */}
          {activeDocId === 'cancellation' && (
            <div className="cancellation-form-card">
              <h3 className="cancellation-form-title">
                טופס מקוון להודעה על ביטול עסקה (חוק הגנת הצרכן)
              </h3>
              <p className="cancellation-form-desc">
                בהתאם לתיקון לחוק הגנת הצרכן, באפשרותך לשלוח הודעת ביטול ישירה ומהירה בוואטסאפ או בדוא"ל בלחיצה אחת:
              </p>

              {cancelSent ? (
                <div className="cancel-success-box">
                  <CheckCircle2 size={24} className="cancel-success-icon" />
                  <div>
                    <strong>הודעת הביטול הוכנה ונשלחה בהצלחה!</strong>
                    <p>נציג שירות הלקוחות יחזור אליך בהקדם לאישור קבלת הפנייה והשלמת הזיכוי.</p>
                  </div>
                </div>
              ) : (
                <form className="cancellation-form" onSubmit={handleSendCancellationWa}>
                  <div className="cancel-form-grid">
                    <div className="cancel-field">
                      <label htmlFor="cancel-name">שם מלא *</label>
                      <input
                        id="cancel-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="ישראל ישראלי"
                        value={cancelName}
                        onChange={(e) => setCancelName(e.target.value)}
                      />
                    </div>
                    <div className="cancel-field">
                      <label htmlFor="cancel-contact">טלפון או אימייל *</label>
                      <input
                        id="cancel-contact"
                        type="text"
                        required
                        autoComplete="tel"
                        placeholder="050-0000000 / email@domain.com"
                        value={cancelContact}
                        onChange={(e) => setCancelContact(e.target.value)}
                      />
                    </div>
                    <div className="cancel-field">
                      <label htmlFor="cancel-order">מספר הזמנה או תאריך רכישה</label>
                      <input
                        id="cancel-order"
                        type="text"
                        placeholder="לדוגמה: תליון כתר / תאריך 15.02"
                        value={cancelOrder}
                        onChange={(e) => setCancelOrder(e.target.value)}
                      />
                    </div>
                    <div className="cancel-field">
                      <label htmlFor="cancel-reason">סיבת ביטול או הערות (לא חובה)</label>
                      <input
                        id="cancel-reason"
                        type="text"
                        placeholder="פירוט חופשי לבקשתך"
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="cancel-form-actions">
                    <button
                      type="submit"
                      className="btn-cancel-wa"
                      title="שליחת הודעת ביטול ישירה בוואטסאפ"
                    >
                      <WhatsAppIcon size={18} />
                      <span>שליחה מהירה ב-WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      className="btn-cancel-mail"
                      onClick={handleSendCancellationMail}
                    >
                      <Send size={16} />
                      <span>שליחה בדוא"ל</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          <div className="legal-sections-container">
            {(currentDoc.sections || []).map((sec, idx) => (
              <div key={sec.id || idx} className="legal-section-block">
                <h3 className="legal-sec-title">{sec.title}</h3>
                <div className="legal-sec-content">
                  {sec.content.split('\n\n').map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer legal-modal-footer">
          <div className="legal-footer-note">
            <ShieldCheck size={16} />
            <span>הגנה צרכנית מלאה • 14 ימי ביטול עסקה כחוק • אפס כרטיסי אשראי שמורים באתר</span>
          </div>
          <button type="button" className="btn-secondary" onClick={onClose}>
            סגור
          </button>
        </div>

      </div>
    </dialog>
  );
}
