import type { SupportedLocale } from "@/lib/i18n";

export interface CookieTranslations {
  bannerTitle: string;
  bannerDesc: string;
  acceptAll: string;
  rejectAll: string;
  settingsBtn: string;
  saveBtn: string;
  closeLabel: string;
  modalTitle: string;
  modalDesc: string;
  necessaryTitle: string;
  necessaryBadge: string;
  necessaryDesc: string;
  externalTitle: string;
  externalDesc: string;
  privacyLabel: string;
  imprintLabel: string;
  mapBlockedTitle: string;
  mapBlockedDesc: string;
  mapAllowBtn: string;
  mapSettingsBtn: string;
}

const translations: Record<SupportedLocale, CookieTranslations> = {
  de: {
    bannerTitle: "Datenschutz & Cookie-Einstellungen",
    bannerDesc:
      "Wir verwenden technisch notwendige Cookies für den Betrieb dieser Website sowie – nur mit Ihrer Einwilligung – externe Dienste (Google Maps) zur Darstellung unserer Klinikstandorte.",
    acceptAll: "Alle akzeptieren",
    rejectAll: "Nur notwendige",
    settingsBtn: "Einstellungen",
    saveBtn: "Auswahl speichern",
    closeLabel: "Schließen",
    modalTitle: "Cookie-Präferenzen verwalten",
    modalDesc:
      "Hier können Sie Ihre Einwilligung jederzeit individuell anpassen oder widerrufen. Technisch notwendige Speicherungen sind für den Grundbetrieb der Website erforderlich.",
    necessaryTitle: "Technisch notwendig",
    necessaryBadge: "Immer aktiv",
    necessaryDesc:
      "Speichert Ihre Datenschutz- und Cookie-Auswahl sowie grundlegende Sitzungsfunktionen. Ohne diese Speicherung funktioniert die Website nicht zuverlässig.",
    externalTitle: "Externe Medien (Google Maps)",
    externalDesc:
      "Ermöglicht die interaktive Kartenansicht unserer Standorte über Google Maps. Beim Laden werden Ihre IP-Adresse an Google LLC übertragen und ggf. Cookies gesetzt.",
    privacyLabel: "Datenschutzerklärung",
    imprintLabel: "Impressum",
    mapBlockedTitle: "Interaktive Karte (Google Maps)",
    mapBlockedDesc:
      "Zum Schutz Ihrer personenbezogenen Daten wird Google Maps erst nach Ihrer Einwilligung geladen. Dabei können Daten an Google LLC übertragen werden.",
    mapAllowBtn: "Google Maps laden & akzeptieren",
    mapSettingsBtn: "Cookie-Einstellungen",
  },
  en: {
    bannerTitle: "Privacy & Cookie Settings",
    bannerDesc:
      "We use strictly necessary cookies to operate this website and — only with your consent — external media (Google Maps) to display our clinic and holding locations.",
    acceptAll: "Accept All",
    rejectAll: "Essential Only",
    settingsBtn: "Settings",
    saveBtn: "Save Preferences",
    closeLabel: "Close",
    modalTitle: "Manage Cookie Preferences",
    modalDesc:
      "You can adjust or withdraw your consent at any time. Strictly necessary storage is required for essential website functionality.",
    necessaryTitle: "Strictly Necessary",
    necessaryBadge: "Always Active",
    necessaryDesc:
      "Stores your cookie consent choice and supports essential site security and form functionality.",
    externalTitle: "External Media (Google Maps)",
    externalDesc:
      "Enables interactive location maps via Google Maps. Loading the map transmits your IP address to Google LLC and may set third-party cookies.",
    privacyLabel: "Privacy Policy",
    imprintLabel: "Imprint",
    mapBlockedTitle: "Interactive Map (Google Maps)",
    mapBlockedDesc:
      "To protect your privacy, Google Maps is disabled until you consent. Enabling it transmits your IP address to Google LLC.",
    mapAllowBtn: "Load Google Maps & Accept",
    mapSettingsBtn: "Cookie Settings",
  },
  ru: {
    bannerTitle: "Настройки Cookies и конфиденциальность",
    bannerDesc:
      "Мы используем технически необходимые cookies для корректной работы сайта, а также — только с вашего согласия — внешние сервисы (Google Maps) для показа карты наших локаций.",
    acceptAll: "Принять все",
    rejectAll: "Только необходимые",
    settingsBtn: "Настройки",
    saveBtn: "Сохранить выбор",
    closeLabel: "Закрыть",
    modalTitle: "Управление настройками Cookies",
    modalDesc:
      "Вы можете в любой момент изменить или отозвать своё согласие. Технически необходимые cookies требуются для базовой работы сайта.",
    necessaryTitle: "Технически необходимые",
    necessaryBadge: "Всегда активны",
    necessaryDesc:
      "Сохраняют ваш выбор по cookies и обеспечивают базовую безопасность и работу форм сайта.",
    externalTitle: "Внешние сервисы (Google Maps)",
    externalDesc:
      "Включает интерактивную карту локаций через Google Maps. При загрузке карты ваш IP-адрес передаётся в Google LLC и могут устанавливаться сторонние cookies.",
    privacyLabel: "Политика конфиденциальности",
    imprintLabel: "Выходные данные",
    mapBlockedTitle: "Интерактивная карта (Google Maps)",
    mapBlockedDesc:
      "Для защиты ваших данных загрузка Google Maps заблокирована до получения согласия. При включении данные передаются в Google LLC.",
    mapAllowBtn: "Включить и загрузить карту",
    mapSettingsBtn: "Настройки Cookies",
  },
  tr: {
    bannerTitle: "Gizlilik ve Çerez Ayarları",
    bannerDesc:
      "Web sitemizin çalışması için zorunlu çerezleri ve — yalnızca onayınızla — konumlarımızı gösteren harici servisi (Google Maps) kullanıyoruz.",
    acceptAll: "Tümünü Kabul Et",
    rejectAll: "Yalnızca Zorunlu",
    settingsBtn: "Ayarlar",
    saveBtn: "Tercihleri Kaydet",
    closeLabel: "Kapat",
    modalTitle: "Çerez Tercihlerini Yönet",
    modalDesc:
      "Onayınızı dilediğiniz zaman değiştirebilir veya geri çekebilirsiniz. Zorunlu çerezler temel site işlevleri için gereklidir.",
    necessaryTitle: "Zorunlu Çerezler",
    necessaryBadge: "Her zaman aktif",
    necessaryDesc:
      "Çerez tercihlerinizi saklar ve temel form ile güvenlik işlevlerini sağlar.",
    externalTitle: "Harici Medya (Google Maps)",
    externalDesc:
      "Konumlarımız için etkileşimli Google Haritalar görünümünü etkinleştirir. Yüklendiğinde IP adresiniz Google LLC'ye iletilir.",
    privacyLabel: "Gizlilik Politikası",
    imprintLabel: "Künye",
    mapBlockedTitle: "Etkileşimli Harita (Google Maps)",
    mapBlockedDesc:
      "Verilerinizi korumak için Google Haritalar onayınız olmadan yüklenmez. Etkinleştirildiğinde Google LLC'ye veri aktarılır.",
    mapAllowBtn: "Google Maps'i Yükle ve Onayla",
    mapSettingsBtn: "Çerez Ayarları",
  },
  ar: {
    bannerTitle: "إعدادات ملفات تعريف الارتباط والخصوصية",
    bannerDesc:
      "نستخدم ملفات تعريف الارتباط الضرورية تقنياً لتشغيل الموقع، وكذلك — بموافقتكم فقط — الخدمات الخارجية (خرائط Google) لعرض مواقع عياداتنا.",
    acceptAll: "قبول الكل",
    rejectAll: "الضرورية فقط",
    settingsBtn: "الإعدادات",
    saveBtn: "حفظ التفضيلات",
    closeLabel: "إغلاق",
    modalTitle: "إدارة تفضيلات ملفات تعريف الارتباط",
    modalDesc:
      "يمكنكم تعديل أو سحب موافقتكم في أي وقت. التخزين الضروري تقنياً مطلوب للوظائف الأساسية للموقع.",
    necessaryTitle: "ملفات ضرورية تقنياً",
    necessaryBadge: "نشط دائماً",
    necessaryDesc:
      "يحفظ اختياركم لإعدادات الكوكيز ويدعم الأمان الأساسي وعمل النماذج.",
    externalTitle: "الوسائط الخارجية (Google Maps)",
    externalDesc:
      "يتيح عرض الخريطة التفاعلية لمواقعنا عبر خرائط Google. يؤدي تحميل الخريطة إلى إرسال عنوان IP الخاص بكم إلى Google LLC.",
    privacyLabel: "سياسة الخصوصية",
    imprintLabel: "بيانات النشر",
    mapBlockedTitle: "الخريطة التفاعلية (Google Maps)",
    mapBlockedDesc:
      "لحماية بياناتكم، يتم حظر تحميل خرائط Google حتى تمنحوا الموافقة. عند التفعيل قد تُنقل البيانات إلى Google LLC.",
    mapAllowBtn: "تفعيل وتحميل الخريطة",
    mapSettingsBtn: "إعدادات الكوكيز",
  },
  uz: {
    bannerTitle: "Cookie va maxfiylik sozlamalari",
    bannerDesc:
      "Saytning to‘g‘ri ishlashi uchun texnik jihatdan zarur cookie fayllardan hamda — faqat roziligingiz bilan — manzillar xaritasi (Google Maps) xizmatidan foydalanamiz.",
    acceptAll: "Barchasini qabul qilish",
    rejectAll: "Faqat zarurlari",
    settingsBtn: "Sozlamalar",
    saveBtn: "Tanlovni saqlash",
    closeLabel: "Yopish",
    modalTitle: "Cookie sozlamalarini boshqarish",
    modalDesc:
      "Roziligingizni istalgan vaqtda o‘zgartirishingiz yoki bekor qilishingiz mumkin. Zarur fayllar saytning asosiy ishlashi uchun talab etiladi.",
    necessaryTitle: "Texnik jihatdan zarur",
    necessaryBadge: "Doimo faol",
    necessaryDesc:
      "Cookie tanlovingizni saqlaydi hamda asosiy xavfsizlik va formalarning ishlashini ta’minlaydi.",
    externalTitle: "Tashqi xizmatlar (Google Maps)",
    externalDesc:
      "Klinikalarimiz manzilini Google Maps orqali interaktiv xaritada ko‘rsatadi. Yuklanganda IP-manzilingiz Google LLC ga uzatiladi.",
    privacyLabel: "Maxfiylik siyosati",
    imprintLabel: "Huquqiy ma’lumotlar",
    mapBlockedTitle: "Interaktiv xarita (Google Maps)",
    mapBlockedDesc:
      "Ma’lumotlaringizni himoya qilish uchun Google Maps roziligingizsiz yuklanmaydi. Yoqilganda ma’lumotlar Google LLC ga uzatilishi mumkin.",
    mapAllowBtn: "Xaritani yoqish va yuklash",
    mapSettingsBtn: "Cookie sozlamalari",
  },
};

export function getCookieTranslations(locale: SupportedLocale = "de"): CookieTranslations {
  return translations[locale] || translations.de;
}

