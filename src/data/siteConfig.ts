// =============================================================================
// GO.Land — Owner-Editable Site Configuration & Bilingual Copy
// =============================================================================
// Edit prices, hours, opening banner, menu items, contacts, or Hebrew/English
// text here without touching any UI component.
//
// BRAND RULE: Always write "GO.Land" in Latin letters, even inside Hebrew text.
// VR RULE: Focus on shared virtual gameplay, missions & game modes only — do not
// describe physical same-room setup or claim exclusivity in the Golan/Upper Galilee.
//
// Hebrew strings are marked REVIEW_HE where the client may supply final phrasing.
// =============================================================================

export type Lang = 'en' | 'he'

export interface BilingualText {
  en: string
  he: string
}

export interface PriceRow {
  id: string
  activity: BilingualText
  detail: BilingualText
  price: BilingualText
}

export interface MenuItem {
  id: string
  name: BilingualText
  price: string
}

export interface HoursRow {
  id: string
  day: BilingualText
  hours: BilingualText
}

export type ActivityKey = 'bowling' | 'vr' | 'laser-tag' | 'parties' | 'food-bar'

export interface MediaAsset {
  src: string
  alt: BilingualText
  caption: BilingualText
  source: 'venue' | 'generated'
}

export const MEDIA = {
  golanHills: {
    src: './images/generated/golan-golden-hour.jpg',
    alt: {
      en: 'Golan Heights rolling hills, basalt boulders, oak trees and the Sea of Galilee at golden hour',
      he: 'גבעות רמת הגולן, סלעי בזלת, עצי אלון והכנרת בשעת הזהב',
    },
    caption: {
      en: 'The Golan at golden hour',
      he: 'הגולן בשעת הזהב',
    },
    source: 'generated',
  },
  bowlingLanes: {
    src: './images/venue/bowling-lanes-lodge.jpg',
    alt: {
      en: 'GO.Land bowling lanes with reclaimed timber columns, stone bar, and Golan hills through the window',
      he: 'מסלולי הבאולינג ב-GO.Land עם עמודי עץ ממוחזר, בר אבן ונוף גולן מהחלון',
    },
    caption: {
      en: 'Ten lanes under warm timber beams',
      he: 'עשרה מסלולים מתחת לקורות עץ חמימות',
    },
    source: 'venue',
  },
  bowlingPins: {
    src: './images/generated/bowling-pins-amber.jpg',
    alt: {
      en: 'Wooden bowling pins with pine-green and amber stripes beside a walnut bowling ball in warm lodge light',
      he: 'פיני באולינג מעץ עם פסי ירוק-אורן וענבר לצד כדור בגוון אגוז באור חם',
    },
    caption: {
      en: 'Shoes included on every game',
      he: 'השכרת נעליים כלולה בכל משחק',
    },
    source: 'generated',
  },
  vrArena: {
    src: './images/venue/vr-arena-lodge.jpg',
    alt: {
      en: 'GO.Land VR Arena framed inside the warm wood and stone lodge beside bowling lanes and dining tables',
      he: 'זירת ה-GO.Land VR בתוך הבקתה החמה מעץ ואבן לצד מסלולי הבאולינג',
    },
    caption: {
      en: '6-player shared virtual adventures',
      he: 'הרפתקאות וירטואליות משותפות ל-6 שחקנים',
    },
    source: 'venue',
  },
  laserTagWestern: {
    src: './images/venue/laser-tag-western.jpg',
    alt: {
      en: 'Two-level western-themed laser tag arena with wooden saloon, bank, sheriff office and real cover',
      he: 'זירת לייזר טאג דו-מפלסית מעוצבת עם מחסות אמיתיים ותאורה חמה',
    },
    caption: {
      en: 'Main street, two levels, real cover',
      he: 'שני מפלסים ומחסות אמיתיים',
    },
    source: 'venue',
  },
  laserTagEntrance: {
    src: './images/venue/laser-tag-entrance.jpg',
    alt: {
      en: 'Rustic timber and stone entrance to the two-level GO.Land Laser Tag arena',
      he: 'כניסת עץ ואבן כפרית אל זירת הלייזר טאג הדו-מפלסית ב-GO.Land',
    },
    caption: {
      en: 'Step straight into the arena',
      he: 'נכנסים ישר אל תוך הזירה',
    },
    source: 'venue',
  },
  laserTagMezzanine: {
    src: './images/venue/laser-tag-mezzanine.jpg',
    alt: {
      en: 'View from the wooden mezzanine overlooking the two-level GO.Land Laser Tag arena',
      he: 'מבט מהגלריה העליונה מעל זירת הלייזר טאג הדו-מפלסית של GO.Land',
    },
    caption: {
      en: 'Upper mezzanine vantage point',
      he: 'תצפית מהקומה העליונה',
    },
    source: 'venue',
  },
  partyLoft: {
    src: './images/venue/party-loft-mezzanine.jpg',
    alt: {
      en: 'Private upstairs mezzanine birthday party loft overlooking the bowling lanes and stone bar',
      he: 'חדר יום ההולדת הפרטי בגלריה העליונה המשקיף על הבאולינג והבר',
    },
    caption: {
      en: 'Your own reserved party area',
      he: 'אזור חגיגה פרטי שמור רק לכם',
    },
    source: 'venue',
  },
  kosherPlatter: {
    src: './images/generated/kosher-burger-platter.jpg',
    alt: {
      en: 'Glatt kosher 200g beef hamburger (dairy-free), hot dog, crispy fries and onion rings on a wooden lodge tray',
      he: 'המבורגר בקר 200 גרם כשר גלאט, נקניקייה, צ׳יפס וטבעות בצל על מגש עץ',
    },
    caption: {
      en: 'Glatt kosher meat kitchen · zero dairy',
      he: 'מטבח בשרי כשר גלאט',
    },
    source: 'generated',
  },
  oliveSprig: {
    src: './images/generated/olive-sprig-emblem.jpg',
    alt: {
      en: 'Hand-painted Mediterranean olive branch ornament',
      he: 'איור עדין של ענף זית גולני',
    },
    caption: {
      en: 'Golan olive sprig ornament',
      he: 'ענף זית מהגולן',
    },
    source: 'generated',
  },
} as const satisfies Record<string, MediaAsset>

export const SITE_CONFIG = {
  brandName: 'GO.Land',
  openingBanner: {
    enabled: true,
    badge: { en: 'Opening Summer, 2028', he: 'נפתחים בקיץ 2028' }, // REVIEW_HE
    message: {
      en: 'Opening Summer, 2028. Join our list for opening news and offers.',
      he: 'נפתחים בקיץ 2028. הצטרפו לרשימה לעדכוני פתיחה והטבות.', // REVIEW_HE
    },
    cta: { en: 'Join the List', he: 'להצטרפות' }, // REVIEW_HE
  },
  contact: {
    phoneDisplay: '+972-58-497-6543',
    phoneHref: 'tel:+972584976543',
    whatsappHref: 'https://wa.me/972584976543',
    email: 'alan@go-land.co.il',
    address: {
      en: 'GO.Land, Delek Mall, Katzrin',
      he: 'GO.Land, קניון דלק, קצרין', // REVIEW_HE
    },
    wazeHref: 'https://waze.com/ul?q=Delek+Mall+Katzrin+Israel&navigate=yes',
    googleMapsHref:
      'https://www.google.com/maps/search/?api=1&query=Delek+Mall+Katzrin+Golan+Heights',
    mapEmbedSrc:
      'https://maps.google.com/maps?q=Katzrin%20Golan%20Heights&t=&z=14&ie=UTF8&iwloc=&output=embed',
    socials: [
      { platform: 'Facebook', handle: 'GO.Land', href: 'https://www.facebook.com/' },
      { platform: 'Instagram', handle: 'GO.Land', href: 'https://www.instagram.com/' },
      { platform: 'TikTok', handle: 'GO.Land', href: 'https://www.tiktok.com/' },
    ],
  },
  accessibilityPlaceholder: '[ACCESSIBILITY COORDINATOR CONTACT]',

  // Quick Home summary table ("No surprises at the door")
  homeQuickPrices: [
    {
      id: 'home-bowling',
      activity: { en: 'Bowling, per game per person', he: 'באולינג, משחק לאדם' }, // REVIEW_HE
      detail: { en: 'Shoes included', he: 'כולל השכרת נעליים' }, // REVIEW_HE
      price: { en: '₪40 peak / ₪35 off-peak', he: '₪40 שיא / ₪35 שפל' }, // REVIEW_HE
    },
    {
      id: 'home-vr',
      activity: { en: 'VR Arena, one 15-minute game', he: 'זירת VR, משחק אחד (15 דקות)' }, // REVIEW_HE
      detail: { en: 'Up to 6 players', he: 'עד 6 שחקנים' }, // REVIEW_HE
      price: { en: '₪45 per person', he: '₪45 לאדם' }, // REVIEW_HE
    },
    {
      id: 'home-laser-1',
      activity: { en: 'Laser Tag, one 30-minute game', he: 'לייזר טאג, משחק אחד (30 דקות)' }, // REVIEW_HE
      detail: { en: 'Up to 24 players', he: 'עד 24 שחקנים' }, // REVIEW_HE
      price: { en: '₪45 per person', he: '₪45 לאדם' }, // REVIEW_HE
    },
    {
      id: 'home-laser-3',
      activity: { en: 'Laser Tag, 3 games', he: 'לייזר טאג, 3 משחקים' }, // REVIEW_HE
      detail: { en: 'Value bundle', he: 'חבילת 3 משחקים' }, // REVIEW_HE
      price: { en: '₪110 per person', he: '₪110 לאדם' }, // REVIEW_HE
    },
  ] as PriceRow[],

  // Full Prices & Hours table
  fullPrices: [
    {
      id: 'full-bowling',
      activity: {
        en: 'Bowling, per game per person (shoes included)',
        he: 'באולינג, משחק לאדם (כולל נעליים)', // REVIEW_HE
      },
      detail: { en: '10 modern lanes · electronic scoring', he: '10 מסלולים · ניקוד אלקטרוני' }, // REVIEW_HE
      price: { en: '₪40 peak / ₪35 off-peak', he: '₪40 שיא / ₪35 שפל' },
    },
    {
      id: 'full-powerplay',
      activity: {
        en: '3-Hour Power Play! (Sun–Thu 1:00–4:00 PM)',
        he: 'פאוור פליי 3 שעות! (א׳–ה׳ 13:00–16:00)', // REVIEW_HE
      },
      detail: {
        en: 'Unlimited bowling · not summer/school holidays',
        he: 'באולינג חופשי · לא בחופשות קיץ או חגים', // REVIEW_HE
      },
      price: { en: '₪80 per person', he: '₪80 לאדם' },
    },
    {
      id: 'full-vr-1',
      activity: {
        en: 'VR Arena, one 15-minute game',
        he: 'זירת VR, משחק אחד (15 דקות)', // REVIEW_HE
      },
      detail: { en: 'Up to 6 players · ages 8–99', he: 'עד 6 שחקנים · גילאי 8–99' }, // REVIEW_HE
      price: { en: '₪45 per person', he: '₪45 לאדם' },
    },
    {
      id: 'full-vr-3',
      activity: { en: 'VR Arena, 3 games', he: 'זירת VR, 3 משחקים' }, // REVIEW_HE
      detail: { en: 'Shared virtual missions & battles', he: 'משימות וקרבות וירטואליים משותפים' }, // REVIEW_HE
      price: { en: '₪110 per person', he: '₪110 לאדם' },
    },
    {
      id: 'full-laser-1',
      activity: {
        en: 'Laser Tag, one 30-minute game',
        he: 'לייזר טאג, משחק אחד (30 דקות)', // REVIEW_HE
      },
      detail: { en: 'Up to 24 players · min height 120 cm', he: 'עד 24 שחקנים · גובה מינ׳ 120 ס״מ' }, // REVIEW_HE
      price: { en: '₪45 per person', he: '₪45 לאדם' },
    },
    {
      id: 'full-laser-3',
      activity: { en: 'Laser Tag, 3 games', he: 'לייזר טאג, 3 משחקים' }, // REVIEW_HE
      detail: { en: 'Two levels · over 17 game modes', he: 'שני מפלסים · מעל 17 מצבי משחק' }, // REVIEW_HE
      price: { en: '₪110 per person', he: '₪110 לאדם' },
    },
  ] as PriceRow[],

  openingHours: [
    {
      id: 'sun-wed',
      day: { en: 'Sunday to Wednesday', he: 'ראשון עד רביעי' },
      hours: { en: '1:00 PM to 11:00 PM', he: '13:00 עד 23:00' },
    },
    {
      id: 'thu',
      day: { en: 'Thursday', he: 'חמישי' },
      hours: { en: '1:00 PM to 1:00 AM', he: '13:00 עד 01:00' },
    },
    {
      id: 'fri',
      day: { en: 'Friday', he: 'שישי' },
      hours: {
        en: 'Summer: 10:00 AM to 2:00 PM | Winter: closed',
        he: 'קיץ: 10:00 עד 14:00 | חורף: סגור',
      },
    },
    {
      id: 'sat',
      day: { en: 'Saturday', he: 'מוצ״ש' },
      hours: {
        en: 'Summer: closed | Winter: from 2 hours after sunset to 1:00 AM',
        he: 'קיץ: סגור | חורף: משעתיים אחרי צאת השבת עד 01:00',
      },
    },
  ] as HoursRow[],

  peakHoursNote: {
    en: 'Peak hours: Sunday to Thursday from 4:00 PM to close, summer Friday mornings, and winter Saturday nights. Off-peak: Sunday to Thursday, 1:00 to 4:00 PM.',
    he: 'שעות שיא: ראשון עד חמישי מ-16:00 ועד הסגירה, ימי שישי בבוקר בקיץ ומוצ״ש בחורף. שעות שפל: ראשון עד חמישי, 13:00 עד 16:00.', // REVIEW_HE
  },
  shabbatNote: {
    en: 'We are closed on Shabbat and the chagim.',
    he: 'אנחנו סגורים בשבתות ובחגים.',
  },

  menuMains: [
    {
      id: 'hot-dog',
      name: { en: 'Hot dog with fries or onion rings', he: 'נקניקייה עם צ׳יפס או טבעות בצל' },
      price: '₪35',
    },
    {
      id: 'burger-only',
      name: { en: 'Hamburger, 200g', he: 'המבורגר 200 גרם' },
      price: '₪55',
    },
    {
      id: 'burger-combo',
      name: {
        en: 'Hamburger with fries or onion rings',
        he: 'המבורגר עם צ׳יפס או טבעות בצל',
      },
      price: '₪60',
    },
    {
      id: 'shnitzelonim',
      name: {
        en: 'Shnitzelonim with fries or onion rings',
        he: 'שניצלונים עם צ׳יפס או טבעות בצל',
      },
      price: '₪45',
    },
  ] as MenuItem[],

  menuSides: [
    {
      id: 'fries',
      name: { en: 'French fries or onion rings', he: 'צ׳יפס או טבעות בצל' },
      price: '₪15',
    },
    {
      id: 'popcorn',
      name: { en: 'Popcorn', he: 'פופקורן' },
      price: '₪10',
    },
    {
      id: 'smoothies',
      name: { en: 'Smoothies', he: 'שייקים' },
      price: '₪30',
    },
    {
      id: 'icees',
      name: { en: 'Icees', he: 'ברד' },
      price: '₪10',
    },
    {
      id: 'soft-drinks',
      name: { en: 'Soft drinks', he: 'שתייה קלה' },
      price: '₪7–15',
    },
    {
      id: 'beer-wine',
      name: { en: 'Beer and wine', he: 'בירה ויין' },
      price: '₪28–33',
    },
  ] as MenuItem[],

  packages: [
    {
      id: 'birthday' as const,
      title: { en: 'Birthday Party', he: 'יום הולדת' },
      duration: { en: '2 hours', he: 'שעתיים' },
      capacity: { en: 'up to 20 children', he: 'עד 20 ילדים' },
      basePrice: 2000,
      addonLabel: {
        en: 'Add a laser tag game for the group',
        he: 'הוסיפו משחק לייזר טאג לקבוצה',
      },
      addonPrice: 700,
      includes: {
        en: '1 hour of bowling, one VR game per child, a hot dog and fries for each child, drinks and decorations.',
        he: 'שעת באולינג, משחק VR לכל ילד, נקניקייה וצ׳יפס לכל ילד, שתייה וקישוטים.',
      },
    },
    {
      id: 'barmitzvah' as const,
      title: { en: 'Bar Mitzvah Party', he: 'בר / בת מצווה' },
      duration: { en: '5 hours', he: '5 שעות' },
      capacity: { en: 'up to 50 children', he: 'עד 50 ילדים' },
      basePrice: 6000,
      addonLabel: {
        en: 'Add a laser tag game for the group',
        he: 'הוסיפו משחק לייזר טאג לקבוצה',
      },
      addonPrice: 1750,
      includes: {
        en: '2 hours of bowling, one VR game per child, a hamburger and fries for each child, drinks and decorations.',
        he: 'שעתיים באולינג, משחק VR לכל ילד, המבורגר וצ׳יפס לכל ילד, שתייה וקישוטים.',
      },
    },
    {
      id: 'corporate' as const,
      title: { en: 'Corporate Event', he: 'אירוע חברה' },
      duration: { en: '2 hours', he: 'שעתיים' },
      capacity: { en: 'up to 10 adults', he: 'עד 10 מבוגרים' },
      basePrice: 1300,
      addonLabel: {
        en: 'Add a VR game for the group',
        he: 'הוסיפו משחק VR לקבוצה',
      },
      addonPrice: 375,
      includes: {
        en: '1 hour of bowling, a laser tag game per person, a hamburger and two large sodas each.',
        he: 'שעת באולינג, משחק לייזר טאג לאדם, המבורגר ושתי כוסות שתייה גדולות לכל משתתף.',
      },
    },
  ],

  customOptionsNote: [
    { id: 'extra-children', label: { en: 'Extra children / guests', he: 'ילדים / משתתפים נוספים' } },
    { id: 'more-food', label: { en: 'More food', he: 'תוספת אוכל' } },
    { id: 'extra-time', label: { en: 'Extra time', he: 'זמן נוסף' } },
    { id: 'more-vr-laser', label: { en: 'More VR or laser tag', he: 'משחקי VR או לייזר טאג נוספים' } },
  ],
}

export const COPY = {
  tagline: { en: 'Where Golanis Get Together', he: 'איפה הגולנים נפגשים' },
  nav: [
    { id: 'home', label: { en: 'Home', he: 'בית' } },
    { id: 'activities', label: { en: 'Activities', he: 'פעילויות' } },
    { id: 'parties', label: { en: 'Parties', he: 'מסיבות' } },
    { id: 'groups', label: { en: 'Groups & Events', he: 'קבוצות ואירועים' } },
    { id: 'food-bar', label: { en: 'Food & Bar', he: 'אוכל ובר' } },
    { id: 'prices-hours', label: { en: 'Prices & Hours', he: 'מחירים ושעות' } },
    { id: 'contact', label: { en: 'Contact', he: 'צור קשר' } },
  ],
  secondaryNav: [
    { id: 'about', label: { en: 'About Us', he: 'עלינו' } },
    { id: 'idf', label: { en: 'Soldiers & IDF', he: 'חיילים וצה״ל' } },
    { id: 'camps', label: { en: 'Camps', he: 'קייטנות' } },
    { id: 'accessibility', label: { en: 'Accessibility', he: 'נגישות' } },
  ],
  hero: {
    lead1: {
      en: 'The Golan finally has a place to gather. Ten bowling lanes, a multiplayer VR arena, a laser tag arena and a Glatt kosher meat kitchen and bar, all under one roof in Katzrin.',
      he: 'לגולן יש סוף סוף בית להיפגש בו. עשרה מסלולי באולינג, זירת VR מרובת משתתפים, זירת לייזר טאג ומטבח בשרי כשר גלאט ובר — הכול תחת קורת גג אחת בקצרין.', // REVIEW_HE
    },
    lead2: {
      en: "Bring the kids on a weekday afternoon. Meet your friends on a Saturday night. Celebrate a birthday or a bar mitzvah without driving to Tiberias. Bring your team, your class or your unit. Whoever you're with, there's something here for every one of them.",
      he: 'בואו עם הילדים אחר הצהריים, תיפגשו עם חברים במוצ״ש, חגגו יום הולדת או בר מצווה בלי לנסוע לטבריה. הביאו את הצוות, הכיתה או היחידה. לא משנה עם מי אתם מגיעים — יש כאן משהו לכולם.', // REVIEW_HE
    },
    ctaParty: { en: 'Book a Party', he: 'הזמנת מסיבה' },
    ctaEvent: { en: 'Plan an Event', he: 'תכנון אירוע' },
    ctaPrices: { en: 'See Prices & Hours', he: 'מחירים ושעות' },
  },
  activities: {
    heading: { en: 'Pick a lane.', he: 'בחרו מסלול.' }, // REVIEW_HE
    intro: {
      en: 'All of them are inside the same warm building, with the same great food.',
      he: 'כולם נמצאים בתוך אותו בניין חם, עם אותו אוכל מעולה.', // REVIEW_HE
    },
    tabs: [
      { id: 'bowling' as ActivityKey, label: { en: 'Bowling', he: 'באולינג' } },
      { id: 'vr' as ActivityKey, label: { en: 'VR Arena', he: 'זירת VR' } },
      { id: 'laser-tag' as ActivityKey, label: { en: 'Laser Tag', he: 'לייזר טאג' } },
      { id: 'parties' as ActivityKey, label: { en: 'Parties', he: 'מסיבות' } },
      { id: 'food-bar' as ActivityKey, label: { en: 'Food & Bar', he: 'אוכל ובר' } },
    ],
    bowling: {
      sub: { en: 'Ten lanes. Every age. Shoes included.', he: 'עשרה מסלולים. לכל גיל. כולל נעליים.' },
      body: {
        en: 'Our ten modern lanes have electronic scoring, comfortable lane seating and balls for every age and skill level, from first-timers to league regulars. Shoe rental is included in every price, and food and drinks come straight to your lane.',
        he: 'בעשרת המסלולים החדשים שלנו יש ניקוד אלקטרוני, מקומות ישיבה נוחים וכדורים לכל גיל ורמה, ממתחילים ועד שחקני ליגה. השכרת נעליים כלולה בכל מחיר, והאוכל והשתייה מגיעים ישר למסלול.', // REVIEW_HE
      },
      specials: [
        {
          id: 'power-play',
          title: { en: '3-Hour Power Play!', he: 'פאוור פליי — 3 שעות!' },
          price: '₪80',
          desc: {
            en: 'Unlimited bowling Sunday to Thursday, 1:00 to 4:00 PM, for ₪80 per person. Perfect for retirees, parents with little ones, students and anyone who works from home. (Not available during summer or school holidays.)',
            he: 'באולינג ללא הגבלה ימים א׳–ה׳ בין 13:00 ל-16:00 ב-₪80 לאדם. מושלם לגמלאים, הורים לקטנטנים, סטודנטים ועובדים מהבית. (לא זמין בקיץ או בחופשות בתי ספר.)', // REVIEW_HE
          },
        },
        {
          id: 'league',
          title: { en: 'Bowling League', he: 'ליגת באולינג' },
          price: '₪500 / mo',
          desc: {
            en: 'Mondays and Wednesdays, 7:00 to 10:00 PM. Unlimited league bowling for ₪500 a month.',
            he: 'ימי שני ורביעי, 19:00 עד 22:00. באולינג ליגה ללא הגבלה ב-₪500 לחודש.', // REVIEW_HE
          },
        },
        {
          id: 'erev-shabbat',
          title: { en: 'Erev Shabbat Bowling!', he: 'באולינג ערב שבת!' },
          price: '₪250',
          desc: {
            en: 'Summer Fridays: a family of four gets one game of bowling, two hamburgers and two hot dogs for ₪250.',
            he: 'ימי שישי בקיץ: משפחה בת ארבע נפשות מקבלת משחק באולינג אחד, שני המבורגרים ושתי נקניקיות ב-₪250.', // REVIEW_HE
          },
        },
        {
          id: 'punch-card',
          title: { en: 'Punch card', he: 'כרטיסייה' },
          price: '10 + 1',
          desc: {
            en: 'Bowl 10 games, the 11th is free.',
            he: 'משחקים 10 משחקים, ה-11 עלינו.', // REVIEW_HE
          },
        },
      ],
    },
    vr: {
      sub: { en: 'Step inside the game, together.', he: 'נכנסים למשחק, ביחד.' }, // REVIEW_HE
      pillarCopy: {
        en: 'A shared virtual-reality game you play with your friends.',
        he: 'משחק מציאות מדומה משותף שאתם משחקים עם החברים.', // REVIEW_HE
      },
      body: {
        en: "Our 6-player VR arena brings you and your friends into immersive virtual worlds for cooperative missions, head-to-head battles and team adventures. It's as social as bowling and as cinematic as a blockbuster.",
        he: 'זירת ה-VR שלנו ל-6 שחקנים לוקחת אתכם ואת החברים לעולמות וירטואליים סוחפים למשימות משותפות, קרבות ראש בראש והרפתקאות צוות. חברתי כמו באולינג וקולנועי כמו שובר קופות.', // REVIEW_HE
      },
      specs: [
        { label: { en: 'Game length', he: 'משך משחק' }, value: { en: '15 minutes', he: '15 דקות' } },
        { label: { en: 'Players', he: 'שחקנים' }, value: { en: 'Up to 6 at a time', he: 'עד 6 במקביל' } },
        { label: { en: 'Age range', he: 'גילאים' }, value: { en: '8 to 99', he: '8 עד 99' } },
      ],
      ctaPrimary: { en: 'Book a session', he: 'הזמנת סשן' },
      ctaSecondary: { en: 'Add VR to a party', he: 'הוסיפו VR למסיבה' },
    },
    laserTag: {
      sub: { en: 'Suit up. Team up. Light it up.', he: 'מתלבשים. מתחברים. מתחילים.' }, // REVIEW_HE
      body: {
        en: "Our themed laser tag arena has professional vests, phasers and electronic scoring. It's the best birthday activity there is for ages 8 to 14, a favorite with teens and young adults, and a team-builder for offices and IDF units. No more driving an hour to play.",
        he: 'זירת הלייזר טאג המעוצבת שלנו כוללת אפודים מקצועיים, פייזרים וניקוד אלקטרוני. הפעילות הטובה ביותר לימי הולדת לגילאי 8–14, אהובה על בני נוער וצעירים, ופעילות גיבוש למשרדים וליחידות צה״ל. בלי לנסוע שעה כדי לשחק.', // REVIEW_HE
      },
      highlight: {
        en: 'Two levels, real cover, many ways to play.',
        he: 'שני מפלסים, מחסות אמיתיים והמון דרכים לשחק.', // REVIEW_HE
      },
      modes: {
        en: 'Over 17 game modes including solo elimination, teams, capture the flag, zombies, vampires, commanders, and many more!',
        he: 'מעל 17 מצבי משחק כולל חיסול אישי, קבוצות, תפוס את הדגל, זומבים, ערפדים, מפקדים ועוד!', // REVIEW_HE
      },
      specs: [
        { label: { en: 'Game length', he: 'משך משחק' }, value: { en: '30 minutes', he: '30 דקות' } },
        { label: { en: 'Players', he: 'שחקנים' }, value: { en: 'Up to 24 players', he: 'עד 24 שחקנים' } },
        { label: { en: 'Age & height', he: 'גיל וגובה' }, value: { en: 'Ages 6–99 · min 120 cm', he: 'גילאי 6–99 · מינ׳ 120 ס״מ' } },
      ],
      ctaBook: { en: 'Book a game', he: 'הזמנת משחק' },
      ctaParty: { en: 'Add laser tag to a party', he: 'הוסיפו לייזר טאג למסיבה' },
      ctaLeague: { en: 'Ask about tournaments and leagues', he: 'טורנירים וליגות' },
    },
    parties: {
      sub: {
        en: "The party they'll talk about all year.",
        he: 'המסיבה שידברו עליה כל השנה.', // REVIEW_HE
      },
      body: {
        en: 'We handle the bowling, the games, the food, the drinks and the decorations, in your own reserved party area. You bring the birthday cake, show up, and celebrate.',
        he: 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים — באזור מסיבות שמור משלכם. אתם מביאים את העוגה, מגיעים וחוגגים.', // REVIEW_HE
      },
      clubNote: {
        en: 'Extra children, more food, extra time and more VR or laser tag can all be added. Join the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.',
        he: 'ניתן להוסיף עוד ילדים, עוד אוכל, זמן נוסף ועוד משחקי VR או לייזר טאג. הצטרפו למועדון ימי ההולדת לברכה בחודש יום ההולדת, הטבה וגישה מוקדמת לתאריכים המבוקשים.', // REVIEW_HE
      },
    },
    foodBar: {
      sub: { en: 'Kosher food made for sharing.', he: 'אוכל כשר שכיף לחלוק.' }, // REVIEW_HE
      body: {
        en: 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.',
        he: 'המטבח הבשרי הכשר גלאט שלנו (בהשגחת מועצה דתית גולן) מגיש את האוכל שבאמת רוצים בערב בחוץ — בפינת הישיבה או ישירות למסלול. מבוגרים יכולים ליהנות מבירה ויין בבר.', // REVIEW_HE
      },
      glattLine: {
        en: 'The kitchen is Glatt kosher.',
        he: 'המטבח כשר גלאט.',
      },
    },
  },
  homePrices: {
    heading: { en: 'No surprises at the door', he: 'בלי הפתעות בכניסה' }, // REVIEW_HE
    sub: {
      en: 'Everything you can book on the day, with shoes, scoring and service included.',
      he: 'כל מה שאפשר להזמין ביום ההגעה — כולל נעליים, ניקוד ושירות.', // REVIEW_HE
    },
  },
  groups: {
    heading: { en: 'Get your people talking.', he: 'שיגרמו לאנשים שלכם לדבר.' }, // REVIEW_HE
    lead: {
      en: 'Bowling and laser tag are the easiest team-builders there are: everyone can play, and everyone ends up laughing.',
      he: 'באולינג ולייזר טאג הם הגיבוש הכי קל שיש: כולם יכולים לשחק וכולם יוצאים עם חיוך.', // REVIEW_HE
    },
    corpDetails: {
      en: 'Corporate Event (2 hours, up to 10 adults): 1 hour of bowling, a laser tag game per person, a hamburger and two large sodas each. ₪1,300 opening price. Add a VR game for the group: +₪375. Larger groups can combine packages, book a custom event, or book the whole venue.',
      he: 'אירוע חברה (שעתיים, עד 10 מבוגרים): שעת באולינג, משחק לייזר טאג לאדם, המבורגר ושתי כוסות שתייה גדולות לכל משתתף. מחיר פתיחה ₪1,300. תוספת משחק VR לקבוצה: +₪375. קבוצות גדולות יותר יכולות לשלב חבילות, לבנות אירוע מותאם או לסגור את כל המתחם.', // REVIEW_HE
    },
    schoolsNote: {
      en: "We also host schools, youth movements, end-of-year events and organizations of every kind. Tell us about your group and we'll build the afternoon around it.",
      he: 'אנחנו מארחים גם בתי ספר, תנועות נוער, מסיבות סוף שנה וארגונים מכל סוג. ספרו לנו על הקבוצה ונבנה סביבכם את האירוע.', // REVIEW_HE
    },
    sponsorNote: {
      en: 'For local businesses: sponsor a Wine & Bowl or Beer & Bowl night or a monthly tournament, or advertise on our scoring screens, menu boards and lobby signs. Contact us for options.',
      he: 'לעסקים מקומיים: חסות לערב יין ובאולינג או בירה ובאולינג, טורניר חודשי, או פרסום על מסכי הניקוד, התפריטים ושילוט הלובי. דברו איתנו על האפשרויות.', // REVIEW_HE
    },
    idf: {
      title: { en: 'Soldiers & IDF', he: 'חיילים וצה״ל' },
      sub: { en: 'Your evening off, sorted.', he: 'הערב החופשי שלכם מסודר.' }, // REVIEW_HE
      body: {
        en: 'Serving in the Golan? Come bowl, play laser tag or VR, and grab a burger with your friends. Soldiers get 30% off with valid IDF ID.',
        he: 'משרתים בגולן? בואו לשחק באולינג, לייזר טאג או VR ולאכול המבורגר עם החבר׳ה. חיילים מקבלים 30% הנחה בהצגת חוגר בתוקף.', // REVIEW_HE
      },
      units: {
        en: 'Unit outings and gibushim: bring 20 to 50 soldiers for laser tag, bowling, VR and food.',
        he: 'ערבי יחידה וגיבושים: הביאו 20 עד 50 חיילים ללייזר טאג, באולינג, VR ואוכל.', // REVIEW_HE
      },
    },
    camps: {
      title: { en: 'Camps', he: 'קייטנות' },
      sub: { en: 'Holiday mornings, handled.', he: 'הבקרים של החופש מסודרים.' }, // REVIEW_HE
      body: {
        en: 'Bowling and gaming camps, Sunday to Thursday, 9:00 AM to 12:00 PM, during summer vacation (7 weeks), Chanukah and the week before Pesach. Kids get bowling instruction, VR arena time and snacks, in groups by grade: 3–4, 5–6, 7–8 and 9–10 (minimum 5 children per group). ₪400 per child per week.',
        he: 'קייטנות באולינג ומשחקים, ימים א׳–ה׳ 09:00–12:00, בחופש הגדול (7 שבועות), חנוכה והשבוע שלפני פסח. הילדים מקבלים הדרכת באולינג, זמן בזירת ה-VR וכיבוד, בקבוצות לפי שכבה: ג׳–ד׳, ה׳–ו׳, ז׳–ח׳ וט׳–י׳ (מינימום 5 ילדים בקבוצה). ₪400 לילד לשבוע.', // REVIEW_HE
      },
    },
  },
  about: {
    heading: { en: 'Built by neighbors, for neighbors.', he: 'נבנה על ידי שכנים, בשביל שכנים.' }, // REVIEW_HE
    p1: {
      en: 'GO.Land was founded by Alan and Chana Frazin, longtime Golan residents who wanted somewhere close to home where their own family, and yours, could get together. Every choice we make starts with one question: would we bring our own kids here?',
      he: 'GO.Land הוקם על ידי אלן וחנה פרזין, תושבי הגולן ותיקים שרצו מקום קרוב לבית שבו המשפחה שלהם ושלכם יכולה להיפגש. כל החלטה שלנו מתחילה בשאלה אחת: האם היינו מביאים לכאן את הילדים שלנו?', // REVIEW_HE
    },
    p2: {
      en: 'We hire locally, buy locally, keep a Glatt kosher kitchen and Shabbat-observant hours, and give 10% of our positive cash flow to charity. We are building for the residents, not for transient tourism.',
      he: 'אנחנו מעסיקים מקומיים, קונים מקומי, שומרים על מטבח כשר גלאט ושעות שומרות שבת, ותורמים 10% מהתזרים החיובי לצדקה. אנחנו בונים בשביל התושבים, לא בשביל תיירות חולפת.', // REVIEW_HE
    },
  },
  accessibility: {
    title: { en: 'Accessibility Statement', he: 'הצהרת נגישות' },
    body: {
      en: 'GO.Land is committed to making our family entertainment center in Delek Mall, Katzrin, and this website welcoming and accessible for every guest in our community. If you encounter any accessibility barrier or need assistance planning your visit, please reach out to our accessibility coordinator:',
      he: 'GO.Land מחויב להפוך את מרכז הבילוי המשפחתי שלנו בקניון דלק, קצרין, ואת האתר הזה לנגישים ומזמינים עבור כל תושב ואורח. אם נתקלתם בקושי נגישות או זקוקים לסיוע בתכנון הביקור, פנו לרכז/ת הנגישות שלנו:', // REVIEW_HE
    },
  },
}
