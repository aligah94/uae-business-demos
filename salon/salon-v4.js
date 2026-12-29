/* ==========================================================================
   MAISON NOOR LADIES SALON — V4 Bilingual & Motion Choreography Engine
   Stack: GSAP 3.12.5 + ScrollTrigger 3.12.5 + Lenis 1.1.20
          + Deterministic Vanilla Fallback (0 errors if CDN blocked/offline)
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  var body = document.body;
  var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var finePointer = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  html.classList.add('js-ready');

  var WA_PHONE = '971500000000';

  /* ---- Complete Arabic Dictionary (100% Parity) ---- */
  var AR = {
    'meta.title': 'دار نور للسيدات — صالون تجميل فاخر في جميرا ١، دبي',
    'meta.desc': 'دار نور للتجميل للسيدات في جميرا ١، دبي. خصوصية تامة للسيدات ١٠٠٪، أجنحة خاصة للمحجبات، تصفيف وبالياج الشعر، عناية بالبشرة، مانيكير روسي، حمام مغربي وجناح العروس. احجزي عبر واتساب.',
    'a11y.skip': 'انتقلي إلى المحتوى الرئيسي',

    'nav.brand': 'دار نور',
    'nav.services': 'الخدمات والأسعار',
    'nav.gallery': 'المعرض',
    'nav.reviews': 'آراء السيدات',
    'nav.visit': 'الموقع والساعات',
    'nav.book': 'احجزي واتساب',

    'hero.eyebrow': 'دار نور للتجميل للسيدات · فيلا ٤٢، جميرا ١، دبي',
    'hero.lead': 'نرتقي بجمال',
    'hero.noun0': 'إشراقتكِ.',
    'hero.noun1': 'شعركِ.',
    'hero.noun2': 'طقوسكِ.',
    'hero.sublead': 'ملاذ جمالي خاص بالسيدات ١٠٠٪ في فيلا هادئة على شارع جميرا — يجمع بين دقة التصفيف العالمي، أجنحة مخصصة لخصوصية المحجبات، وحسن الضيافة الإماراتية.',
    'hero.tab0': 'تصفيف الشعر',
    'hero.tab1': 'نضارة البشرة',
    'hero.tab2': 'الأظافر والسبا',
    'hero.ctaWa': 'احجزي موعدكِ عبر واتساب',
    'hero.ctaMenu': 'استعرضي الأسعار',
    'hero.ctaMaps': 'موقع الفيلا في جميرا',
    'hero.privacyNote': 'خصوصية تامة للسيدات ١٠٠٪ · فريق نسائي بالكامل · خدمة صف السيارات مجاناً',
    'hero.demoNote': 'نموذج عرض فاخر (V4) — صور وتفاصيل توضيحية.',

    'marquee.item1': 'دار نور للسيدات · جميرا ١، دبي',
    'marquee.item2': 'خصوصية تامة للسيدات ١٠٠٪ وأجنحة للمحجبات',
    'marquee.item3': 'تقييم ٤.٩ ★ من سيدات دبي',
    'marquee.item4': 'تصفيف كوتور · فيشل زجاجي · مانيكير روسي · حمام مغربي',
    'marquee.item5': 'خدمة صف السيارات أمام الفيلا',

    'proof.p1Num': '100%',
    'proof.p1Label': 'ملاذ خاص بالسيدات فقط مع أجنحة مغلقة للمحجبات',
    'proof.p2Num': '4.9',
    'proof.p2Label': 'متوسط تقييم الضيفات في جميرا والوصل ووسط دبي',
    'proof.p3Num': 'فيلا ٤٢',
    'proof.p3Label': 'شارع جميرا ١ · على بُعد ٤٠٠ م من ميركاتو مول',

    'services.kicker': '٠٢ · قائمة الطقوس والأسعار الشفافة',
    'services.title': 'طقوس جمالية مُتقنة بأسعار واضحة بالدرهم الإماراتي.',
    'services.lead': 'تشمل جميع المواعيد استشارة شخصية مع الخبيرة، ضيافة القهوة العربية أو شاي الورد العضوي، وإمكانية الحجز الفوري عبر واتساب بنقرة واحدة.',
    'filter.all': 'جميع الخدمات',
    'filter.hair': 'الشعر والبالياج',
    'filter.skin': 'البشرة والفيشل',
    'filter.nails': 'الأظافر والحمام المغربي',
    'filter.bridal': 'مجلس العروس',

    'srv.bookBtn': 'احجزي',
    'srv.1.name': 'سشوار كوتور الحريري وعطر العود للشعر',
    'srv.1.dur': '٤٥ دقيقة',
    'srv.1.desc': 'غسيل بمستخلص الكاميليا وتصفيف بالفرشاة لتموجات لامعة تدوم طويلاً مع لمسة بخور وعود خفيفة للشعر.',
    'srv.1.price': '240 درهم',

    'srv.2.name': 'بالياج مشرق متعدد الأبعاد ولمعة الكريستال',
    'srv.2.dur': '١٥٠ دقيقة',
    'srv.2.desc': 'تفتيح يدوي مخصص لدرجة البشرة مع تونر خالٍ من الأمونيا وعلاج بوند لحماية ألياف الشعر.',
    'srv.2.price': '980 درهم',

    'srv.3.name': 'علاج الكافيار والكيراتين النباتي لترميم الشعر',
    'srv.3.dur': '١٢٠ دقيقة',
    'srv.3.desc': 'تنعيم وترطيب عميق خالٍ من الفورمالديهايد يمنح الشعر انسيابية فائقة ومقاومة لرطوبة أجواء الخليج.',
    'srv.3.price': '1,150 درهم',

    'srv.4.name': 'فيشل هايدرا سكلبت لبشرة زجاجية نضرة',
    'srv.4.dur': '٧٥ دقيقة',
    'srv.4.desc': 'تنظيف مائي عميق للمسام مع تصريف لمفاوي لنحت الملامح وسيروم الببتيد وحمض الهيالورونيك النقي.',
    'srv.4.price': '680 درهم',

    'srv.5.name': 'طقس الورد الدمشقي ورقائق الذهب ٢٤ قيراط',
    'srv.5.dur': '٩٠ دقيقة',
    'srv.5.desc': 'علاج ملكي لشد البشرة وإشراقتها قبل المناسبات باستخدام خلاصة الورد البلدي وأقنعة الكولاجين الذهبية.',
    'srv.5.price': '920 درهم',

    'srv.6.name': 'مانيكير روسي BIAB وباديكير سبا متكامل',
    'srv.6.dur': '٩٠ دقيقة',
    'srv.6.desc': 'عناية دقيقة بالجلد المحيط بالأظافر مع تقوية جل BIAB بلون وردي طبيعي ومقشر أملاح البحر الميت للقدمين.',
    'srv.6.price': '390 درهم',

    'srv.7.name': 'الحمام المغربي الملكي بصابون الورد والعود',
    'srv.7.dur': '٩٠ دقيقة',
    'srv.7.desc': 'بخار دافئ في جناح رخامي خاص، تقشير بالكيس المغربي التقليدي، قناع الطين الأطلسي وترطيب بزيت الأرغان.',
    'srv.7.price': '750 درهم',

    'srv.8.name': 'جناح مجلس العروس الملكي الخاص (نصف يوم)',
    'srv.8.dur': '٢٤٠ دقيقة',
    'srv.8.desc': 'تخصيص الجناح الملكي بالكامل للعروس: تصفيف شعر كوتور، مكياج إشراقة مخملية، عناية بالأظافر وضيافة خاصة.',
    'srv.8.price': '3,800 درهم',

    'comp.title': 'تنسيق سريع للموعد عبر واتساب',
    'comp.note': 'اختاري الوقت والجناح المفضل ليتم تجهيز رسالة الحجز تلقائياً لمنسقة المواعيد.',
    'comp.dayLabel': 'اليوم:',
    'comp.day0': 'اليوم',
    'comp.day1': 'غداً',
    'comp.day2': 'نهاية الأسبوع',
    'comp.wingLabel': 'الجناح:',
    'comp.wing0': 'الصالة الرئيسية',
    'comp.wing1': 'جناح خاص للمحجبات',
    'comp.wing2': 'مجلس العروس',
    'comp.send': 'إرسال طلب الحجز عبر واتساب',

    'gallery.kicker': '٠٣ · جولة داخل ملاذ جميرا',
    'gallery.title': 'عمارة الحجر الجيري الدافئ والهدوء التام.',
    'gallery.prevAria': 'الصورة السابقة',
    'gallery.nextAria': 'الصورة التالية',
    'gal.1.title': 'ركن تصفيف الشعر والبالياج',
    'gal.1.sub': 'إضاءة طبيعية مدروسة لمطابقة درجات اللون بدقة · صورة توضيحية',
    'gal.2.title': 'بهو الفيلا وأقواس الترافرتين',
    'gal.2.sub': 'مرايا نحاسية مصقولة ومسافات واسعة تمنحكِ السكينة · صورة توضيحية',
    'gal.3.title': 'غرفة طقوس البشرة الهادئة',
    'gal.3.sub': 'أسرّة مبطنة بالكتان العضوي وعلاجات نباتية · صورة توضيحية',
    'gal.4.title': 'صالة الأظافر والضيافة',
    'gal.4.sub': 'مانيكير روسي مع إضاءة المشربية الدافئة · صورة توضيحية',
    'gal.5.title': 'جناح مجلس العروس الخاص',
    'gal.5.sub': 'مدخل مستقل وخصوصية مطلقة لتجهيزات الزفاف · صورة توضيحية',

    'reviews.kicker': '٠٤ · انطباعات الضيفات',
    'reviews.title': 'ثقة سيدات دبي في التفاصيل والخصوصية.',
    'rev.1.quote': '«أخيراً وجدت صالوناً في جميرا يحترم خصوصية المحجبات دون أي تنازل عن فخامة التصميم. الجناح الخاص هادئ جداً والبالياج خرج بلون طبيعي مذهل.»',
    'rev.1.name': 'عائشة م. · جميرا ١',
    'rev.1.ctx': 'بالياج متعدد الأبعاد · جناح خاص (نموذج توضيحي)',
    'rev.2.quote': '«المانيكير الروسي لديهم هو الأدق في دبي — يدوم أكثر من أربعة أسابيع بلمعة مثالية، مع ضيافة راقية وخدمة صف سيارات مريحة أمام الفيلا مباشرة.»',
    'rev.2.name': 'سارة ك. · الوصل، دبي',
    'rev.2.ctx': 'مانيكير روسي BIAB وباديكير سبا (نموذج توضيحي)',
    'rev.3.quote': '«حجزت جناح مجلس العروس ليوم زفافي؛ السكينة والإضاءة الدافئة واهتمام الفريق بكل تفصيلة جعلت الصباح ذكرى لا تُنسى.»',
    'rev.3.name': 'مريم السويدي · وسط مدينة دبي',
    'rev.3.ctx': 'جناح مجلس العروس الملكي (نموذج توضيحي)',

    'visit.watermark': 'جميرا',
    'visit.kicker': '٠٥ · الزيارة وساعات العمل',
    'visit.title': 'فيلا ٤٢، شارع جميرا ١، دبي.',
    'visit.lead': 'تقع دار نور على بُعد خطوات من شاطئ جميرا وميركاتو مول، مع فناء داخلي خاص لصف السيارات ومدخل حصري للسيدات فقط.',
    'visit.figCap': 'بهو دار نور الداخلي — تصميم توضيحي لمفهوم الصالون الفاخر (V4).',
    'visit.addressKey': 'عنوان الفيلا',
    'visit.addressVal': 'فيلا ٤٢، شارع جميرا، جميرا ١، دبي، الإمارات العربية المتحدة',
    'visit.landmarksKey': 'معالم قريبة ومواقف',
    'visit.landmarksVal': 'ميركاتو مول (~٤٠٠ م) · مسجد جميرا (~٨٥٠ م) · خدمة صف سيارات مجانية للسيدات',
    'visit.privacyKey': 'معيار الخصوصية',
    'visit.privacyVal': 'للسيدات فقط ١٠٠٪ · طاقم نسائي بالكامل · أجنحة مغلقة للمحجبات',
    'visit.tueSunKey': 'الثلاثاء – الأحد',
    'visit.friKey': 'الجمعة',
    'visit.monKey': 'الاثنين',
    'visit.monVal': '11:00 AM – 8:00 PM (حجوزات العرائس والطقوس الخاصة)',
    'visit.phoneKey': 'الحجز والواتساب',
    'visit.ctaWa': 'احجزي عبر واتساب',
    'visit.ctaCall': 'اتصلي بالمنسقة',
    'visit.ctaMaps': 'افتحي الموقع في خرائط جوجل ↗',

    'footer.wordmark': 'دار نور للسيدات',
    'footer.tagline': 'مفهوم معماري وجمالي فاخر لصالون سيدات في جميرا، دبي — الإصدار الرابع (V4).',
    'footer.discStrong': 'نموذج عرض تجريبي غير رسمي (V4 Luxury Concept Demo).',
    'footer.discSub': 'دار نور علامة تجارية توضيحية مستوحاة من أرقى صالونات جميرا في دبي؛ الأسعار والصور والآراء المعروضة مخصصة لأغراض استعراض التصميم والتجربة الرقمية.',
    'footer.hubLink': 'كل نماذج الأعمال ←',
    'footer.sourcesLink': 'المصادر والتوثيق ←',

    'sticky.wa': 'احجزي واتساب',
    'sticky.call': 'اتصال',
    'sticky.maps': 'الخريطة'
  };

  /* ---- State ---- */
  var currentLang = 'en';
  var selectedDayIdx = 1; // Tomorrow
  var selectedWingIdx = 0; // Main Villa
  var lenis = null;
  var marqueeTween = null;

  var DAY_LABELS = {
    en: ['Today', 'Tomorrow', 'This Weekend'],
    ar: ['اليوم', 'غداً', 'نهاية الأسبوع']
  };

  var WING_LABELS = {
    en: ['Main Sanctuary', 'Private Hijab Suite', 'Bridal Majlis Wing'],
    ar: ['الصالة الرئيسية', 'جناح خاص للمحجبات', 'مجلس العروس']
  };

  /* ---- Capture Original English Content ---- */
  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var originals = i18nNodes.map(function (el) {
    return el.textContent;
  });

  var ariaNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-aria]'));
  var origArias = ariaNodes.map(function (el) {
    return el.getAttribute('aria-label') || '';
  });

  var origTitle = document.title;
  var metaDescEl = document.querySelector('meta[name="description"]');
  var origMetaDesc = metaDescEl ? metaDescEl.getAttribute('content') : '';

  /* ---- Dynamic WhatsApp URL Builder ---- */
  function buildWaUrl(msg) {
    return 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
  }

  function refreshWhatsAppLinks() {
    var dayStr = DAY_LABELS[currentLang][selectedDayIdx];
    var wingStr = WING_LABELS[currentLang][selectedWingIdx];

    var generalMsg = currentLang === 'ar'
      ? 'مرحباً دار نور جميرا، أود حجز موعد للسيدات (' + dayStr + ' — ' + wingStr + ').'
      : 'Hello Maison Noor Jumeirah, I would like to book a ladies appointment (' + dayStr + ' — ' + wingStr + ').';

    document.querySelectorAll('[data-wa-general]').forEach(function (a) {
      a.setAttribute('href', buildWaUrl(generalMsg));
    });

    var composerCta = document.getElementById('composer-wa-cta');
    if (composerCta) {
      composerCta.setAttribute('href', buildWaUrl(generalMsg));
    }

    document.querySelectorAll('[data-wa-service]').forEach(function (a) {
      var row = a.closest('.service-row');
      if (!row) return;
      var nameEl = row.querySelector('.service-name');
      var priceEl = row.querySelector('.service-price');
      var sName = nameEl ? nameEl.textContent.trim() : '';
      var sPrice = priceEl ? priceEl.textContent.trim() : '';
      var srvMsg = currentLang === 'ar'
        ? 'مرحباً دار نور جميرا، أود حجز خدمة «' + sName + '» (' + sPrice + ') — الموعد المفضل: ' + dayStr + ' (' + wingStr + ').'
        : 'Hello Maison Noor Jumeirah, I would like to book "' + sName + '" (' + sPrice + ') — Preferred: ' + dayStr + ' (' + wingStr + ').';
      a.setAttribute('href', buildWaUrl(srvMsg));
    });
  }

  /* ---- Live Dubai (Asia/Dubai UTC+4) Sanctuary Hours Status ---- */
  function updateDubaiStatus() {
    var textEl = document.getElementById('dubai-status-text');
    var dotEl = document.getElementById('dubai-status-dot');
    if (!textEl || !dotEl) return;

    var hour = 12;
    var weekday = 'Wed';
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dubai',
        hour: 'numeric',
        hour12: false,
        weekday: 'short'
      }).formatToParts(new Date());
      parts.forEach(function (p) {
        if (p.type === 'hour') hour = parseInt(p.value, 10) % 24;
        if (p.type === 'weekday') weekday = p.value;
      });
    } catch (e) {
      hour = 12;
    }

    var isOpen = false;
    if (weekday === 'Fri') {
      isOpen = hour >= 14 && hour < 23;
    } else if (weekday === 'Mon') {
      isOpen = hour >= 11 && hour < 20;
    } else {
      isOpen = hour >= 10 && hour < 22;
    }

    dotEl.classList.toggle('is-closed', !isOpen);
    if (currentLang === 'ar') {
      textEl.textContent = isOpen
        ? 'مفتوح الآن في جميرا · ترحيب بالضيفات حسب توقيت دبي'
        : 'خارج الساعات الرسمية · استقبلي تأكيد الحجز الفوري عبر واتساب';
    } else {
      textEl.textContent = isOpen
        ? 'Open Now in Jumeirah · Welcoming Ladies (Dubai Time)'
        : 'Concierge Online · Instant Next-Day WhatsApp Confirmation';
    }
  }

  /* ---- Pattern 05: ARIA-Safe Word-Only Split Text (Preserves Arabic Cursive!) ---- */
  var splitTargets = Array.prototype.slice.call(document.querySelectorAll('[data-split-heading]'));

  function splitWordsAriaSafe(el, alreadyVisible) {
    if (reducedMotion) return [];
    var raw = (el.textContent || '').trim();
    if (!raw) return [];
    el.setAttribute('aria-label', raw);
    var words = raw.split(/\s+/);
    el.innerHTML = words.map(function (w) {
      var styleAttr = alreadyVisible ? ' style="transform:translate3d(0,0,0)"' : '';
      return '<span class="sw-mask" aria-hidden="true"><span class="sw-word"' + styleAttr + '>' + w + '</span></span>';
    }).join(' ');
    return el.querySelectorAll('.sw-word');
  }

  /* ---- Bilingual Zero-Jump Toggle ---- */
  var langBtn = document.getElementById('lang-toggle');
  var langLabel = langBtn ? langBtn.querySelector('.lang-label') : null;

  function applyLanguage(lang, preserveScroll) {
    var maxBefore = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var ratio = preserveScroll ? (window.scrollY || 0) / maxBefore : 0;

    currentLang = lang;
    if (lang === 'ar') {
      html.setAttribute('lang', 'ar');
      html.setAttribute('dir', 'rtl');
      document.title = AR['meta.title'];
      if (metaDescEl) metaDescEl.setAttribute('content', AR['meta.desc']);
      if (langBtn) {
        langBtn.setAttribute('aria-pressed', 'true');
        langBtn.setAttribute('aria-label', 'Switch language to English');
      }
      if (langLabel) langLabel.textContent = 'EN';

      i18nNodes.forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (AR[key]) el.textContent = AR[key];
      });
      ariaNodes.forEach(function (el) {
        var key = el.getAttribute('data-i18n-aria');
        if (AR[key]) el.setAttribute('aria-label', AR[key]);
      });
    } else {
      html.setAttribute('lang', 'en');
      html.setAttribute('dir', 'ltr');
      document.title = origTitle;
      if (metaDescEl) metaDescEl.setAttribute('content', origMetaDesc);
      if (langBtn) {
        langBtn.setAttribute('aria-pressed', 'false');
        langBtn.setAttribute('aria-label', 'Switch language to Arabic');
      }
      if (langLabel) langLabel.textContent = 'العربية';

      i18nNodes.forEach(function (el, idx) {
        el.textContent = originals[idx];
      });
      ariaNodes.forEach(function (el, idx) {
        el.setAttribute('aria-label', origArias[idx]);
      });
    }

    // Rebuild split-word wrappers cleanly without breaking Arabic ligatures
    if (!reducedMotion && window.gsap) {
      splitTargets.forEach(function (el) {
        if (el.dataset.wasSplit === '1') {
          splitWordsAriaSafe(el, true);
        }
      });
    }

    updateDubaiStatus();
    refreshWhatsAppLinks();

    if (preserveScroll) {
      window.requestAnimationFrame(function () {
        if (lenis && typeof lenis.resize === 'function') lenis.resize();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        var maxAfter = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo(0, Math.round(ratio * maxAfter));
      });
    }
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en', true);
    });
  }

  /* ---- Hero 3-State Noun + Full-Bleed Photo Stage ---- */
  var heroStage = document.querySelector('[data-swap-stage]');
  if (heroStage) {
    var swapTabs = Array.prototype.slice.call(heroStage.querySelectorAll('[data-swap-trigger]'));
    var swapTotal = parseInt(heroStage.getAttribute('data-swap-count') || '3', 10);
    var activeHeroIdx = 0;
    var heroTimer = null;

    function setHeroState(nextIdx) {
      activeHeroIdx = ((nextIdx % swapTotal) + swapTotal) % swapTotal;
      heroStage.setAttribute('data-active-index', String(activeHeroIdx));
      swapTabs.forEach(function (tab, i) {
        var active = i === activeHeroIdx;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    function stopHeroAuto() {
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
    }

    function startHeroAuto() {
      if (reducedMotion || heroTimer) return;
      heroTimer = window.setInterval(function () {
        setHeroState(activeHeroIdx + 1);
      }, 3800);
    }

    swapTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetIdx = parseInt(tab.getAttribute('data-swap-trigger') || '0', 10);
        setHeroState(targetIdx);
        stopHeroAuto();
      });
    });

    if (!reducedMotion) {
      heroStage.addEventListener('mouseenter', stopHeroAuto);
      heroStage.addEventListener('mouseleave', startHeroAuto);
      heroStage.addEventListener('focusin', stopHeroAuto);
      startHeroAuto();
    }
  }

  /* ---- Services Category Filter Tabs ---- */
  var filterTabs = Array.prototype.slice.call(document.querySelectorAll('[data-service-filter]'));
  var serviceRows = Array.prototype.slice.call(document.querySelectorAll('.service-row[data-cat]'));

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var cat = tab.getAttribute('data-service-filter') || 'all';
      filterTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      serviceRows.forEach(function (row) {
        var match = cat === 'all' || row.getAttribute('data-cat') === cat;
        row.hidden = !match;
      });
      if (lenis && typeof lenis.resize === 'function') lenis.resize();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* ---- Quick Concierge Appointment Composer Chips ---- */
  document.querySelectorAll('[data-composer-day]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      selectedDayIdx = parseInt(chip.getAttribute('data-composer-day') || '0', 10);
      document.querySelectorAll('[data-composer-day]').forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-selected', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      refreshWhatsAppLinks();
    });
  });

  document.querySelectorAll('[data-composer-wing]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      selectedWingIdx = parseInt(chip.getAttribute('data-composer-wing') || '0', 10);
      document.querySelectorAll('[data-composer-wing]').forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-selected', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      refreshWhatsAppLinks();
    });
  });

  /* ---- Gallery Prev / Next Buttons (Accessible Keyboard & Mobile Navigation) ---- */
  var galleryTrack = document.querySelector('.h-gallery-track');
  var prevBtn = document.getElementById('gallery-prev');
  var nextBtn = document.getElementById('gallery-next');

  function stepGallery(dirSign) {
    if (!galleryTrack) return;
    var rtlFactor = html.getAttribute('dir') === 'rtl' ? -1 : 1;
    var stepPx = Math.min(window.innerWidth * 0.78, 480);
    galleryTrack.scrollBy({ left: dirSign * rtlFactor * stepPx, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { stepGallery(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { stepGallery(1); });

  /* ---- Boot Base State ---- */
  updateDubaiStatus();
  refreshWhatsAppLinks();
  if (window.location.search.indexOf('lang=ar') !== -1) {
    applyLanguage('ar', false);
  }

  /* ---- Preloader Failsafe Cleanup ---- */
  var preloader = document.querySelector('.v4-preloader');
  function dismissPreloader() {
    html.classList.remove('v4-intro-active');
    if (preloader && preloader.parentNode) {
      preloader.parentNode.removeChild(preloader);
    }
    try {
      window.sessionStorage.setItem('v4_salon_intro_seen', '1');
    } catch (e) { /* private mode safe */ }
  }

  var seenIntro = false;
  try {
    seenIntro = window.sessionStorage.getItem('v4_salon_intro_seen') === '1';
  } catch (e) {
    seenIntro = false;
  }

  if (reducedMotion || seenIntro) {
    dismissPreloader();
  } else {
    html.classList.add('v4-intro-active');
    window.setTimeout(dismissPreloader, 1450); // hard watchdog
  }

  /* ---- Shared Vanilla Fallbacks (Reveals, Progress Bar, Sticky Bar, Theme Shift) ---- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    reveals.forEach(function (el) { revealIO.observe(el); });
  }

  var stickyBar = document.getElementById('mobile-sticky-bar');
  var progressBar = document.querySelector('.scroll-progress-bar');
  var chapterBadge = document.getElementById('nav-chapter-num');
  var chapters = Array.prototype.slice.call(document.querySelectorAll('[data-chapter]'));
  var gallerySection = document.getElementById('gallery');

  function syncScrollUI() {
    var sy = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || 1;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    var prog = Math.min(1, Math.max(0, sy / maxScroll));

    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + prog.toFixed(4) + ')';
    }

    if (stickyBar) {
      stickyBar.classList.toggle('is-visible', sy > vh * 0.62);
    }

    // Live 01 / 05 chapter counter
    if (chapterBadge && chapters.length) {
      var activeNum = '01';
      var mid = vh * 0.48;
      for (var i = 0; i < chapters.length; i++) {
        var rect = chapters[i].getBoundingClientRect();
        if (rect.top <= mid) {
          activeNum = chapters[i].getAttribute('data-chapter') || '01';
        }
      }
      chapterBadge.textContent = activeNum + ' / 0' + chapters.length;
    }

    // Fallback theme shift when ScrollTrigger is not loaded
    if (!window.ScrollTrigger && gallerySection) {
      var gr = gallerySection.getBoundingClientRect();
      var inDark = gr.top < vh * 0.52 && gr.bottom > vh * 0.38;
      body.setAttribute('data-theme', inDark ? 'dark' : 'light');
    }
  }

  window.addEventListener('scroll', syncScrollUI, { passive: true });
  window.addEventListener('resize', syncScrollUI, { passive: true });
  syncScrollUI();

  /* ---- Enhanced V4 GSAP + ScrollTrigger + Lenis Choreography ---- */
  function initGsapV4() {
    if (reducedMotion || !window.gsap || !window.ScrollTrigger) {
      dismissPreloader();
      return;
    }

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    html.classList.add('v4-gsap-active');

    /* Pattern 02: Lenis Smooth Scroll (syncTouch: false mandatory for iOS/WhatsApp WebView) */
    if (window.Lenis) {
      lenis = new window.Lenis({
        duration: 1.05,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.0
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);

      document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
          var id = anchor.getAttribute('href');
          if (!id || id === '#') return;
          var target = document.querySelector(id);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -76 });
          }
        });
      });
    }

    /* Pattern 01: Fast Preloader -> Hero Handoff */
    if (!seenIntro && preloader && preloader.parentNode) {
      var introTl = gsap.timeline({
        onComplete: function () {
          dismissPreloader();
          ScrollTrigger.refresh();
        }
      });
      introTl
        .to('.preloader-bar', { scaleX: 1, duration: 0.48, ease: 'power2.inOut' })
        .to('.v4-preloader', { clipPath: 'inset(0 0 100% 0)', duration: 0.56, ease: 'expo.inOut' }, '-=0.06')
        .fromTo('.nixtio-hero .swap-photo[data-idx="0"]', { scale: 1.1 }, { scale: 1.0, duration: 1.05, ease: 'power3.out' }, '-=0.45');
    }

    /* Pattern 05: ARIA-Safe Split Word Headings */
    splitTargets.forEach(function (heading) {
      var words = splitWordsAriaSafe(heading, false);
      heading.dataset.wasSplit = '1';
      if (words.length) {
        gsap.fromTo(
          words,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.78,
            stagger: 0.032,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 86%',
              once: true
            }
          }
        );
      }
    });

    /* Pattern 08: Smooth Light -> Dark -> Light Theme Shift on Gallery */
    if (gallerySection) {
      ScrollTrigger.create({
        trigger: gallerySection,
        start: 'top 55%',
        end: 'bottom 42%',
        onToggle: function (self) {
          body.setAttribute('data-theme', self.isActive ? 'dark' : 'light');
        }
      });
    }

    /* Pattern 09: Velocity-Reactive Marquee (Paused Offscreen) */
    var marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
      marqueeTween = gsap.to(marqueeTrack, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1
      });

      ScrollTrigger.create({
        trigger: '.velocity-marquee',
        start: 'top bottom',
        end: 'bottom top',
        onEnter: function () { marqueeTween.play(); },
        onEnterBack: function () { marqueeTween.play(); },
        onLeave: function () { marqueeTween.pause(); },
        onLeaveBack: function () { marqueeTween.pause(); },
        onUpdate: function (self) {
          var v = self.getVelocity();
          var maxBoost = window.innerWidth < 768 ? 1.8 : 2.8;
          var boost = gsap.utils.clamp(-maxBoost, maxBoost, v / 950);
          var dir = v < -60 ? -1 : 1;
          gsap.to(marqueeTween, {
            timeScale: dir + boost,
            duration: 0.2,
            overwrite: true,
            onComplete: function () {
              gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, ease: 'power2.out' });
            }
          });
        }
      });
    }

    /* Pattern 06: Subtle Architectural Watermark Parallax */
    var watermark = document.querySelector('.parallax-watermark');
    if (watermark) {
      gsap.fromTo(
        watermark,
        { yPercent: -12 },
        {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '#visit',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    /* Pattern 03 & 13: Desktop Horizontal Pinned Gallery Vitrine (Native Touch Snap on Mobile) */
    var mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', function () {
      if (!galleryTrack || !gallerySection) return;
      var viewport = gallerySection.querySelector('.gallery-viewport');
      var getTravel = function () {
        return Math.max(0, galleryTrack.scrollWidth - (viewport ? viewport.clientWidth : window.innerWidth));
      };

      gsap.to(galleryTrack, {
        x: function () {
          return html.getAttribute('dir') === 'rtl' ? getTravel() : -getTravel();
        },
        ease: 'none',
        scrollTrigger: {
          trigger: gallerySection,
          start: 'top top',
          end: function () { return '+=' + Math.round(getTravel() * 0.95); },
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    });

    /* Pattern 07, 10, 14: Desktop Custom Cursor + Magnetic CTAs + 3D Photo Tilt */
    if (finePointer) {
      var cursorRoot = document.querySelector('.custom-cursor');
      var cursorDot = document.querySelector('.cursor-dot');
      var cursorRing = document.querySelector('.cursor-ring');
      var cursorLabel = document.querySelector('.cursor-label');

      if (cursorRoot && cursorDot && cursorRing && cursorLabel) {
        var xDot = gsap.quickSetter(cursorDot, 'x', 'px');
        var yDot = gsap.quickSetter(cursorDot, 'y', 'px');
        var xRing = gsap.quickTo(cursorRing, 'x', { duration: 0.26, ease: 'power3.out' });
        var yRing = gsap.quickTo(cursorRing, 'y', { duration: 0.26, ease: 'power3.out' });

        window.addEventListener('pointermove', function (e) {
          xDot(e.clientX);
          yDot(e.clientY);
          xRing(e.clientX);
          yRing(e.clientY);
        }, { passive: true });

        document.querySelectorAll('[data-cursor-en]').forEach(function (target) {
          target.addEventListener('pointerenter', function () {
            var txt = currentLang === 'ar'
              ? (target.getAttribute('data-cursor-ar') || '')
              : (target.getAttribute('data-cursor-en') || '');
            cursorLabel.textContent = txt;
            cursorRoot.classList.add('is-expanded');
          });
          target.addEventListener('pointerleave', function () {
            cursorRoot.classList.remove('is-expanded');
          });
        });
      }

      /* Magnetic Pills */
      document.querySelectorAll('[data-magnetic]').forEach(function (btn) {
        var xTo = gsap.quickTo(btn, 'x', { duration: 0.32, ease: 'power3.out' });
        var yTo = gsap.quickTo(btn, 'y', { duration: 0.32, ease: 'power3.out' });
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          var dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
          var dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
          xTo(gsap.utils.clamp(-9, 9, dx));
          yTo(gsap.utils.clamp(-6, 6, dy));
        });
        btn.addEventListener('pointerleave', function () {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.55)' });
        });
      });

      /* Gentle 3D Editorial Plate Tilt */
      document.querySelectorAll('.plate-frame').forEach(function (frame) {
        var rx = gsap.quickTo(frame, 'rotationX', { duration: 0.42, ease: 'power3.out' });
        var ry = gsap.quickTo(frame, 'rotationY', { duration: 0.42, ease: 'power3.out' });
        frame.addEventListener('pointermove', function (e) {
          var r = frame.getBoundingClientRect();
          var nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          var ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          ry(nx * 7);
          rx(-ny * 7);
        });
        frame.addEventListener('pointerleave', function () {
          rx(0);
          ry(0);
        });
      });
    }
  }

  if (document.readyState === 'complete') {
    initGsapV4();
  } else {
    window.addEventListener('load', initGsapV4, { once: true });
  }
})();
