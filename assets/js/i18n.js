(function () {
  var dict = {
    ar: {
      'cta.callShort': 'اتصل',
      'cta.callNow': 'اتصل الآن',
      'cta.callWorkshop': 'اتصل بالورشة',
      'cta.callCafeteria': 'اتصل بالكافتيريا',
      'cta.whatsapp': 'واتساب',
      'cta.directions': 'الاتجاهات',
      'cta.openMaps': 'افتح في خرائط جوجل',
      'common.heroIllustrative': 'صورة توضيحية مرخصة من Pexels — وليست للمقر الفعلي.',
      'common.factsHeading': 'بيانات النشاط الموثقة',
      'common.ratingLabel': 'التقييم العام',
      'common.hoursLabel': 'ساعات العمل',
      'common.phoneLabel': 'الهاتف والواتساب',
      'common.mobileVerified': 'رقم هاتف متحرك إماراتي موثق',
      'common.addressLabel': 'الموقع',
      'common.aboutEyebrow': 'نبذة عن المكان',
      'common.beforeVisit': 'قبل الزيارة',
      'common.galleryEyebrow': 'صور توضيحية',
      'common.galleryTitle': 'صور مرجعية للمجال',
      'common.galleryDisclosure': 'صور فوتوغرافية توضيحية مرخصة (رخصة Pexels) — وليست صوراً للمقر الفعلي للنشاط.',
      'common.photoPrefix': 'صورة توضيحية · المصدر:',
      'common.visitEyebrow': 'خطط لزيارتك',
      'common.visitTitle': 'ساعات العمل والعنوان والتواصل المباشر',
      'common.landmarksLabel': 'معالم قريبة (2GIS)',
      'common.weeklyHours': 'ساعات العمل الأسبوعية الموثقة',
      'common.hoursNote': 'تستند الساعات إلى الأدلة العامة وقد تتغير في العطلات الرسمية. يرجى الاتصال للتأكيد.',
      'common.footerMeta': 'صُممت الصفحة من بيانات عامة موثقة فقط مع صور توضيحية من Pexels دون أي أسعار أو شهادات أو خدمات غير موثقة.',
      'common.sourcesLink': 'المصادر الموثقة',
      'common.allDemos': 'كل النماذج الثلاثة',
      'common.closed': 'مغلق',
      'common.open24': 'مفتوح 24 ساعة',
      'day.mon': 'الاثنين',
      'day.tue': 'الثلاثاء',
      'day.wed': 'الأربعاء',
      'day.thu': 'الخميس',
      'day.fri': 'الجمعة',
      'day.sat': 'السبت',
      'day.sun': 'الأحد',

      'salon.shortName': 'ستايلز بلانت',
      'salon.eyebrow': 'صالون رجالي · الكرامة، دبي',
      'salon.heroLead': 'شقة 226، مركز العطار للتسوق، شارع الكويت — بالقرب من مركز الكرامة.',
      'salon.reviewsChip': '85 تقييماً',
      'salon.hoursChip': 'يومياً · 10 ص – 11 م (الجمعة من 3 م)',
      'salon.ratingSub': 'من 5 · 85 تقييماً عاماً',
      'salon.hoursNum': '7 أيام',
      'salon.hoursSub': '10 ص–11 م · الجمعة 3 م–12 ص',
      'salon.addrShort': 'مركز العطار للتسوق، الكرامة',
      'salon.addrSub': 'شقة 226 · شارع الكويت، دبي',
      'salon.aboutTitle': 'صالون رجالي في قلب الكرامة داخل مركز العطار.',
      'salon.aboutP1': 'يقع صالون ستايلز بلانت للرجال في شارع الكويت بمنطقة الكرامة، بر دبي، بالقرب من مركز الكرامة. وتشير خرائط 2GIS إلى قربه بنحو 350 متراً من حديقة الكرامة و600 متر من مركز تسهيل.',
      'salon.aboutP2': 'تؤكد الأدلة العامة عمل الصالون طوال أيام الأسبوع بما يشمل ساعات مسائية متأخرة حتى 11:00 مساءً في معظم الأيام وحتى منتصف الليل يوم الجمعة.',
      'salon.aboutNote': 'لا توجد قائمة خدمات أو أسعار أو بوابة حجز رسمية منشورة على الإنترنت. يرجى الاتصال أو مراسلة الرقم الموثق مباشرة للتأكد من الخدمات المتاحة والأسعار وإمكانية الحضور دون موعد.',
      'salon.fullAddress': 'شقة 226، مركز العطار للتسوق، بالقرب من مركز الكرامة، شارع الكويت، الكرامة، دبي، الإمارات',
      'salon.landmarks': 'حديقة الكرامة (~350 م) · تسهيل (~600 م)',
      'salon.disclaimer': 'نموذج تجريبي غير رسمي — وليس الموقع الرسمي لصالون Styles Plant Gents Salon.',

      'workshop.shortName': 'ايمكس للسيارات',
      'workshop.heroTitle': 'ايمكس لخدمة السيارات',
      'workshop.eyebrow': 'ورشة صيانة سيارات · الدراري، الشارقة',
      'workshop.heroLead': '18/1، شارع 60، الدراري التجارية، طريق المدينة الجامعية — الشارقة.',
      'workshop.reviewsChip': '84 تقييماً',
      'workshop.hoursChip': 'السبت–الخميس · 9 ص–1 م و4–9 م · الجمعة مغلق',
      'workshop.ratingSub': 'من 5 · 84 تقييماً عاماً',
      'workshop.estLabel': 'سنة التأسيس',
      'workshop.estSub': 'الشارقة · فترتان السبت–الخميس',
      'workshop.addrShort': 'الدراري التجارية، الشارقة',
      'workshop.addrSub': '18/1، شارع 60 · طريق المدينة الجامعية',
      'workshop.aboutTitle': 'ورشة صيانة سيارات مستقلة تأسست في الشارقة عام 2020.',
      'workshop.aboutP1': 'تأسست ورشة ايمكس لخدمة السيارات عام 2020 على يد هدى محمد المطروشي، التي ذكرت صحيفتا The National وDubiCars أنها أول إماراتية تمتلك وتدير ورشة صيانة سيارات في الشارقة.',
      'workshop.aboutP2': 'توضح التقارير العامة نهجاً مباشراً يركز على شرح الأعطال بوضوح وتحديد الأعمال المطلوبة قبل التنفيذ. تعمل الورشة بنظام فترتين من السبت إلى الخميس وتُغلق يوم الجمعة.',
      'workshop.aboutNote': 'لا تتوفر قائمة أسعار أو حجز إلكتروني رسمي على الإنترنت. يرجى الاتصال أو إرسال رسالة واتساب مباشرة للتأكد من الفحص وتوفر القطع والتكلفة ومواعيد الاستلام بين الفترتين.',
      'workshop.galleryTitle': 'صور مرجعية لصيانة السيارات',
      'workshop.fullAddress': '18/1، شارع 60، الدراري التجارية، طريق المدينة الجامعية، الشارقة، الإمارات',
      'workshop.coordsLabel': 'إحداثيات الموقع (2GIS)',
      'workshop.disclaimer': 'نموذج تجريبي غير رسمي — وليس الموقع الرسمي لورشة IMEX Car Service.',

      'rest.shortName': 'صقر السطوة',
      'rest.eyebrow': 'كافتيريا 24 ساعة · السطوة، دبي',
      'rest.heroLead': '79 شارع 308، بالقرب من شارع البدع وحديقة السطوة — السطوة، دبي.',
      'rest.reviewsChip': '1,628 تقييماً',
      'rest.hoursChip': 'مفتوح 24 ساعة · يومياً',
      'rest.ratingSub': 'من 5 · 1,628 تقييماً عاماً',
      'rest.hoursSub': 'مفتوح يومياً · تأسست عام 2010',
      'rest.phoneLabel': 'الهاتف الأرضي',
      'rest.whatsappOmittedShort': 'اتصال فقط · بدون واتساب',
      'rest.addrShort': '79 شارع 308، السطوة',
      'rest.addrSub': 'بالقرب من شارع البدع وحديقة السطوة',
      'rest.aboutTitle': 'تخدم منطقة السطوة على مدار الساعة منذ عام 2010.',
      'rest.aboutP1': 'افتتحت كافتيريا صقر السطوة في دبي عام 2010 وفق دليل the HUNTR، وتعمل على مدار 24 ساعة يومياً في شارع 308 بالقرب من شارع البدع وحديقة السطوة.',
      'rest.aboutP2': 'تقدم كافتيريا الحي اليومية الشاي الساخن والمشروبات الطازجة والوجبات السريعة في الصباح الباكر وأثناء النهار وفي ساعات الليل المتأخرة.',
      'rest.aboutNote': 'تم حذف قائمة الطعام والأسعار وخدمة التوصيل عمداً لعدم توفر موقع رسمي مستقل ينشر الأسعار المحدثة. كما تم حذف زر واتساب لأن الرقم الموثق لفرع شارع 308 هو خط أرضي فقط (+971 4 321 3126).',
      'rest.galleryTitle': 'صور مرجعية للشاي والكافتيريا',
      'rest.fullAddress': '79 شارع 308، بالقرب من شارع البدع وحديقة السطوة، السطوة، دبي، الإمارات',
      'rest.whatsappStatusLabel': 'حالة الواتساب',
      'rest.whatsappNote': 'غير مدرج — لا يوجد رقم جوال أو واتساب موثق علناً لعنوان 79 شارع 308.',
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
