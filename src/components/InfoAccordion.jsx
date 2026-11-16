import React from 'react';
import { ChevronDown, Sparkles, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config';

export function InfoAccordion() {
  return (
    <section className="info-accordion-section" aria-label="כיסופים למקדש ופרטי הזמנה">
      <div className="section-container info-accordion-container">
        
        {/* Accordion 1: כיסופים למקדש — ניסוח תורני-דתי-לאומי ייצוגי (Modern Web Guidance: accordion & animate-to-intrinsic-sizes) */}
        <details name="info-accordion" className="accordion-card" open>
          <summary className="accordion-header-btn">
            <div className="accordion-title-wrap">
              <Sparkles size={18} className="accordion-icon gold-icon" aria-hidden="true" />
              <span className="accordion-title">כיסופים למקדש – על החיבור לעיר הקודש</span>
            </div>
            <ChevronDown size={18} className="chevron-indicator" aria-hidden="true" />
          </summary>

          <div className="accordion-drawer-body">
            <p className="accordion-lead-quote">
              "אִם אֶשְׁכָּחֵךְ יְרוּשָׁלָ‍ִם תִּשְׁכַּח יְמִינִי, תִּדְבַּק לְשׁוֹנִי לְחִכִּי אִם לֹא אֶזְכְּרֵכִי..."
            </p>
            <p>
              הכיסופים לעיר הקודש, למקום מקדשנו ולבניין ציון ואריאל מלווים את עם ישראל בכל תחנות הדורות – לא רק כזיכרון עבר, אלא כשאיפה חיה, פועמת ומאירה בלב כל אחד ואחת מאיתנו.
            </p>
            <p>
              תכשיטי <strong>משכן לב</strong> נועדו לשאת את יופיים של שערי המקדש, חומות ירושלים ופסוקי הנצח קרוב אל הלב בחיי היומיום – כאות של קדושה, שייכות שורשית וחיבור עמוק לגאולת ירושלים.
            </p>
          </div>
        </details>

        {/* Accordion 2: כיצד מתבצעת ההזמנה */}
        <details name="info-accordion" className="accordion-card">
          <summary className="accordion-header-btn">
            <div className="accordion-title-wrap">
              <CheckCircle2 size={18} className="accordion-icon green-icon" aria-hidden="true" />
              <span className="accordion-title">כיצד מתבצעת ההזמנה והמשלוח?</span>
            </div>
            <ChevronDown size={18} className="chevron-indicator" aria-hidden="true" />
          </summary>

          <div className="accordion-drawer-body">
            <div className="how-steps-grid">
              <div className="how-step-item">
                <div className="step-num-badge">1</div>
                <div>
                  <strong>בחירת התכשיט</strong>
                  <span>בוחרים את הדגם הרצוי ולוחצים על "הזמנה ב-WhatsApp" להזמנה ישירה ומהירה.</span>
                </div>
              </div>

              <div className="how-step-item">
                <div className="step-num-badge">2</div>
                <div>
                  <strong>תשלום קל ב-Bit</strong>
                  <span>מעבירים תשלום ישירות באפליקציית Bit למספר <strong>{siteConfig.contact.displayPhone}</strong> – ללא צורך בכרטיס אשראי או בהרשמה.</span>
                </div>
              </div>

              <div className="how-step-item">
                <div className="step-num-badge">3</div>
                <div>
                  <strong>משלוח מהיר עד הבית</strong>
                  <span>התכשיט נארז באריזת שי מכובדת ונשלח אליכם לכל חלקי הארץ (משלוח חינם בהזמנה מעל ₪{siteConfig.shipping.freeThreshold}).</span>
                </div>
              </div>
            </div>
          </div>
        </details>

      </div>
    </section>
  );
}
