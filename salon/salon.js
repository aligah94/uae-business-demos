/* ==========================================================================
   Styles Plant Gents Salon — "The Mirror at #226" (salon V5 runtime)
   Unofficial design demo · Verified facts strictly from SOURCES.md · Zero outreach
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const STORAGE_LANG = 'sp_v5_lang';

  /* ---------- 1. Bilingual Dictionary (EN / AR, 100% SOURCES.md parity) ---------- */
  const I18N = {
    en: {
      'doc.title': 'Styles Plant Gents Salon — Al Karama, Dubai · Unofficial demo concept',
      'skip': 'Skip to content',
      'pl.brand': 'Styles Plant · Al Karama',
      'brand.name': 'Styles Plant',
      'brand.sub': 'Gents Salon · Al Karama',
      'nav.label': 'Primary navigation',
      'nav.top': 'The mirror',
      'nav.acts': 'The chair',
      'nav.find': 'Find us',
      'nav.hours': 'Hours',
      'nav.reserve': 'Reserve (demo)',
      'nav.all': '← All demos',
      'lang.aria': 'Switch language to Arabic',
      'lang.label': 'العربية',
      'reserve.short': 'Reserve · demo',
      'menu.open': 'Menu',
      'menu.close': 'Close',
      'alt.hero0': "Illustrative stock photo: a barber holding a comb while trimming a client's hair (Pexels #7697383, not Styles Plant premises)",
      'alt.hero1': "Illustrative stock photo: a barber cutting a client's hair in front of a mirror (Pexels #9992818, not Styles Plant premises)",
      'alt.hero2': 'Illustrative stock photo: a barber focused on grooming a client in an evening-lit shop (Pexels #2881253, cropped, not Styles Plant premises)',
      'title.a': 'Styles',
      'title.b': 'Plant',
      'hero.kicker': 'Gents salon · Al Attar Shopping Mall · Al Karama, Dubai',
      'hero.scroll': 'Scroll',
      'hero.lead': 'Sit down. Look up. Meet your',
      'hero.n0': 'reflection.',
      'hero.n1': 'next look.',
      'hero.n2': 'Friday night.',
      'hero.s0': 'Every visit starts in the mirror at Flat #226.',
      'hero.s1': 'Inside Al Attar Shopping Mall, near Karama Center on Kuwait Street.',
      'hero.s2': 'Open until 11 PM six nights a week — and until midnight on Fridays.',
      'hero.tabs': 'Reflection states',
      'hero.t0': 'Reflection',
      'hero.t1': 'Next look',
      'hero.t2': 'Friday night',
      'hero.stock': "Illustrative stock photography (Pexels) — not Styles Plant's premises.",
      'acts.eyebrow': 'N° 02 — Four acts in the chair',
      'acts.title': 'One chair. One mirror. Four acts.',
      'acts.note': "An illustrative walk through a typical gents-salon visit. Styles Plant's service list and prices are not verified, so none are shown here.",
      'acts.aria': 'Four acts, scroll sideways',
      'act1.addr': 'Flat #226, Al Attar Shopping Mall — near Karama Center, Kuwait Street, Al Karama, Dubai.',
      'act1.t': 'Arrive',
      'act1.p': "Two landmarks bring you in: Karama Park (~350 m) and TAS'HEEL (~600 m).",
      'alt.act2': 'Illustrative stock photo: barber concentrating on a client (Pexels #2881253, cropped)',
      'alt.act3': "Illustrative stock photo: barber cutting a client's hair (Pexels #9992818)",
      'alt.act4': "Illustrative stock photo: barber styling a client's hair (Pexels #2040189)",
      'cap.illus': 'illustrative',
      'act2.t': 'Consult',
      'act2.p': 'Say what you want to the mirror before a single hair moves.',
      'act3.t': 'The cut',
      'act3.p': 'The part everyone watches in the mirror.',
      'act4.t': 'The finish',
      'act4.p': 'Stand up. Look again. Then go.',
      'find.eyebrow': 'N° 03 — Find the mirror',
      'find.title': 'Find the mirror.',
      'find.lead': 'Al Attar Shopping Mall, near Karama Center on Kuwait Street. Two landmarks get you there.',
      'route.desc': "Schematic: Karama Park about 350 metres and TAS'HEEL about 600 metres from Al Attar Shopping Mall, Flat 226. Not to scale.",
      'route.park': 'Karama Park',
      'route.tas': "TAS'HEEL",
      'route.mall': 'Al Attar Shopping Mall',
      'route.street': 'Kuwait Street',
      'route.cap': 'Schematic only — not to scale and not directional. Distances from the 2GIS listing (SOURCES.md).',
      'led.addr': 'Address',
      'led.addrV': 'Flat #226, Al Attar Shopping Mall, near Karama Center, Kuwait Street, Al Karama, Dubai',
      'led.land': 'Landmarks',
      'led.landV': "Karama Park (~350 m) · TAS'HEEL (~600 m)",
      'led.hours': 'Hours',
      'led.hoursV': 'Mon–Thu, Sat–Sun 10:00–23:00 · Fri 15:00–00:00',
      'led.phone': 'Phone',
      'led.phoneN': 'Verified in SOURCES.md. Intentionally not linked in this approval demo — no contact is made with the business.',
      'led.rate': 'Public rating',
      'led.rateV': '· 85 reviews',
      'led.rateN': 'Google place info / 2GIS as recorded in SOURCES.md, checked Dec 2026.',
      'find.maps': 'Open in Google Maps',
      'find.src': 'See all sources →',
      'hours.eyebrow': 'N° 04 — After dark',
      'hours.title': 'The mirror keeps late hours.',
      'hours.lead': 'Open every day. Until 11 PM most days; Fridays from 3 PM until midnight.',
      'hours.pick': 'Choose a day',
      'hours.src': 'Hours as recorded in SOURCES.md (Google place info / 2GIS, Dec 2026). Confirm with the salon before visiting.',
      'close.eyebrow': 'N° 05 — Your turn in the chair',
      'close.title': 'Take a seat.',
      'close.p': 'Compose a chair request to see how booking would work. This is a demo: nothing is sent.',
      'close.cta': 'Reserve a chair · demo',
      'foot.disc': "Unofficial demo concept for design approval — not the salon's website and not affiliated with Styles Plant Gents Salon.",
      'foot.facts': 'Facts: SOURCES.md (2GIS Dubai, Magicpin, Google place info — checked Dec 2026). No prices, services, reviews or staff are invented.',
      'foot.photos': 'Photos: Pexels #7697383, #9992818, #2040189, #2881253 — illustrative stock, not the premises.',
      'foot.nav': 'Footer navigation',
      'foot.sources': 'Verified sources & photo credits →',
      'foot.top': 'Back to top ↑',
      'bk.title': 'Request a chair',
      'bk.badge': 'Demo · not sent',
      'bk.close': 'Close booking demo',
      'bk.q1': 'What would you ask for?',
      'bk.svc.cut': 'Haircut',
      'bk.svc.beard': 'Beard',
      'bk.svc.both': 'Both',
      'bk.svc.unsure': 'Not sure yet',
      'bk.h1': "Example request types only — Styles Plant's service menu is not verified.",
      'bk.q2': 'Which day?',
      'bk.q3': 'What time?',
      'bk.h3': 'Times follow the listed opening hours.',
      'bk.q4': 'Your name (optional)',
      'bk.phName': 'e.g. Tariq',
      'bk.sum': 'Your request',
      'bk.stamp': 'Not sent',
      'bk.compose': 'Compose request',
      'bk.copy': 'Copy text',
      'bk.launch': "On a live site this summary would hand off to the salon's verified WhatsApp (+971 50 503 6369, SOURCES.md). That hand-off is switched off in this approval demo.",
      'bk.msgComposed': 'Demo preview composed — nothing was sent and no business was contacted.',
      'bk.msgCopied': 'Demo summary copied to clipboard — not sent to any business.',
      'cursor.mirror': 'Reflect',
      'cursor.view': 'View',
      'cursor.reserve': 'Demo',
      'cursor.map': 'Maps',
      'cursor.top': 'Top'
    },
    ar: {
      'doc.title': 'صالون ستايلز بلانت للرجال — الكرامة، دبي · نموذج عرض غير رسمي',
      'skip': 'تخطَّ إلى المحتوى',
      'pl.brand': 'ستايلز بلانت · الكرامة',
      'brand.name': 'ستايلز بلانت',
      'brand.sub': 'صالون رجالي · الكرامة',
      'nav.label': 'التنقل الرئيسي',
      'nav.top': 'المرآة',
      'nav.acts': 'الكرسي',
      'nav.find': 'الموقع',
      'nav.hours': 'المواعيد',
      'nav.reserve': 'حجز تجريبي',
      'nav.all': '→ جميع العروض',
      'lang.aria': 'التبديل إلى اللغة الإنجليزية',
      'lang.label': 'EN',
      'reserve.short': 'حجز · تجريبي',
      'menu.open': 'القائمة',
      'menu.close': 'إغلاق',
      'alt.hero0': 'صورة تعبيرية من Pexels (#7697383): حلاق يمسك مشطاً أثناء تشذيب الشعر — لا تمثّل مقر الصالون الفعلي',
      'alt.hero1': 'صورة تعبيرية من Pexels (#9992818): حلاق يقص شعر زبون أمام المرآة — لا تمثّل مقر الصالون الفعلي',
      'alt.hero2': 'صورة تعبيرية من Pexels (#2881253، مقصوصة): حلاق يعتني بزبون في إضاءة مسائية — لا تمثّل مقر الصالون الفعلي',
      'title.a': 'ستايلز',
      'title.b': 'بلانت',
      'hero.kicker': 'صالون رجالي · مركز العطار للتسوق · الكرامة، دبي',
      'hero.scroll': 'مرّر',
      'hero.lead': 'اجلس. ارفع نظرك. قابِل',
      'hero.n0': 'انعكاسك.',
      'hero.n1': 'إطلالتك القادمة.',
      'hero.n2': 'أمسية الجمعة.',
      'hero.s0': 'كل زيارة تبدأ أمام المرآة في الشقة #226.',
      'hero.s1': 'داخل مركز العطار للتسوق، قرب مركز الكرامة في شارع الكويت.',
      'hero.s2': 'مفتوح حتى 11 مساءً ستة أيام في الأسبوع — وحتى منتصف الليل يوم الجمعة.',
      'hero.tabs': 'حالات المرآة',
      'hero.t0': 'الانعكاس',
      'hero.t1': 'الإطلالة',
      'hero.t2': 'أمسية الجمعة',
      'hero.stock': 'صور تعبيرية من Pexels — لا تصوّر مقر صالون ستايلز بلانت الفعلي.',
      'acts.eyebrow': 'N° 02 — أربعة فصول على الكرسي',
      'acts.title': 'كرسي واحد. مرآة واحدة. أربعة فصول.',
      'acts.note': 'تسلسل تعبيري لزيارة معتادة في صالون رجالي. قائمة خدمات الصالون وأسعاره غير موثّقة، لذا لم نعرض أي أسعار أو قوائم مخترعة.',
      'acts.aria': 'أربعة فصول، مرّر أفقياً',
      'act1.addr': 'شقة #226، مركز العطار للتسوق — قرب مركز الكرامة، شارع الكويت، الكرامة، دبي.',
      'act1.t': 'الوصول',
      'act1.p': 'معلمان قريبان يدلّانك على المكان: حديقة الكرامة (~350 م) وتسهيل (~600 م).',
      'alt.act2': 'صورة تعبيرية من Pexels (#2881253، مقصوصة): حلاق يركّز أثناء العمل',
      'alt.act3': 'صورة تعبيرية من Pexels (#9992818): حلاق يقص شعر زبون',
      'alt.act4': 'صورة تعبيرية من Pexels (#2040189): حلاق يصفّف شعر زبون',
      'cap.illus': 'صورة تعبيرية',
      'act2.t': 'المشاورة',
      'act2.p': 'قل للمرآة ما تريده قبل أن تتحرّك خصلة واحدة.',
      'act3.t': 'القَصّ',
      'act3.p': 'اللحظة التي يتابعها الجميع في المرآة.',
      'act4.t': 'اللمسة الأخيرة',
      'act4.p': 'قف. ألقِ نظرة ثانية. ثم انطلق.',
      'find.eyebrow': 'N° 03 — الطريق إلى المرآة',
      'find.title': 'اعثر على المرآة.',
      'find.lead': 'مركز العطار للتسوق، قرب مركز الكرامة في شارع الكويت. معلمان واضحان يقودانك إليه.',
      'route.desc': 'رسم تخطيطي: حديقة الكرامة على بُعد نحو 350 متراً وتسهيل على بُعد نحو 600 متر من مركز العطار للتسوق، شقة 226. الرسم غير مقياسي.',
      'route.park': 'حديقة الكرامة',
      'route.tas': 'تسهيل',
      'route.mall': 'مركز العطار للتسوق',
      'route.street': 'شارع الكويت',
      'route.cap': 'رسم تخطيطي توضيحي فقط — غير مقياسي وغير اتجاهي. المسافات من دليل 2GIS الموثّق في SOURCES.md.',
      'led.addr': 'العنوان',
      'led.addrV': 'شقة #226، مركز العطار للتسوق، قرب مركز الكرامة، شارع الكويت، الكرامة، دبي',
      'led.land': 'معالم قريبة',
      'led.landV': 'حديقة الكرامة (~350 م) · تسهيل (~600 م)',
      'led.hours': 'ساعات العمل',
      'led.hoursV': 'الإثنين–الخميس والسبت–الأحد 10:00–23:00 · الجمعة 15:00–00:00',
      'led.phone': 'الهاتف',
      'led.phoneN': 'موثّق في SOURCES.md. غير مربوط برابط اتصال عن قصد في نسخة المراجعة هذه — لا يتم أي تواصل مع الصالون.',
      'led.rate': 'التقييم العام',
      'led.rateV': '· 85 مراجعة',
      'led.rateN': 'حسب بيانات Google / 2GIS الموثّقة في SOURCES.md (ديسمبر 2026).',
      'find.maps': 'افتح في خرائط جوجل',
      'find.src': 'عرض جميع المصادر ←',
      'hours.eyebrow': 'N° 04 — بعد المساء',
      'hours.title': 'المرآة تسهر حتى المساء المتأخر.',
      'hours.lead': 'مفتوح طوال أيام الأسبوع: حتى 11 مساءً معظم الأيام، ويوم الجمعة من 3 عصراً حتى منتصف الليل.',
      'hours.pick': 'اختر اليوم',
      'hours.src': 'الساعات كما وُثّقت في SOURCES.md (بيانات Google / 2GIS، ديسمبر 2026). يُرجى التأكد قبل الزيارة.',
      'close.eyebrow': 'N° 05 — دورك على الكرسي',
      'close.title': 'تفضّل بالجلوس.',
      'close.p': 'جرّب إعداد طلب كرسي لمعاينة تدفّق الحجز. هذه معاينة تجريبية فقط: لا يُرسل أي شيء.',
      'close.cta': 'احجز كرسياً · معاينة تجريبية',
      'foot.disc': 'نموذج تصميمي غير رسمي لأغراض مراجعة الجودة فقط — ليس الموقع الرسمي للصالون ولا يتبع صالون ستايلز بلانت للرجال.',
      'foot.facts': 'الحقائق: SOURCES.md (2GIS دبي، Magicpin، بيانات Google — ديسمبر 2026). لم نخترع أي أسعار أو خدمات أو مراجعات أو أسماء عاملين.',
      'foot.photos': 'الصور: Pexels #7697383 و #9992818 و #2040189 و #2881253 — صور تعبيرية لا تصوّر المقر الفعلي.',
      'foot.nav': 'روابط التذييل',
      'foot.sources': 'المصادر الموثّقة وحقوق الصور ←',
      'foot.top': 'العودة إلى الأعلى ↑',
      'bk.title': 'طلب حجز كرسي',
      'bk.badge': 'تجريبي · لا يُرسل',
      'bk.close': 'إغلاق نافذة الحجز التجريبي',
      'bk.q1': 'ما الذي ترغب بطلبه؟',
      'bk.svc.cut': 'قص شعر',
      'bk.svc.beard': 'تشذيب لحية',
      'bk.svc.both': 'الاثنان معاً',
      'bk.svc.unsure': 'لست متأكداً بعد',
      'bk.h1': 'أمثلة توضيحية فقط — قائمة خدمات ستايلز بلانت غير موثّقة.',
      'bk.q2': 'أي يوم؟',
      'bk.q3': 'أي وقت؟',
      'bk.h3': 'الأوقات تتبع ساعات العمل الموثّقة.',
      'bk.q4': 'اسمك (اختياري)',
      'bk.phName': 'مثال: طارق',
      'bk.sum': 'ملخّص الطلب التجريبي',
      'bk.stamp': 'لم يُرسل',
      'bk.compose': 'إعداد الطلب',
      'bk.copy': 'نسخ النص',
      'bk.launch': 'في الموقع الفعلي ينتقل هذا الملخّص إلى واتساب الصالون الموثّق (‎+971 50 503 6369، SOURCES.md). تم إيقاف الإرسال في نسخة المراجعة هذه.',
      'bk.msgComposed': 'تم إعداد معاينة تجريبية فقط — لم يُرسل أي طلب ولم يتم التواصل مع أي جهة.',
      'bk.msgCopied': 'تم نسخ الملخّص التجريبي — لم يُرسل إلى أي جهة.',
      'cursor.mirror': 'تأمّل',
      'cursor.view': 'عرض',
      'cursor.reserve': 'تجربة',
      'cursor.map': 'خريطة',
      'cursor.top': 'أعلى'
    }
  };

  /* Verified schedule per SOURCES.md: Mon-Thu & Sat-Sun 10:00-23:00; Fri 15:00-24:00 (00:00) */
  const DAYS_ORDER = [1, 2, 3, 4, 5, 6, 0];
  const DAY_META = {
    0: { enShort: 'Sun', enFull: 'Sunday', arShort: 'الأحد', arFull: 'الأحد', open: 10, close: 23 },
    1: { enShort: 'Mon', enFull: 'Monday', arShort: 'الإثنين', arFull: 'الإثنين', open: 10, close: 23 },
    2: { enShort: 'Tue', enFull: 'Tuesday', arShort: 'الثلاثاء', arFull: 'الثلاثاء', open: 10, close: 23 },
    3: { enShort: 'Wed', enFull: 'Wednesday', arShort: 'الأربعاء', arFull: 'الأربعاء', open: 10, close: 23 },
    4: { enShort: 'Thu', enFull: 'Thursday', arShort: 'الخميس', arFull: 'الخميس', open: 10, close: 23 },
    5: { enShort: 'Fri', enFull: 'Friday', arShort: 'الجمعة', arFull: 'الجمعة', open: 15, close: 24 },
    6: { enShort: 'Sat', enFull: 'Saturday', arShort: 'السبت', arFull: 'السبت', open: 10, close: 23 }
  };

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let lang = 'en';
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    const saved = localStorage.getItem(STORAGE_LANG);
    if (urlLang === 'ar' || urlLang === 'en') lang = urlLang;
    else if (saved === 'ar' || saved === 'en') lang = saved;
  } catch (_) {}

  let lenis = null;
  let heroIdx = 0;
  let heroLockedByClick = false;
  let heroLockTimer = 0;
  let selectedDialDay = 5;
  let drawerState = { svc: 'both', day: 5, time: '18:00', name: '', composed: false };

  const isRtl = () => lang === 'ar';
  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || '';

  /* ---------- 2. DOM References ---------- */
  const barEl = document.querySelector('.bar');
  const progFill = document.querySelector('.progress i');
  const chapterNowEl = document.querySelector('.chapter-now');
  const langBtn = document.getElementById('lang-toggle');
  const menuBtn = document.querySelector('.menu-btn');
  const menuSheet = document.getElementById('menu-sheet');
  const pageEl = document.getElementById('page');

  const preloaderEl = document.querySelector('.preloader');
  const plArchSvg = document.querySelector('.pl-arch');
  const plArchPath = document.querySelector('.pl-arch path');
  const plCountSpan = document.querySelector('.pl-count span');

  const chairEl = document.getElementById('top');
  const mirrorEl = document.querySelector('.mirror');
  const mirrorInnerEl = document.querySelector('.mirror-inner');
  const mistEl = document.querySelector('.mist');
  const mirrorFrameSvg = document.querySelector('.mirror-frame');
  const mirrorFramePath = document.querySelector('.mirror-frame path');
  const archSlotEl = document.querySelector('.arch-slot');
  const heroPhotos = Array.from(document.querySelectorAll('.mirror .ph'));
  const swapWords = Array.from(document.querySelectorAll('.swap-w'));
  const swapSubEl = document.querySelector('.swap-sub');
  const swapTabs = Array.from(document.querySelectorAll('.swap-tab'));

  const actsViewport = document.querySelector('.acts-viewport');
  const actsTrack = document.querySelector('.acts-track');
  const actItems = Array.from(document.querySelectorAll('.acts-track .act'));
  const actsNowEl = document.querySelector('.acts-now');

  const daysWrap = document.querySelector('.hours .days');
  const hoursStatusEl = document.querySelector('.hours-status');
  const statusTextEl = document.querySelector('.status-text');
  const dialTicksG = document.querySelector('.dial-ticks');
  const dialOpenCircle = document.querySelector('.dial-open');
  const dialHandG = document.querySelector('.dial-hand');
  const dialDayEl = document.querySelector('.dial-day');
  const dialRangeEl = document.querySelector('.dial-range');
  const dialNowEl = document.querySelector('.dial-now');

  const flipVeil = document.querySelector('.flip-veil');
  const flipWord = document.querySelector('.flip-word');

  const scrimOverlay = document.querySelector('.scrim-overlay');
  const drawerEl = document.getElementById('drawer');
  const bkForm = document.querySelector('.bk');
  const bkDaysWrap = document.querySelector('.chips--days');
  const bkTimeSelect = document.getElementById('bk-time');
  const bkNameInput = document.getElementById('bk-name');
  const summaryBox = document.querySelector('.summary');
  const summaryText = document.querySelector('.summary-text');
  const bkCopyBtn = document.querySelector('.bk-copy');
  const bkResultEl = document.querySelector('.bk-result');

  /* ---------- 3. ARIA-Safe Word-Only Split Text (Arabic cursive safe) ---------- */
  function splitHeadings() {
    document.querySelectorAll('[data-split]').forEach((el) => {
      const raw = (el.textContent || '').trim();
      if (!raw) return;
      el.setAttribute('aria-label', raw);
      const words = raw.split(/\s+/);
      el.innerHTML = words
        .map((w, idx) => `<span class="w-m" aria-hidden="true"><span class="w-i" style="--i:${idx}">${w}</span></span>`)
        .join(' ');
    });
  }

  /* ---------- 4. Dubai Live Time & 24h Dial ---------- */
  function getDubaiNow() {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dubai',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(new Date());
      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      const wkMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const day = wkMap[map.weekday] !== undefined ? wkMap[map.weekday] : 5;
      const hour = (parseInt(map.hour || '12', 10) || 0) % 24;
      const minute = parseInt(map.minute || '0', 10) || 0;
      return { day, hour, minute };
    } catch (_) {
      const d = new Date();
      return { day: d.getDay(), hour: d.getHours(), minute: d.getMinutes() };
    }
  }

  function buildDialTicks() {
    if (!dialTicksG) return;
    const ns = 'http://www.w3.org/2000/svg';
    dialTicksG.innerHTML = '';
    for (let h = 0; h < 24; h++) {
      const rad = ((h / 24) * 360 - 90) * (Math.PI / 180);
      const major = h % 6 === 0;
      const rOuter = 160;
      const rInner = major ? 142 : 150;
      const ln = document.createElementNS(ns, 'line');
      ln.setAttribute('x1', (200 + Math.cos(rad) * rInner).toFixed(2));
      ln.setAttribute('y1', (200 + Math.sin(rad) * rInner).toFixed(2));
      ln.setAttribute('x2', (200 + Math.cos(rad) * rOuter).toFixed(2));
      ln.setAttribute('y2', (200 + Math.sin(rad) * rOuter).toFixed(2));
      if (major) ln.setAttribute('class', 'major');
      dialTicksG.appendChild(ln);

      if (major) {
        const tx = document.createElementNS(ns, 'text');
        const rLbl = 194;
        tx.setAttribute('x', (200 + Math.cos(rad) * rLbl).toFixed(2));
        tx.setAttribute('y', (200 + Math.sin(rad) * rLbl + 4).toFixed(2));
        tx.setAttribute('text-anchor', 'middle');
        tx.textContent = String(h).padStart(2, '0') + ':00';
        dialTicksG.appendChild(tx);
      }
    }
  }

  function formatRange24(meta) {
    const closeStr = meta.close === 24 ? '00:00' : `${String(meta.close).padStart(2, '0')}:00`;
    return `${String(meta.open).padStart(2, '0')}:00 – ${closeStr}`;
  }

  function renderHoursUI() {
    const now = getDubaiNow();
    if (daysWrap) {
      daysWrap.innerHTML = '';
      DAYS_ORDER.forEach((dIdx) => {
        const meta = DAY_META[dIdx];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'day' + (dIdx === now.day ? ' is-today' : '');
        btn.setAttribute('aria-pressed', String(dIdx === selectedDialDay));
        btn.textContent = isRtl() ? meta.arShort : meta.enShort;
        btn.addEventListener('click', () => {
          selectedDialDay = dIdx;
          updateDialState();
        });
        daysWrap.appendChild(btn);
      });
    }
    updateDialState();
  }

  function updateDialState() {
    const now = getDubaiNow();
    const meta = DAY_META[selectedDialDay] || DAY_META[1];
    const todayMeta = DAY_META[now.day] || DAY_META[1];
    const C = 2 * Math.PI * 160;
    const spanHours = meta.close - meta.open;
    const dashLen = (spanHours / 24) * C;
    const dashOffset = -(meta.open / 24) * C;

    if (dialOpenCircle) {
      dialOpenCircle.style.strokeDasharray = `${dashLen.toFixed(2)} ${C.toFixed(2)}`;
      dialOpenCircle.style.strokeDashoffset = dashOffset.toFixed(2);
    }
    if (dialHandG) {
      const deg = ((now.hour * 60 + now.minute) / 1440) * 360;
      dialHandG.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    }
    if (daysWrap) {
      Array.from(daysWrap.children).forEach((btn, i) => {
        btn.setAttribute('aria-pressed', String(DAYS_ORDER[i] === selectedDialDay));
      });
    }
    if (dialDayEl) {
      const isToday = selectedDialDay === now.day;
      const dayLabel = isRtl() ? meta.arFull : meta.enFull;
      const todayTag = isToday ? (isRtl() ? ' · اليوم' : ' · Today') : '';
      dialDayEl.textContent = dayLabel + todayTag;
    }
    if (dialRangeEl) {
      dialRangeEl.textContent = formatRange24(meta);
    }
    const hhmm = `${String(now.hour).padStart(2, '0')}:${String(now.minute).padStart(2, '0')}`;
    if (dialNowEl) {
      dialNowEl.textContent = isRtl() ? `توقيت دبي الآن · ${hhmm} GST` : `Dubai now · ${hhmm} GST`;
    }

    const nowFloat = now.hour + now.minute / 60;
    const isOpenNow = nowFloat >= todayMeta.open && nowFloat < todayMeta.close;
    if (hoursStatusEl) hoursStatusEl.classList.toggle('is-open', isOpenNow);
    if (statusTextEl) {
      const todayRange = formatRange24(todayMeta);
      if (isOpenNow) {
        statusTextEl.textContent = isRtl()
          ? `مفتوح الآن حسب الجدول الموثّق في دبي (${hhmm}) · ساعات اليوم ${todayRange}`
          : `Listed as open right now in Dubai (${hhmm} GST) · Today ${todayRange}`;
      } else {
        statusTextEl.textContent = isRtl()
          ? `مغلق الآن في دبي (${hhmm}) · ساعات اليوم الموثّقة ${todayRange}`
          : `Closed right now in Dubai (${hhmm} GST) · Today's listed hours ${todayRange}`;
      }
    }
  }

  /* ---------- 5. Hero Reflection Noun + Photo Swap ---------- */
  function setHeroSwap(nextIdx, fromUser) {
    const idx = ((nextIdx % 3) + 3) % 3;
    if (fromUser) {
      heroLockedByClick = true;
      clearTimeout(heroLockTimer);
      heroLockTimer = setTimeout(() => { heroLockedByClick = false; }, 2200);
    }
    if (idx === heroIdx && swapSubEl && swapSubEl.textContent) {
      swapTabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
      return;
    }
    const prev = heroIdx;
    heroIdx = idx;

    heroPhotos.forEach((img, i) => img.classList.toggle('is-on', i === idx));
    swapWords.forEach((w, i) => {
      w.classList.remove('is-out');
      if (i === idx) {
        w.classList.add('is-on');
      } else if (i === prev) {
        w.classList.remove('is-on');
        w.classList.add('is-out');
      } else {
        w.classList.remove('is-on');
      }
    });
    if (swapSubEl) swapSubEl.textContent = t(`hero.s${idx}`);
    swapTabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
  }

  swapTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '0', 10) || 0;
      setHeroSwap(idx, true);
    });
  });

  /* ---------- 6. Demo Booking Drawer (100% Local Composer — Zero Outreach) ---------- */
  let lastFocusedEl = null;

  function populateDrawerDays() {
    if (!bkDaysWrap) return;
    const now = getDubaiNow();
    bkDaysWrap.innerHTML = '';
    DAYS_ORDER.forEach((dIdx) => {
      const meta = DAY_META[dIdx];
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.dataset.val = String(dIdx);
      const isSelected = dIdx === drawerState.day;
      chip.setAttribute('aria-pressed', String(isSelected));
      const suffix = dIdx === now.day ? (isRtl() ? ' (اليوم)' : ' (today)') : '';
      chip.textContent = (isRtl() ? meta.arShort : meta.enShort) + suffix;
      chip.addEventListener('click', () => {
        drawerState.day = dIdx;
        drawerState.composed = false;
        chip.classList.remove('pop');
        void chip.offsetWidth;
        chip.classList.add('pop');
        Array.from(bkDaysWrap.children).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        populateDrawerTimes();
        updateDrawerSummary();
      });
      bkDaysWrap.appendChild(chip);
    });
  }

  function populateDrawerTimes() {
    if (!bkTimeSelect) return;
    const meta = DAY_META[drawerState.day] || DAY_META[1];
    const prev = drawerState.time;
    bkTimeSelect.innerHTML = '';
    const slots = [];
    for (let h = meta.open; h < meta.close; h++) {
      slots.push(`${String(h).padStart(2, '0')}:00`);
      slots.push(`${String(h).padStart(2, '0')}:30`);
    }
    slots.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      bkTimeSelect.appendChild(opt);
    });
    if (slots.includes(prev)) {
      bkTimeSelect.value = prev;
    } else {
      drawerState.time = slots[Math.min(4, slots.length - 1)] || slots[0];
      bkTimeSelect.value = drawerState.time;
    }
  }

  function buildSummaryString() {
    const svcMap = {
      cut: t('bk.svc.cut'),
      beard: t('bk.svc.beard'),
      both: t('bk.svc.both'),
      unsure: t('bk.svc.unsure')
    };
    const meta = DAY_META[drawerState.day] || DAY_META[1];
    const dayStr = isRtl() ? meta.arFull : meta.enFull;
    const svcStr = svcMap[drawerState.svc] || svcMap.both;
    const cleanName = (drawerState.name || '').trim();

    if (isRtl()) {
      return [
        'معاينة طلب كرسي (تجريبي — غير مُرسل)',
        'الصالون: ستايلز بلانت للرجال · شقة #226، مركز العطار للتسوق، الكرامة',
        `الطلب التوضيحي: ${svcStr}`,
        `اليوم والوقت: ${dayStr} · ${drawerState.time}`,
        cleanName ? `الاسم: ${cleanName}` : 'الاسم: —',
        'الحالة: معاينة تصميمية فقط — لم يتم إرسال أي رسالة.'
      ].join('\n');
    }
    return [
      'CHAIR REQUEST PREVIEW (DEMO ONLY — NOT SENT)',
      'Salon: Styles Plant Gents Salon · Flat #226, Al Attar Shopping Mall, Al Karama',
      `Example request: ${svcStr}`,
      `Preferred slot: ${dayStr} · ${drawerState.time}`,
      cleanName ? `Guest name: ${cleanName}` : 'Guest name: —',
      'Status: Design demo preview only — nothing has been sent.'
    ].join('\n');
  }

  function updateDrawerSummary() {
    if (summaryText) summaryText.textContent = buildSummaryString();
    if (summaryBox) summaryBox.classList.toggle('is-composed', drawerState.composed);
    if (!drawerState.composed && bkResultEl) bkResultEl.textContent = '';
  }

  function initDrawerControls() {
    document.querySelectorAll('.chips[data-group="svc"] .chip').forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.val === drawerState.svc));
      chip.addEventListener('click', () => {
        drawerState.svc = chip.dataset.val || 'both';
        drawerState.composed = false;
        chip.classList.remove('pop');
        void chip.offsetWidth;
        chip.classList.add('pop');
        document.querySelectorAll('.chips[data-group="svc"] .chip').forEach((c) => {
          c.setAttribute('aria-pressed', String(c === chip));
        });
        updateDrawerSummary();
      });
    });

    if (bkTimeSelect) {
      bkTimeSelect.addEventListener('change', () => {
        drawerState.time = bkTimeSelect.value;
        drawerState.composed = false;
        updateDrawerSummary();
      });
    }
    if (bkNameInput) {
      bkNameInput.placeholder = t('bk.phName');
      bkNameInput.addEventListener('input', () => {
        drawerState.name = bkNameInput.value;
        drawerState.composed = false;
        updateDrawerSummary();
      });
    }
    if (bkForm) {
      bkForm.addEventListener('submit', (e) => {
        e.preventDefault();
        drawerState.composed = true;
        updateDrawerSummary();
        if (bkResultEl) bkResultEl.textContent = t('bk.msgComposed');
      });
    }
    if (bkCopyBtn) {
      bkCopyBtn.addEventListener('click', async () => {
        const txt = buildSummaryString();
        drawerState.composed = true;
        updateDrawerSummary();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(txt);
          }
        } catch (_) {}
        if (bkResultEl) bkResultEl.textContent = t('bk.msgCopied');
      });
    }
  }

  function openDrawer(triggerEl) {
    if (!drawerEl || !scrimOverlay) return;
    closeMobileMenu();
    lastFocusedEl = triggerEl || document.activeElement;
    scrimOverlay.hidden = false;
    drawerEl.hidden = false;
    if (pageEl) {
      pageEl.style.setProperty('--back-origin', `${Math.round(window.scrollY + window.innerHeight * 0.5)}px`);
      pageEl.classList.add('is-backed');
    }
    if (lenis) lenis.stop();
    requestAnimationFrame(() => {
      scrimOverlay.classList.add('is-open');
      drawerEl.classList.add('is-open');
      const closeBtn = drawerEl.querySelector('.drawer-x');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  }

  function closeDrawer() {
    if (!drawerEl || drawerEl.hidden) return;
    scrimOverlay.classList.remove('is-open');
    drawerEl.classList.remove('is-open');
    if (pageEl) pageEl.classList.remove('is-backed');
    if (lenis) lenis.start();
    const delay = prefersReduced.matches ? 20 : 520;
    setTimeout(() => {
      if (!drawerEl.classList.contains('is-open')) {
        drawerEl.hidden = true;
        scrimOverlay.hidden = true;
      }
    }, delay);
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn));
  });
  document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
    btn.addEventListener('click', closeDrawer);
  });

  /* ---------- 7. Mobile Menu & Anchor Navigation ---------- */
  function openMobileMenu() {
    if (!menuSheet || !menuBtn) return;
    menuSheet.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    const span = menuBtn.querySelector('span');
    if (span) span.textContent = t('menu.close');
    if (lenis) lenis.stop();
    requestAnimationFrame(() => menuSheet.classList.add('is-open'));
  }

  function closeMobileMenu() {
    if (!menuSheet || !menuBtn || menuSheet.hidden) return;
    menuSheet.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    const span = menuBtn.querySelector('span');
    if (span) span.textContent = t('menu.open');
    if (lenis) lenis.start();
    setTimeout(() => {
      if (!menuSheet.classList.contains('is-open')) menuSheet.hidden = true;
    }, prefersReduced.matches ? 20 : 480);
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (menuBtn.getAttribute('aria-expanded') === 'true') closeMobileMenu();
      else openMobileMenu();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const hash = a.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      if (lenis && !prefersReduced.matches) {
        lenis.scrollTo(hash === '#top' ? 0 : target, { duration: 1.05 });
      } else {
        if (hash === '#top') window.scrollTo({ top: 0, behavior: prefersReduced.matches ? 'auto' : 'smooth' });
        else target.scrollIntoView({ behavior: prefersReduced.matches ? 'auto' : 'smooth' });
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawerEl && !drawerEl.hidden) closeDrawer();
      else if (menuSheet && !menuSheet.hidden) closeMobileMenu();
    }
    if (e.key === 'Tab' && drawerEl && !drawerEl.hidden) {
      const focusables = Array.from(
        drawerEl.querySelectorAll('button:not([disabled]), select, input, [tabindex]:not([tabindex="-1"])')
      );
      if (focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  /* ---------- 8. Language Application & Zero-Jump "Mirror Flip" ---------- */
  function applyTranslations() {
    root.lang = lang;
    root.dir = isRtl() ? 'rtl' : 'ltr';
    document.title = t('doc.title');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const spec = el.getAttribute('data-i18n-attr') || '';
      spec.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s && s.trim());
        if (attr && key && t(key)) el.setAttribute(attr, t(key));
      });
    });

    if (swapSubEl) swapSubEl.textContent = t(`hero.s${heroIdx}`);
    if (bkNameInput) bkNameInput.placeholder = t('bk.phName');
    if (menuBtn && menuSheet && !menuSheet.hidden) {
      const span = menuBtn.querySelector('span');
      if (span) span.textContent = t('menu.close');
    }

    splitHeadings();
    document.querySelectorAll('[data-split]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) el.classList.add('is-in');
    });

    renderHoursUI();
    populateDrawerDays();
    populateDrawerTimes();
    updateDrawerSummary();
  }

  let isFlippingLang = false;
  function toggleLanguage() {
    if (isFlippingLang) return;
    const nextLang = lang === 'en' ? 'ar' : 'en';
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = window.scrollY / maxScroll;

    const commitSwitch = () => {
      lang = nextLang;
      try { localStorage.setItem(STORAGE_LANG, lang); } catch (_) {}
      applyTranslations();
      syncArchOverlay();
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
      const newMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.round(ratio * newMax);
      window.scrollTo(0, targetY);
      if (lenis) lenis.scrollTo(targetY, { immediate: true });
      updateActsCards();
    };

    if (prefersReduced.matches || !window.gsap || !flipVeil || !flipWord) {
      commitSwitch();
      return;
    }

    isFlippingLang = true;
    flipWord.textContent = nextLang === 'ar' ? 'ستايلز بلانت' : 'Styles Plant';
    flipWord.classList.toggle('is-ar', nextLang === 'ar');

    const tl = window.gsap.timeline({
      onComplete: () => {
        window.gsap.set(flipVeil, { clipPath: 'inset(0 100% 0 0)' });
        isFlippingLang = false;
      }
    });
    tl.fromTo(
      flipVeil,
      { clipPath: isRtl() ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0%)', duration: 0.34, ease: 'power3.inOut' }
    )
      .add(commitSwitch)
      .to(flipVeil, {
        clipPath: nextLang === 'ar' ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
        duration: 0.36,
        ease: 'power3.inOut'
      });
  }

  if (langBtn) langBtn.addEventListener('click', toggleLanguage);

  /* ---------- 9. IntersectionObserver Reveals (Works With or Without GSAP) ---------- */
  function initReveals() {
    const targets = document.querySelectorAll('[data-reveal], [data-split]');
    if (!('IntersectionObserver' in window) || prefersReduced.matches) {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (ent.isIntersecting) {
            ent.target.classList.add('is-in');
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* ---------- 10. Four Acts Bloom & Counter (Desktop Scrub + Mobile Snap) ---------- */
  function updateActsCards() {
    if (!actItems.length) return;
    if (prefersReduced.matches) {
      actItems.forEach((el) => el.style.setProperty('--bloom', '1'));
      return;
    }
    const vw = window.innerWidth || 1;
    const center = vw * 0.5;
    let bestIdx = 0;
    let bestDist = Infinity;

    actItems.forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      const c = r.left + r.width * 0.5;
      const dist = Math.abs(c - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
      const radius = vw < 900 ? vw * 0.62 : vw * 0.52;
      const bloom = Math.max(0.15, Math.min(1, 1 - dist / radius));
      const shift = Math.max(-24, Math.min(24, (c - center) * -0.035));
      el.style.setProperty('--bloom', bloom.toFixed(3));
      el.style.setProperty('--shift', `${shift.toFixed(1)}px`);
    });

    if (actsNowEl) actsNowEl.textContent = String(bestIdx + 1).padStart(2, '0');
  }

  if (actsViewport) {
    actsViewport.addEventListener('scroll', updateActsCards, { passive: true });
  }

  /* ---------- 11. Mirror Arch Geometry Helper ---------- */
  function archPathD(w, h) {
    const r = Math.max(12, w / 2 - 1);
    return `M 1 ${h - 1} L 1 ${(r + 1).toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${w - 1} ${(r + 1).toFixed(1)} L ${w - 1} ${h - 1} Z`;
  }

  function measureArchBox() {
    if (!chairEl || !archSlotEl) {
      return { w: 300, h: 460, left: 200, top: 120, right: 200, bottom: 120, r: 150 };
    }
    const cr = chairEl.getBoundingClientRect();
    const sr = archSlotEl.getBoundingClientRect();
    const w = Math.max(140, Math.round(sr.width));
    const h = Math.max(180, Math.round(sr.height));
    const left = Math.max(0, Math.round(sr.left - cr.left));
    const top = Math.max(0, Math.round(sr.top - cr.top));
    const right = Math.max(0, Math.round(cr.width - (left + w)));
    const bottom = Math.max(0, Math.round(cr.height - (top + h)));
    return { w, h, left, top, right, bottom, r: Math.ceil(w / 2) };
  }

  function archClipString(box) {
    return `inset(${box.top}px ${box.right}px ${box.bottom}px ${box.left}px round ${box.r}px ${box.r}px 6px 6px)`;
  }

  function syncArchOverlay() {
    const box = measureArchBox();
    const d = archPathD(box.w, box.h);
    [
      [plArchSvg, plArchPath],
      [mirrorFrameSvg, mirrorFramePath]
    ].forEach(([svg, path]) => {
      if (!svg || !path) return;
      svg.style.left = `${box.left}px`;
      svg.style.top = `${box.top}px`;
      svg.style.width = `${box.w}px`;
      svg.style.height = `${box.h}px`;
      svg.setAttribute('viewBox', `0 0 ${box.w} ${box.h}`);
      path.setAttribute('d', d);
    });
    return box;
  }

  /* ---------- 12. Desktop Physics: Cursor, Mirror Sheen, Magnetic Pills, 3D Arch Tilt ---------- */
  function initDesktopPhysics() {
    if (!finePointer.matches || prefersReduced.matches) return;
    root.classList.add('has-cursor');

    const cursorEl = document.querySelector('.cursor');
    const dotEl = document.querySelector('.c-dot');
    const ringEl = document.querySelector('.c-ring');
    const labelEl = document.querySelector('.c-label');

    let ptrX = window.innerWidth * 0.5;
    let ptrY = window.innerHeight * 0.4;
    let dotX = ptrX, dotY = ptrY;
    let ringX = ptrX, ringY = ptrY;
    let sheenX = 50, sheenY = 35, targetSheenX = 50, targetSheenY = 35;

    window.addEventListener('pointermove', (e) => {
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (cursorEl) cursorEl.classList.remove('is-hidden');

      if (chairEl) {
        const cr = chairEl.getBoundingClientRect();
        if (cr.bottom > 0 && cr.top < window.innerHeight) {
          targetSheenX = Math.max(0, Math.min(100, ((e.clientX - cr.left) / cr.width) * 100));
          targetSheenY = Math.max(0, Math.min(100, ((e.clientY - cr.top) / cr.height) * 100));
        }
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      if (cursorEl) cursorEl.classList.add('is-hidden');
    });

    document.addEventListener('pointerover', (e) => {
      if (!cursorEl || !labelEl) return;
      const tagged = e.target.closest('[data-cursor]');
      if (tagged) {
        const key = `cursor.${tagged.getAttribute('data-cursor')}`;
        labelEl.textContent = t(key);
        cursorEl.classList.add('is-label');
        cursorEl.classList.remove('is-hover');
        return;
      }
      const clickable = e.target.closest('a, button, select, input');
      cursorEl.classList.remove('is-label');
      cursorEl.classList.toggle('is-hover', Boolean(clickable));
    });

    let lastT = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      const kDot = 1 - Math.exp(-30 * dt);
      const kRing = 1 - Math.exp(-11 * dt);
      const kSheen = 1 - Math.exp(-6 * dt);

      dotX += (ptrX - dotX) * kDot;
      dotY += (ptrY - dotY) * kDot;
      ringX += (ptrX - ringX) * kRing;
      ringY += (ptrY - ringY) * kRing;
      sheenX += (targetSheenX - sheenX) * kSheen;
      sheenY += (targetSheenY - sheenY) * kSheen;

      if (dotEl) dotEl.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0)`;
      if (ringEl) ringEl.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      if (mirrorEl) {
        mirrorEl.style.setProperty('--mx', `${sheenX.toFixed(1)}%`);
        mirrorEl.style.setProperty('--my', `${sheenY.toFixed(1)}%`);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    /* Magnetic pills (R01 Nixtio) */
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 10;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 6;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    /* 3D arch card tilt + specular mirror sheen (Pattern 14) */
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      const inner = card.querySelector('.arch-in');
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;
        if (inner) inner.style.setProperty('--sheen', `${(nx * 120).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
        if (inner) inner.style.setProperty('--sheen', '-60%');
      });
    });
  }

  /* ---------- 13. Motion Engine: Lenis + GSAP + ScrollTrigger (with Static Fallback) ---------- */
  function initMotion() {
    const hasGSAP = Boolean(window.gsap && window.ScrollTrigger);

    /* Fallback / Reduced-Motion Path */
    if (prefersReduced.matches || !hasGSAP) {
      root.classList.add('pl-done', 'static-hero');
      updateActsCards();
      window.addEventListener('scroll', () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (progFill) progFill.style.transform = `scaleX(${Math.min(1, window.scrollY / max).toFixed(4)})`;
        if (barEl) barEl.classList.toggle('is-solid', window.scrollY > 48);
        document.querySelectorAll('main > section[data-chapter]').forEach((sec) => {
          const r = sec.getBoundingClientRect();
          if (r.top <= window.innerHeight * 0.48 && r.bottom >= window.innerHeight * 0.35) {
            body.dataset.tone = sec.dataset.tone || 'night';
            if (chapterNowEl) chapterNowEl.textContent = sec.dataset.chapter || '01';
          }
        });
      }, { passive: true });
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add('motion');

    /* (b) Lenis smooth scroll inertia */
    if (window.Lenis) {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
        smoothWheel: true,
        syncTouch: false
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const chapterSections = Array.from(document.querySelectorAll('main > section[data-chapter]'));
    const navAnchors = Array.from(document.querySelectorAll('.bar-nav a'));
    function syncActiveChapter() {
      if (!chapterSections.length) return;
      const probeY = window.innerHeight * 0.46;
      let activeSec = chapterSections[0];
      for (let i = 0; i < chapterSections.length; i++) {
        if (chapterSections[i].getBoundingClientRect().top <= probeY) {
          activeSec = chapterSections[i];
        }
      }
      body.dataset.tone = activeSec.dataset.tone || 'night';
      if (chapterNowEl) chapterNowEl.textContent = activeSec.dataset.chapter || '01';
      const id = `#${activeSec.id}`;
      navAnchors.forEach((a) => {
        if (a.getAttribute('href') === id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }

    /* Chrome progress hairline, top bar backdrop & stateless chapter/tone sync */
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (progFill) progFill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        if (barEl) barEl.classList.toggle('is-solid', self.scroll() > 48);
        syncActiveChapter();
      },
      onRefresh: syncActiveChapter
    });
    window.addEventListener('scroll', syncActiveChapter, { passive: true });

    /* (a) S0 -> S1 Preloader-to-Hero Mirror Handoff */
    const initialBox = syncArchOverlay();
    gsap.set(mirrorEl, { clipPath: archClipString(initialBox) });
    gsap.set(mirrorInnerEl, { scale: 1.16 });

    if (plArchPath && preloaderEl) {
      let len = 1400;
      try { len = Math.ceil(plArchPath.getTotalLength() || 1400); } catch (_) {}
      gsap.set(plArchPath, { strokeDasharray: len, strokeDashoffset: len });
      const counter = { v: 0 };
      const intro = gsap.timeline({
        onComplete: () => {
          root.classList.add('pl-done', 'mist-gone');
        }
      });

      intro
        .to(plArchPath, { strokeDashoffset: 0, duration: 0.72, ease: 'power2.inOut' }, 0)
        .to(
          counter,
          {
            v: 100,
            duration: 0.72,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (plCountSpan) plCountSpan.textContent = String(Math.round(counter.v)).padStart(3, '0');
            }
          },
          0
        )
        .to(preloaderEl, { autoAlpha: 0, duration: 0.36, ease: 'power2.out' }, 0.68)
        .fromTo(
          '.title .t-in',
          { yPercent: 108 },
          { yPercent: 0, duration: 0.85, stagger: 0.08, ease: 'expo.out' },
          0.62
        )
        .to(mistEl, { '--wipe': '118%', duration: 0.82, ease: 'power3.inOut' }, 0.66);
    } else {
      root.classList.add('pl-done', 'mist-gone');
    }

    /* (c) S1 Pin 1 — Mirror Aperture Expansion + Counter-Scale + Reflection States */
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: chairEl,
        start: 'top top',
        end: () => (window.innerWidth >= 900 ? '+=210%' : '+=155%'),
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => { syncArchOverlay(); },
        onUpdate: (self) => {
          if (heroLockedByClick) return;
          const p = self.progress;
          if (p < 0.56) setHeroSwap(0, false);
          else if (p < 0.8) setHeroSwap(1, false);
          else setHeroSwap(2, false);
        }
      }
    });

    heroTl
      .fromTo(
        mirrorEl,
        { clipPath: () => archClipString(syncArchOverlay()) },
        { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)', duration: 0.44, ease: 'power2.inOut' },
        0
      )
      .fromTo(
        mirrorInnerEl,
        { scale: 1.16 },
        { scale: 1.0, duration: 0.5, ease: 'power2.out' },
        0
      )
      .fromTo(
        mirrorFrameSvg,
        { scale: 1, autoAlpha: 1 },
        { scale: 1.24, autoAlpha: 0, duration: 0.36, ease: 'power2.in' },
        0
      )
      .fromTo(
        '.title .t-a',
        { xPercent: 0, autoAlpha: 1 },
        { xPercent: () => (window.innerWidth >= 900 ? (isRtl() ? 18 : -18) : 0), yPercent: () => (window.innerWidth < 900 ? -35 : 0), autoAlpha: 0, duration: 0.34, ease: 'power2.in' },
        0.04
      )
      .fromTo(
        '.title .t-b',
        { xPercent: 0, autoAlpha: 1 },
        { xPercent: () => (window.innerWidth >= 900 ? (isRtl() ? -18 : 18) : 0), yPercent: () => (window.innerWidth < 900 ? 35 : 0), autoAlpha: 0, duration: 0.34, ease: 'power2.in' },
        0.04
      )
      .fromTo(
        ['.chair-kicker', '.scroll-cue'],
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: 0.24, ease: 'power1.out' },
        0.06
      )
      .fromTo(
        '.swap',
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.24, ease: 'power3.out' },
        0.3
      )
      .to({}, { duration: 0.46 });

    /* (d) S2 Pin 2 — Horizontal Four-Act Track on Desktop (>= 900px); Native Snap on Mobile */
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      if (!actsTrack || !actsViewport) return;
      const getTravel = () => Math.max(0, actsTrack.scrollWidth - actsViewport.clientWidth);
      const tween = gsap.fromTo(
        actsTrack,
        { x: 0 },
        {
          x: () => (isRtl() ? 1 : -1) * getTravel(),
          ease: 'none',
          onUpdate: updateActsCards,
          scrollTrigger: {
            trigger: '#acts',
            pin: '.acts-pin',
            start: 'top top',
            end: () => `+=${Math.max(700, getTravel())}`,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: updateActsCards
          }
        }
      );
      return () => {
        if (tween) tween.kill();
        gsap.set(actsTrack, { clearProps: 'transform' });
      };
    });

    /* S4 — Schematic Route Path Scroll Scrub */
    const routeEl = document.querySelector('.route');
    const routeLines = document.querySelectorAll('.route-line');
    if (routeEl && routeLines.length) {
      routeEl.classList.add('scrub-route');
      gsap.fromTo(
        routeLines,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          stagger: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: routeEl,
            start: 'top 78%',
            end: 'bottom 58%',
            refreshPriority: -1,
            scrub: 0.6
          }
        }
      );
    }

    /* S6 — Architectural Footer Curtain Parallax Reveal */
    const curtainEl = document.querySelector('.curtain');
    const curtainIn = document.querySelector('.curtain-in');
    if (curtainEl && curtainIn) {
      gsap.fromTo(
        curtainIn,
        { yPercent: -26 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: curtainEl,
            start: 'top bottom',
            end: 'bottom bottom',
            refreshPriority: -1,
            scrub: true
          }
        }
      );
    }

    window.addEventListener('resize', () => {
      syncArchOverlay();
      updateActsCards();
    }, { passive: true });
  }

  /* ---------- 14. Boot ---------- */
  const nowDubai = getDubaiNow();
  selectedDialDay = nowDubai.day;
  drawerState.day = nowDubai.day;

  buildDialTicks();
  initDrawerControls();
  applyTranslations();
  initReveals();
  initDesktopPhysics();
  initMotion();
  updateActsCards();
  setInterval(updateDialState, 30000);
})();
