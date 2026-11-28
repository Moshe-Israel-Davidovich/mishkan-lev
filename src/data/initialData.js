/**
 * 🏛️ משכן לב (Mishkan Lev) — נתוני ברירת מחדל של החנות, המוצרים והתכנים
 * 
 * הנתונים ניתנים לעריכה מלאה ע"י המנהל מפאנל הניהול, ונשמרים באופן מקומי ומאובטח.
 */

export const INITIAL_STORE_CONFIG = {
  storeName: "משכן לב",
  tagline: "תכשיטי בית המקדש וירושלים — קדושה ויופי מול הלב",
  announcement: "✨ משלוח מהיר לכל חלקי הארץ | תשלום נוח ומאובטח ב-Bit | אחריות מלאה על כל תכשיט",
  vision: {
    badge: "החזון והשליחות שלנו",
    title: "לחבר את הלב לקדושת ירושלים ולבית המקדש",
    subtitle: "יצירה ישראלית בעבודת יד מוקפדת המשלבת קדושה, זיכרון היסטורי ויופי עדין ביום-יום",
    paragraphs: [
      "ב'משכן לב' אנחנו מאמינים שבית המקדש וירושלים אינם רק זיכרון עתיק מן העבר, אלא מקור חי ופועם של אור, זהות, תקווה וחיבור פנימי עמוק. כל תכשיט בסדרה נוצר מתוך התרגשות, אהבה וכבוד עמוק למסורת הדורות.",
      "השרשראות שלנו מעוצבות בקפידה תוך הקפדה על חומרים מובחרים — כסף סטרלינג 925 וציפויי זהב עמידים בסטנדרט גבוה. הן נועדו להעניק לך, או למי שיקר ללבך, תזכורת יומיומית מוחשית לירושלים השלמה, ליופיה של העיר ולכמיהה התמידית לבית מקדשנו.",
      "כל הזמנה נארזת באהבה בסטודיו שלנו, עם תעודת אחריות מלאה וברכה מכל הלב."
    ],
    features: [
      {
        id: "craft",
        title: "צורפות בוטיק מדויקת",
        desc: "חיתוכי לייזר עדינים וגימור ידני מוקפד בכל מוטיב ושער"
      },
      {
        id: "materials",
        title: "חומרים איכותיים ועמידים",
        desc: "כסף סטרלינג 925 וציפוי זהב 18K עמיד לשמירה לאורך זמן"
      },
      {
        id: "service",
        title: "קשר אישי וישיר",
        desc: "מענה אנושי מהיר ב-WhatsApp, משלוח מהיר ותשלום פשוט ב-Bit"
      }
    ]
  },
  contact: {
    phone: "050-1234567",
    whatsapp: "972501234567",
    bitPhone: "050-1234567",
    bitName: "משכן לב - תכשיטים",
    email: "mishkan.lev.store@gmail.com",
    address: "ירושלים, ישראל",
    operatingHours: "ימים א'-ה': 09:00 - 19:00 | ימי ו': 09:00 - 13:00"
  },
  shipping: {
    standardShippingFee: 25,
    freeShippingThreshold: 150,
    estimatedDays: "3-7 ימי עסקים"
  }
};

export const INITIAL_PRODUCTS = [
  {
    id: "necklace-silver-temple",
    name: 'שרשרת כסף "עולים לירושלים"',
    subtitle: 'שער המקדש עם עולי רגל ועיטורי גפן עדינים',
    price: 35,
    originalPrice: 45,
    category: "כסף סטרלינג 925",
    categorySlug: "silver",
    material: "כסף סטרלינג 925 איכותי בגימור מבריק",
    dimensions: 'רוחב תליון: כ-4.8 ס"מ | אורך שרשרת: 45 ס"מ + 5 ס"מ חוליות הארכה',
    description: 'שרשרת כסף יפהפייה ועדינה, המשלבת את שער המקדש המפואר, צלליות עולי רגל בדרכם לעיר הקודש וסלסול גפן עשיר ומפורט. יצירה המבטאת שמחה, כמיהה וחיבור שורשי.',
    badge: "מומלץ הבוטיק",
    inStock: true,
    rating: 5.0,
    reviewsCount: 18,
    images: [
      "/images/products/silver_temple_main.jpg",
      "/images/products/silver_temple_pomegranate.jpg",
      "/images/products/silver_temple_slate.jpg",
      "/images/products/silver_temple_wide.jpg"
    ]
  },
  {
    id: "necklace-gold-jerusalem-gates",
    name: 'שרשרת זהב "שערי ירושלים"',
    subtitle: 'פנורמת חומות ירושלים עם שער המקדש ולב פנימי',
    price: 45,
    originalPrice: 60,
    category: "ציפוי זהב 18K",
    categorySlug: "gold",
    material: "ציפוי זהב 18K עבה בטכנולוגיה עמידה (Water-Resistant)",
    dimensions: 'רוחב תליון: כ-5.2 ס"מ | אורך שרשרת: 45 ס"מ + 5 ס"מ הארכה',
    description: 'פנורמה מוזהבת ועוצרת נשימה של חומות ירושלים, מגדלי העיר ושער בית המקדש, שבמרכזו מעוצב לב פנימי עדין ומלא משמעות. שרשרת שקוצרת אינסוף מחמאות ומפיצה אור.',
    badge: "הנמכר ביותר 🔥",
    inStock: true,
    rating: 4.9,
    reviewsCount: 32,
    images: [
      "/images/products/gold_gates_arch.jpg",
      "/images/products/gold_gates_flatlay.jpg",
      "/images/products/gold_gates_macro.jpg",
      "/images/products/gold_gates_linen.jpg"
    ]
  },
  {
    id: "pendant-gold-heart-jerusalem",
    name: 'תליון לב זהב "אם אשכחך ירושלים"',
    subtitle: 'פסוק הזיכרון השלם בחצי לב וחזית המקדש בחצי לב',
    price: 50,
    originalPrice: 70,
    category: "תליוני לב וקדושה",
    categorySlug: "heart",
    material: "ציפוי זהב 18K איכותי ועמיד לאורך זמן",
    dimensions: 'גובה תליון: 2.8 ס"מ | רוחב: 2.6 ס"מ | שרשרת עדינה 45 ס"מ + 5 ס"מ',
    description: 'תליון לב עמוק ומרגש: צדו האחד כולל חיתוך אותיות קליגרפי מופתי של הפסוק המלא "אם אשכחך ירושלים תשכח ימיני", וצדו השני מציג תבליט מדויק של שער בית המקדש. תכשיט מושלם למתנה לאדם קרוב או לעצמך.',
    badge: "מהדורה מיוחדת ✨",
    inStock: true,
    rating: 5.0,
    reviewsCount: 44,
    images: [
      "/images/products/gold_heart_stone.jpg",
      "/images/products/gold_heart_cushion.jpg",
      "/images/products/gold_heart_blossom.jpg",
      "/images/products/gold_heart_wide.jpg"
    ]
  },
  {
    id: "necklace-gold-temple-crown",
    name: 'שרשרת זהב "כתר המקדש"',
    subtitle: 'חזית המקדש ומגדלי החומה עם סלסול קשתות מלכותי',
    price: 25,
    originalPrice: 35,
    category: "ציפוי זהב 18K",
    categorySlug: "gold",
    material: "ציפוי זהב 18K מבריק עדין וקל משקל",
    dimensions: 'רוחב תליון: כ-3.8 ס"מ | אורך שרשרת: 42 ס"מ + 5 ס"מ הארכה',
    description: 'תכשיט יומיומי אלגנטי, עדין ונוח לענידה, המציג את חזית בית המקדש המפואר עם עיטורי כתר וסלסולים בסגנון צורפות וינטג\'. אידיאלי לענידה לבד או בשילוב שרשראות (Layering).',
    badge: "מחיר היכרות 🏷️",
    inStock: true,
    rating: 4.8,
    reviewsCount: 15,
    images: [
      "/images/products/gold_crown_wood.jpg",
      "/images/products/gold_crown_linen.jpg",
      "/images/products/gold_crown_sunlight.jpg",
      "/images/products/gold_crown_wide.jpg"
    ]
  },
  {
    id: "gold-jerusalem-ring",
    name: 'טבעת זהב "חומות המקדש"',
    subtitle: 'טבעת ציפוי זהב 18K בעיצוב חומות ירושלים ושער המקדש',
    price: 40,
    originalPrice: null,
    category: "טבעות",
    categorySlug: "rings",
    material: "ציפוי זהב 18K עמיד בגימור מוקפד",
    dimensions: "מידה מתכווננת להתאמה נוחה",
    description: 'טבעת מוזהבת מרשימה המקיפה את האצבע בחומות ירושלים ובחזית בית המקדש. עיצוב ייחודי המתאים לענידה יומיומית או לשבת ומועד.',
    badge: "חדש בקולקציה ✨",
    inStock: true,
    rating: 5.0,
    reviewsCount: 0,
    images: [
      "/images/products/gold_ring_wood.jpg",
      "/images/products/gold_ring_wheat.jpg",
      "/images/products/gold_ring_stone.jpg",
      "/images/products/gold_ring_wide.jpg",
      "/images/products/gold_ring_olive_wide.jpg",
      "/images/products/rings_pair_wide.jpg"
    ]
  },
  {
    id: "silver-jerusalem-ring",
    name: 'טבעת כסף "חומות המקדש"',
    subtitle: 'טבעת כסף בעיצוב חומות ירושלים ושער המקדש',
    price: 25,
    originalPrice: null,
    category: "טבעות",
    categorySlug: "rings",
    material: "כסף סטרלינג 925 בגימור מבריק",
    dimensions: "מידה מתכווננת להתאמה נוחה",
    description: 'טבעת כסף אצילית בעיצוב תבליט של חומות ירושלים ושער המקדש. שילוב עדין של קדושה, מסורת ונוכחות.',
    badge: "חדש בקולקציה ✨",
    inStock: true,
    rating: 5.0,
    reviewsCount: 0,
    images: [
      "/images/products/silver_ring_pomegranate.jpg",
      "/images/products/silver_ring_slate.jpg",
      "/images/products/silver_ring_stone.jpg",
      "/images/products/silver_ring_wide.jpg",
      "/images/products/rings_pair_wide.jpg"
    ]
  },
  {
    id: "gold-temple-pin",
    name: 'סיכת דש זהב "שער המקדש"',
    subtitle: 'סיכת חליפה ובגד בציפוי זהב עם תבליט בית המקדש',
    price: 10,
    originalPrice: null,
    category: "סיכות דש",
    categorySlug: "pins",
    material: "ציפוי זהב 18K עם סוגר איכותי לבגד",
    dimensions: 'גובה כ-2.2 ס"מ | רוחב כ-2.2 ס"מ',
    description: 'סיכת דש מהודרת וממלכתית בצורת חזית בית המקדש וחומותיו. מתאימה לענידה על דש חליפה, ז׳קט, מעיל או תיק.',
    badge: "נבחרת הציבור ✨",
    inStock: true,
    rating: 5.0,
    reviewsCount: 0,
    images: [
      "/images/products/gold_pin_stone.jpg",
      "/images/products/gold_pin_blossom.jpg",
      "/images/products/gold_pin_cushion.jpg",
      "/images/products/gold_pin_wide.jpg",
      "/images/products/pins_pair_wide.jpg"
    ]
  },
  {
    id: "silver-temple-pin",
    name: 'סיכת דש כסף "שער המקדש"',
    subtitle: 'סיכת חליפה ובגד בגימור כסף עם תבליט בית המקדש',
    price: 10,
    originalPrice: null,
    category: "סיכות דש",
    categorySlug: "pins",
    material: "כסף סטרלינג 925 / ציפוי כסף איכותי עם סוגר מאובטח",
    dimensions: 'גובה כ-2.2 ס"מ | רוחב כ-2.2 ס"מ',
    description: 'סיכת דש כסופה בעלת גימור נקי ומכובד של חזית בית המקדש. מתאימה למתנה משמעותית ולענידה באירועים רשמיים וביום-יום.',
    badge: "חדש בקולקציה ✨",
    inStock: true,
    rating: 5.0,
    reviewsCount: 0,
    images: [
      "/images/products/silver_pin_wood.jpg",
      "/images/products/silver_pin_velvet.jpg",
      "/images/products/silver_pin_stone.jpg",
      "/images/products/silver_pin_wide.jpg",
      "/images/products/pins_pair_wide.jpg"
    ]
  }
];

export const CATEGORIES = [
  { id: "all", name: "כל התכשיטים" },
  { id: "gold", name: "ציפוי זהב 18K" },
  { id: "silver", name: "כסף סטרלינג 925" },
  { id: "heart", name: "תליוני לב וקדושה" },
  { id: "rings", name: "טבעות" },
  { id: "pins", name: "סיכות דש" }
];
