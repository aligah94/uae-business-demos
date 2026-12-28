/* ============================================================
   i18n.js — Full EN/AR + RTL toggle across all 4 v2 pages
   Only elements carrying data-i18n are swapped; nested <a> links
   and dir="ltr" phone numbers/coordinates stay intact.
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
      'cta.openMaps': 'افتح في خرائط جوجل',

      // Shared Labels & Days
      'common.addressLabel': 'الموقع',
      'common.allDemos': 'كل العوالم الثلاثة',
      'common.closed': 'مغلق',
      'common.disclosureEyebrow': 'الشفافية وإفصاح الصور',
      'common.footerSub': 'مبني حصرياً من بيانات عامة موثقة مع صور توضيحية مُفصح عنها.',
      'common.heroIllustrative': 'صورة توضيحية مرخصة عبر Pexels — وليست للمقر الفعلي.',
      'common.hoursNote': 'تعكس الساعات الأدلة العامة وقد تتغير في العطلات الرسمية. يرجى الاتصال للتأكيد.',
      'common.open24': 'مفتوح 24 ساعة',
      'common.phoneLabel': 'الهاتف والواتساب',
      'common.photoPrefix': 'صورة توضيحية · المصدر:',
      'common.ratingLabel': 'التقييم العام',
      'common.sourcesLink': 'عرض المصادر الموثقة وحقوق الصور ←',
      'common.sourcesShort': 'المصادر',
      'common.weeklyHours': 'ساعات العمل الأسبوعية الموثقة',

      'day.mon': 'الاثنين',
      'day.tue': 'الثلاثاء',
      'day.wed': 'الأربعاء',
      'day.thu': 'الخميس',
      'day.fri': 'الجمعة',
      'day.sat': 'السبت',
      'day.sun': 'الأحد',
      'day.satThu': 'السبت – الخميس',

      // Showcase Index
      'idx.brand': 'معرض نماذج الإمارات',
      'idx.kicker': 'إعادة تصميم v2 · أبحاث أواخر 2026 · بيانات إماراتية حقيقية فقط',
      'idx.title': 'ثلاثة أنشطة. ثلاثة عوالم مختلفة.',
      'idx.lead': 'كل نموذج تجريبي غير رسمي يستخدم خطاً مستقلاً، وخامة زجاج بصري مختلفة، ولوحة ألوان وحركة تمرير مصممة خصيصاً له — دون أي أسعار أو خدمات أو قوائم أو تقييمات مختلقة.',
      'idx.w1Badge': '01 · الزجاج السائل',
      'idx.w1Name': 'ستايلز بلانت للرجال',
      'idx.w1Meta': 'الكرامة، دبي · معرض مثبت بالتمرير، زجاج شامبين سائل وشبكة بينتو متداخلة.',
      'idx.w2Badge': '02 · لوحة قياس',
      'idx.w2Name': 'ايمكس لخدمة السيارات',
      'idx.w2Meta': 'الدراري، الشارقة · واجهة بعدسة متمددة، قصة التأسيس، شريط تمرير أفقي ومخطط الفترتين.',
      'idx.w3Badge': '03 · ملصق 24 ساعة',
      'idx.w3Name': 'كافتيريا صقر السطوة',
      'idx.w3Meta': 'السطوة، دبي · شريط إخباري متحرك، بطاقات متراكبة وخاتمة فاتحة. خط أرضي فقط.',
      'idx.explore': 'استكشف العالم ←',
      'idx.auditNote': 'جميع الصور الـ 12 مرخصة وتوضيحية من Pexels (صفر صور للمقرات الفعلية). كل معلومة مرتبطة بمصدر عام موثق.',
      'idx.disclaimer': 'نماذج تجريبية غير رسمية لتقييم الجودة قبل التواصل. غير تابعة لأي من الأنشطة المذكورة.',

      // World 1: Styles Plant Gents Salon
      'salon.shortName': 'ستايلز بلانت',
      'salon.eyebrow': 'صالون رجالي · الكرامة، دبي',
      'salon.titleLine1': 'ستايلز بلانت',
      'salon.titleLine2': 'صالون رجالي',
      'salon.reviewsShort': '85 تقييماً',
      'salon.hoursPill': '10 ص–11 م · الجمعة 3 م–12 ص',
      'salon.heroAddress': 'شقة 226، مركز العطار للتسوق، شارع الكويت — بالقرب من مركز الكرامة، دبي.',
      'salon.callNow': 'اتصل ‎+971 50 503 6369',
      'salon.marquee': 'الكرامة، دبي · مركز العطار للتسوق · شارع الكويت · 4.7 / 5 (85 تقييماً) · مفتوح 7 أيام · ساعات مسائية متأخرة',
      'salon.stageTag': 'معرض موثق',
      'salon.ch1Num': '01 · الموقع',
      'salon.ch1Title': 'داخل مركز العطار للتسوق في شارع الكويت.',
      'salon.ch1Copy': 'شقة 226 بالقرب من مركز الكرامة في منطقة الكرامة، بر دبي. تشير خرائط 2GIS إلى قربه بنحو 350 م من حديقة الكرامة و600 م من تسهيل.',
      'salon.ch2Num': '02 · ساعات مسائية',
      'salon.ch2Title': 'مفتوح سبعة أيام أسبوعياً حتى وقت متأخر.',
      'salon.ch2Copy': 'تؤكد الأدلة العامة العمل يومياً من 10:00 صباحاً حتى 11:00 مساءً من السبت إلى الخميس، ومن 3:00 مساءً حتى 12:00 منتصف الليل يوم الجمعة.',
      'salon.ch3Num': '03 · تواصل مباشر',
      'salon.ch3Title': 'اتصل أو راسل عبر واتساب قبل الزيارة.',
      'salon.ch3Copy': 'لا توجد قائمة خدمات أو أسعار أو بوابة حجز رسمية منشورة عبر الإنترنت. تواصل مباشرة عبر الرقم الموثق لتأكيد الخدمات والأسعار والتوفر.',
      'salon.bentoEyebrow': 'البيانات الموثقة',
      'salon.bentoTitle1': 'كل حقيقة.',
      'salon.bentoTitle2': 'دون أي تخمين.',
      'salon.ratingFull': 'من 5 عبر 85 تقييماً عاماً',
      'salon.addrMain': 'شقة 226، مركز العطار للتسوق',
      'salon.addrDetail': 'بالقرب من مركز الكرامة، شارع الكويت، الكرامة، دبي، الإمارات',
      'salon.landmarks': 'حديقة الكرامة (~350 م) · تسهيل (~600 م)',
      'salon.omittedNote': 'تم حذف التفاصيل غير الموثقة — مثل قائمة الخدمات والأسعار وأسماء الحلاقين وسنة التأسيس والمواقف والشهادات. جميع الصور الـ 4 توضيحية من Pexels وليست للمقر الفعلي.',
      'salon.disclaimer': 'نموذج تجريبي غير رسمي — وليس الموقع الرسمي لصالون Styles Plant Gents Salon.',

      // World 2: IMEX Car Service
      'ws.shortName': 'ايمكس للسيارات',
      'ws.eyebrow': 'ورشة صيانة سيارات · الشارقة',
      'ws.titleLine1': 'ايمكس',
      'ws.titleLine2': 'لخدمة السيارات',
      'ws.heroSub': 'IMEX Car Service · 18/1، شارع 60، الدراري التجارية، طريق المدينة الجامعية، الشارقة.',
      'ws.reviewsLabel': 'التقييمات',
      'ws.friLabel': 'الجمعة',
      'ws.callNow': 'اتصل ‎+971 50 255 2263',
      'ws.heritageKicker': 'محطة موثقة · الشارقة',
      'ws.heritageTitle': 'تأسست عام 2020 على يد هدى محمد المطروشي.',
      'ws.heritageP1': 'وفق تقارير صحيفتي The National وDubiCars، تأسست ورشة ايمكس لخدمة السيارات في الشارقة عام 2020 على يد هدى محمد المطروشي — أول إماراتية تمتلك وتدير ورشة صيانة سيارات في الشارقة.',
      'ws.heritageP2': 'لا يتوفر موقع رسمي أو قائمة أسعار أو كتالوج خدمات منشور على الإنترنت. اتصل أو أرسل رسالة واتساب مباشرة لتأكيد مواعيد الفحص بين الفترتين.',
      'ws.srcNational': 'اقرأ تقرير The National ←',
      'ws.srcDubiCars': 'اقرأ تقرير DubiCars ←',
      'ws.reelKicker': 'صور مرجعية توضيحية للورشة',
      'ws.reelTitle': 'معرض بصري مرجعي',
      'ws.reelHint': 'اسحب جانبياً على الجوال · يتفاعل مع التمرير على سطح المكتب',
      'ws.shiftKicker': 'جدول الفترتين · السبت–الخميس',
      'ws.shiftDesc': 'تنقسم ساعات العمل اليومية إلى فترة صباحية ومسائية. استراحة منتصف اليوم من 13:00 إلى 16:00. مغلق كل جمعة.',
      'ws.breakShort': 'استراحة',
      'ws.ratingFull': 'من 5 عبر 84 تقييماً عاماً',
      'ws.addrMain': '18/1، شارع 60، الدراري التجارية',
      'ws.addrDetail': 'طريق المدينة الجامعية، الشارقة، الإمارات',
      'ws.omittedNote': 'تم حذف التفاصيل غير الموثقة — مثل الأسعار وقائمة الخدمات والعلامات التجارية المدعومة والضمان والسحب وعدد المنصات والموظفين عدا المؤسِّسة والشهادات. جميع الصور الـ 4 توضيحية من Pexels وليست للمقر الفعلي.',
      'ws.disclaimer': 'نموذج تجريبي غير رسمي — وليس الموقع الرسمي لورشة IMEX Car Service.',

      // World 3: Satwa Falcon Cafeteria
      'rest.shortName': 'صقر السطوة',
      'rest.sinceChip': 'منذ 2010 · السطوة',
      'rest.reviewsShort': '1,628 تقييماً',
      'rest.titleLine1': 'كافتيريا',
      'rest.titleLine2': 'صقر السطوة',
      'rest.heroAddr': '79 شارع 308 (بالقرب من شارع البدع وحديقة السطوة)، السطوة، دبي — مفتوح 24 ساعة يومياً.',
      'rest.callNow': 'اتصل ‎+971 4 321 3126',
      'rest.landlineOnlyShort': 'خط أرضي مباشر فقط — لا يوجد رقم واتساب موثق لعنوان 79 شارع 308.',
      'rest.marquee': 'مفتوح 24 ساعة · السطوة · منذ 2010 · 1,628 تقييماً · 79 شارع 308 · خط أرضي فقط',
      'rest.deckEyebrow': 'مرّر لتتصفح القصة',
      'rest.deckTitle': 'مفتوحة دائماً في السطوة.',
      'rest.card1Title': 'منذ عام 2010',
      'rest.card1Copy': 'وفق دليل the HUNTR لأفضل أماكن الكرك في دبي، افتتحت كافتيريا صقر السطوة عام 2010 لتصبح محطة حي معروفة بـ 1,628 تقييماً عاماً (4.1 / 5).',
      'rest.card2Title': 'مفتوح 24 ساعة يومياً',
      'rest.card2Copy': 'تؤكد عدة أدلة عامة (2GIS وRestoSora وGulfEats) العمل على مدار الساعة طوال أيام الأسبوع في 79 شارع 308 بالقرب من شارع البدع وحديقة السطوة.',
      'rest.card3Title': 'اتصال مباشر — خط أرضي فقط',
      'rest.card3Copy': 'لا يوجد موقع رسمي مستقل لعنوان 79 شارع 308، وتعرض النطاقات الفرعية الخارجية بيانات مختلفة. استخدم الخط الأرضي الموثق أدناه للاتصال مباشرة.',
      'rest.finaleKicker': 'الجدول اليومي الموثق',
      'rest.finaleSub': 'من الاثنين إلى الأحد · 79 شارع 308، السطوة، دبي',
      'rest.phoneLabel': 'الخط الأرضي المباشر',
      'rest.fullAddress': '79 شارع 308 (بالقرب من شارع البدع وحديقة السطوة)، السطوة، دبي، الإمارات',
      'rest.transparencyKicker': 'حذف واتساب والبيانات غير الموثقة',
      'rest.transparencyCopy': 'لا يظهر زر واتساب في هذه الصفحة لأن الخط الأرضي لدبي (+971 4 321 3126) فقط هو الموثق علناً لعنوان 79 شارع 308. كما تم حذف قائمة الطعام والأسعار وخدمة التوصيل والمقاعد والمواقف لعدم توفر مصدر رسمي محدث. جميع الصور الـ 4 توضيحية من Pexels وليست للمقر الفعلي.',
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
