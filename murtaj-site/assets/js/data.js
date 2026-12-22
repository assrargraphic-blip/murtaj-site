/* =====================================================================
   بيانات الموقع — عدّل هنا فقط
   ⚠️ القيم المعلّمة بـ (TODO) بيانات مؤقتة: استبدلها ببيانات مرتاج الفعلية
   ===================================================================== */
window.SITE = {
  domain: "murtaj.sa",
  nameAr: "شركة مرتاج للتطوير العقاري",
  nameEn: "Murtaj Real Estate Development",
  phone: "920000000",            // TODO رقم الهاتف الموحد
  whatsapp: "966500000000",      // TODO رقم واتساب بالصيغة الدولية بدون +
  email: "info@murtaj.sa",       // TODO
  social: {                      // TODO روابط الحسابات
    x: "https://x.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    snapchat: "https://snapchat.com/",
    tiktok: "https://tiktok.com/"
  },
  offices: [
    { name: "المقر الرئيسي — الخبر", addr: "حي الجوهرة، طريق الملك فهد، الخبر، المنطقة الشرقية", // TODO العنوان الدقيق
      maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("حي الجوهرة الخبر") },
    { name: "مركز مبيعات نفل", addr: "موقع مشروع نفل — حي الجوهرة، الخبر",
      maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("حي الجوهرة الخبر") }
  ]
};

/* ---------------------------------------------------------------------
   المشاريع — أضف مشروعاً جديداً بنسخ الكائن وتعديله، وسيظهر تلقائياً
   في: شريط المشاريع، صفحة المشاريع، الفلاتر، وخريطة المملكة.
   region: eastern | riyadh | makkah | madinah | qassim | hail | tabuk |
           jawf | northern | asir | jazan | najran | bahah
   --------------------------------------------------------------------- */
window.PROJECTS = [
  {
    id: "nafal",
    name: "نفل",
    en: "NAFAL",
    tagline: "مجتمع مُفعم بالحياة",
    city: "الخبر",
    district: "حي الجوهرة",
    region: "eastern",
    lon: 50.19, lat: 26.27,
    types: ["شقق", "دوبلكس", "تاون هاوس"],
    models: 6,
    areaFrom: 118, areaTo: 280,
    status: "متاح الآن",
    statusKey: "available",
    img: "assets/img/building1.jpg",
    thumb: "assets/img/building2.jpg",
    url: "nafal.html"
  }
];
