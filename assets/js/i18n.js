/* ============================================================
   i18n.js — V3 Full EN/AR + RTL toggle across all 4 pages
   Covers 115/115 unique data-i18n keys cleanly while keeping
   nested <a> links and dir="ltr" numbers/coordinates intact.
   ============================================================ */
(function () {
  var dict = {
    ar: {
      // Shared CTAs
      'cta.call': 'اتصل',
      'cta.callNow': 'اتصل الآن',
      'cta.callWorkshop': 'اتصل بالورشة',
      'cta.callCafeteria': 'اتصل بالكافتيريا',
      'cta.whatsapp': 'واتساب',
      'cta.directions': 'الاتجاهات',
      'cta.mapsShort': 'الخريطة',
      'cta.openMaps': 'افتح في خرائط جوجل ←',

      // Shared Labels & Days
      'common.addressLabel': 'العنوان',
      'common.allDemos': 'كل النماذج',
      'common.closed': 'مغلق',
      'common.footerSub': 'بيانات عامة موثقة فقط. جميع الصور الـ 4 توضيحية من Pexels وليست للمقر الفعلي.',
      'common.heroIllustrative': 'صور توضيحية مرخصة عبر Pexels — وليست للمقر الفعلي.',
      'common.landmarksLabel': 'معالم قريبة (2GIS)',
      'common.phoneLabel': 'الهاتف والواتساب',
      'common.photoPrefix': 'صورة توضيحية · المصدر:',
      'common.ratingLabel': 'التقييم العام',
      'common.sourcesLink': 'المصادر الموثقة وحقوق الصور ←',
      'common.sourcesShort': 'المصادر',

      'day.fri': 'الجمعة',
      'day.satThu': 'السبت – الخميس',

      // Hub
      'hub.brand': 'نماذج أعمال الإمارات',
      'hub.srTitle': 'ثلاثة نماذج تجريبية غير رسمية لأنشطة حقيقية في الإمارات',
      'hub.r1Meta': '01 · الكرامة، دبي · صالون رجالي',
      'hub.r1Name': 'ستايلز بلانت للرجال',
      'hub.r1Proof': '4.7 · 85 تقييماً ←',
      'hub.r2Meta': '02 · الدراري، الشارقة · ورشة صيانة سيارات',
      'hub.r2Name': 'ايمكس لخدمة السيارات',
      'hub.r2Proof': 'تأسست 2020 · 4.3 ←',
      'hub.r3Meta': '03 · السطوة، دبي · كافتيريا 24 ساعة',
      'hub.r3NameMain': 'صقر السطوة',
      'hub.r3NameItalic': 'كافتيريا',
      'hub.r3Proof': 'مفتوح 24 ساعة · منذ 2010 ←',
      'hub.disclaimer': 'نماذج تجريبية غير رسمية — وليست المواقع الرسمية. جميع الصور توضيحية مرخصة من Pexels.',

      // World 1: Styles Plant Gents Salon (PROUD + Nixtio)
      'salon.shortName': 'ستايلز بلانت',
      'salon.eyebrow': 'صالون ستايلز بلانت للرجال · الكرامة، دبي',
      'salon.heroLead': 'نُتقن تفاصيل',
      'salon.noun0': 'قصّتك.',
      'salon.noun1': 'لحيتك.',
      'salon.noun2': 'إطلالتك.',
      'salon.tab0': 'القَصّة',
      'salon.tab1': 'اللحية',
      'salon.tab2': 'الإطلالة',
      'salon.callNow': 'اتصل ‎+971 50 503 6369',
      'salon.proofRating': 'من 5 عبر 85 تقييماً عاماً',
      'salon.proofDays': '7 أيام',
      'salon.proofHours': '10 ص–11 م · الجمعة 3 م–12 ص',
      'salon.proofMall': 'مركز العطار للتسوق، شارع الكويت',
      'salon.aboutKicker': 'الموقع والساعات',
      'salon.aboutTitle': 'بهدوء داخل مركز العطار للتسوق في الكرامة.',
      'salon.aboutP1': 'يقع صالون ستايلز بلانت للرجال في شقة 226 بالقرب من مركز الكرامة في شارع الكويت، بر دبي. وتُظهر خرائط 2GIS قربه بنحو 350 م من حديقة الكرامة و600 م من تسهيل.',
      'salon.aboutP2': 'لا يتوفر موقع رسمي أو قائمة أسعار أو بوابة حجز منشورة عبر الإنترنت. اتصل أو أرسل رسالة واتساب للرقم الموثق مباشرة لتأكيد الخدمات والأسعار والتوفر.',
      'salon.ledgerKicker': 'بيانات موثقة',
      'salon.ledgerTitle': 'الزيارة والتواصل',
      'salon.fullAddress': 'شقة 226، مركز العطار للتسوق، بالقرب من مركز الكرامة، شارع الكويت، الكرامة، دبي، الإمارات',
      'salon.landmarks': 'حديقة الكرامة (~350 م) · تسهيل (~600 م)',
      'salon.servicesKey': 'الخدمات والأسعار',
      'salon.servicesNote': 'غير منشورة عبر الإنترنت — يرجى الاتصال أو المراسلة عبر واتساب لتأكيد القائمة والأسعار الحالية.',
      'salon.disclaimer': 'نموذج تجريبي غير رسمي — وليس الموقع الرسمي لصالون Styles Plant Gents Salon.',

      // World 2: IMEX Car Service (Trionn)
      'ws.shortName': 'ايمكس',
      'ws.eyebrow': 'ايمكس لخدمة السيارات · الدراري، الشارقة',
      'ws.heroLead': 'نُصلح لك',
      'ws.noun0': 'المحرك.',
      'ws.noun1': 'المكابح.',
      'ws.noun2': 'المكيّف.',
      'ws.tab0': 'المحرك',
      'ws.tab1': 'المكابح',
      'ws.tab2': 'المكيّف',
      'ws.callNow': 'اتصل ‎+971 50 255 2263',
      'ws.marquee': 'الشارقة · تأسست 2020 · 4.3 / 5 (84 تقييماً) · السبت–الخميس 9 ص–1 م و4–9 م · الجمعة مغلق · طريق المدينة الجامعية',
      'ws.storyKicker': 'قصة موثقة · الشارقة',
      'ws.storyTitle': 'تأسست عام 2020 على يد هدى محمد المطروشي.',
      'ws.storyP1': 'وفق تقارير صحيفتي The National وDubiCars، تأسست ورشة ايمكس لخدمة السيارات في الشارقة عام 2020 على يد هدى محمد المطروشي — أول إماراتية تمتلك وتدير ورشة صيانة سيارات في الشارقة.',
      'ws.storyP2': 'لا يتوفر موقع رسمي أو قائمة أسعار أو كتالوج خدمات منشور على الإنترنت. اتصل أو راسل عبر واتساب مباشرة لتأكيد مواعيد الفحص والأسعار وأوقات الاستلام بين الفترتين.',
      'ws.srcNational': 'تقرير The National ←',
      'ws.srcDubiCars': 'تقرير DubiCars ←',
      'ws.ledgerKicker': 'بيانات موثقة',
      'ws.ledgerTitle': 'الزيارة والتواصل',
      'ws.nameKey': 'اسم الورشة',
      'ws.fullAddress': '18/1، شارع 60، الدراري التجارية، طريق المدينة الجامعية، الشارقة، الإمارات',
      'ws.coordsKey': 'إحداثيات الموقع (2GIS)',
      'ws.ratingFull': '4.3 / 5 عبر 84 تقييماً عاماً',
      'ws.servicesKey': 'الخدمات والأسعار',
      'ws.servicesNote': 'قائمة الخدمات والعلامات التجارية المدعومة والضمان والسحب والأسعار غير منشورة عبر الإنترنت — تواصل مباشرة للتأكيد.',
      'ws.disclaimer': 'نموذج تجريبي غير رسمي — وليس الموقع الرسمي لورشة IMEX Car Service.',

      // World 3: Satwa Falcon Cafeteria (Gabriel Morais)
      'rest.shortName': 'صقر السطوة',
      'rest.pillArea': 'السطوة، دبي',
      'rest.pillSince': 'منذ 2010',
      'rest.pillHours': 'مفتوح 24 ساعة',
      'rest.heroLead': 'مفتوح عندما تكون السطوة',
      'rest.noun0': 'جائعة.',
      'rest.noun1': 'ساهرة.',
      'rest.noun2': 'في بيتها.',
      'rest.tab0': 'جائعة',
      'rest.tab1': 'ساهرة',
      'rest.tab2': 'في بيتها',
      'rest.callNow': 'اتصل ‎+971 4 321 3126',
      'rest.landlineOnlyShort': 'خط أرضي مباشر فقط — لا يوجد رقم واتساب موثق لعنوان 79 شارع 308.',
      'rest.storyKicker': 'السطوة · منذ 2010',
      'rest.storyTitle1': 'مفتوحة دائماً في',
      'rest.storyTitle2': 'شارع 308.',
      'rest.storyP1': 'وفق دليل the HUNTR لأفضل أماكن الكرك في دبي، افتتحت كافتيريا صقر السطوة في دبي عام 2010. وتؤكد الأدلة العامة (2GIS وRestoSora وGulfEats وWanderlog) العمل على مدار 24 ساعة يومياً في 79 شارع 308 بالقرب من شارع البدع وحديقة السطوة.',
      'rest.storyP2': 'لا توجد قائمة طعام أو أسعار أو رسوم توصيل منشورة على موقع رسمي مستقل — وتعرض النطاقات الفرعية الخارجية أرقام فروع مختلفة. اتصل بالخط الأرضي الموثق مباشرة قبل الزيارة.',
      'rest.ledgerKicker': 'بيانات موثقة',
      'rest.ledgerTitle': 'الزيارة والتواصل',
      'rest.fullAddress': '79 شارع 308 (بالقرب من شارع البدع وحديقة السطوة)، السطوة، دبي، الإمارات',
      'rest.hoursKey': 'ساعات العمل',
      'rest.hoursVal': 'الاثنين – الأحد · مفتوح 24 ساعة يومياً',
      'rest.ratingFull': '4.1 / 5 عبر 1,628 تقييماً عاماً (Google Place Info)',
      'rest.phoneLabel': 'الخط الأرضي المباشر',
      'rest.waKey': 'حالة الواتساب',
      'rest.waOmitted': 'محذوف — الخط الأرضي لدبي (+971 4 321 3126) فقط هو الموثق علناً لعنوان 79 شارع 308.',
      'rest.menuKey': 'القائمة والأسعار',
      'rest.menuNote': 'محذوفة — لا تتوفر قائمة رسمية مستقلة أو أسعار أو شروط توصيل أو معلومات مقاعد أو مواقف موثقة عبر الإنترنت.',
      'rest.disclaimer': 'نموذج تجريبي غير رسمي — وليس الموقع الرسمي لكافتيريا Satwa Falcon Cafeteria.'
    }
  };

  var btn = document.getElementById('lang-toggle');
  if (!btn) return;

  var label = btn.querySelector('.lang-label');
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var originals = nodes.map(function (el) {
    return el.textContent;
  });

  var current = 'en';

  function applyLang(lang) {
    var html = document.documentElement;
    current = lang;
    if (lang === 'ar') {
      html.setAttribute('lang', 'ar');
      html.setAttribute('dir', 'rtl');
      btn.setAttribute('aria-pressed', 'true');
      btn.setAttribute('aria-label', 'Switch language to English');
      if (label) label.textContent = 'EN';
      nodes.forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (dict.ar[key]) el.textContent = dict.ar[key];
      });
    } else {
      html.setAttribute('lang', 'en');
      html.setAttribute('dir', 'ltr');
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Switch language to Arabic');
      if (label) label.textContent = 'العربية';
      nodes.forEach(function (el, i) {
        el.textContent = originals[i];
      });
    }
  }

  btn.addEventListener('click', function () {
    applyLang(current === 'en' ? 'ar' : 'en');
  });
})();
