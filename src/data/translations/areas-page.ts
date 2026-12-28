import { SupportedLocale } from "@/lib/i18n";
import { applyNamespaceOverrides } from "@/lib/cms/cms-engine";

export type LocaleStrings = Record<SupportedLocale, string>;

// ── Hero Section ──────────────────────────────────────────────────────────────
export const areasHero = {
  title: {
    de: "Vielfältige Kompetenzen. Eine gemeinsame Vision.",
    en: "Diverse Competencies. One Shared Vision.",
    ru: "Разносторонние компетенции. Единое видение.",
    tr: "Cok Yonlu Yetkinlikler. Ortak Bir Vizyon.",
    ar: "كفاءات متنوعة ورؤية موحدة.",
    uz: "Turli sohalardagi yetakchilik. Yagona mushtarak maqsad.",
  } as LocaleStrings,
  description: {
    de: "Von hochmoderner Diagnostik bis hin zu spezialisierten Therapien arbeiten unsere Unternehmensbereiche vernetzt zusammen, um eine ganzheitliche Versorgung auf hochstem Niveau zu garantieren.",
    en: "From advanced diagnostics to specialized treatment, our divisions work together to provide comprehensive, patient-centered care. Each area brings unique expertise, united by a common goal: better health, brighter futures.",
    ru: "От передовой диагностики до специализированного лечения - наши направления работают в синергии, обеспечивая пациентоориентированную помощь высшего качества.",
    tr: "Ileri tani yontemlerinden uzmanlasmis tedaviye kadar, faaliyet alanlarimiz en ust duzeyde hasta odakli bakim sunmak icin uyum icinde calismaktadir.",
    ar: "من التشخيص المتقدم إلى العلاج التخصصي، تعمل قطاعاتنا في تكامل تام لتقديم رعاية صحية شاملة محورها المريض بأعلى معايير الجودة.",
    uz: "Ilg'or diagnostikadan tortib ixtisoslashtirilgan davolashgacha - bizning barcha yo'nalishlarimiz eng yuqori darajadagi bemorga yo'naltirilgan tibbiy xizmatni taqdim etish uchun o'zaro hamjihatlikda ishlaydi.",
  } as LocaleStrings,
  badge1Title: {
    de: "6 Starke",
    en: "6 Core",
    ru: "6 Ключевых",
    tr: "6 Temel",
    ar: "6 مجالات",
    uz: "6 Asosiy",
  } as LocaleStrings,
  badge1Sub: {
    de: "Bereiche",
    en: "Divisions",
    ru: "направлений",
    tr: "Faaliyet Alani",
    ar: "رئيسية",
    uz: "yo'nalish",
  } as LocaleStrings,
  badge2Title: {
    de: "Praxis aktiv",
    en: "Practice Active",
    ru: "Праксис активен",
    tr: "Pratik Aktif",
    ar: "العيادة نشطة",
    uz: "Amaliyot faol",
  } as LocaleStrings,
  badge2Sub: {
    de: "Neurochirurgie",
    en: "Neurosurgery",
    ru: "Нейрохирургия",
    tr: "Nöroşirürji",
    ar: "جراحة الأعصاب",
    uz: "Neyroxirurgiya",
  } as LocaleStrings,
  badge3Title: {
    de: "Modernste",
    en: "State-of-the-Art",
    ru: "Передовые",
    tr: "En Son",
    ar: "أحدث",
    uz: "Ilg'or",
  } as LocaleStrings,
  badge3Sub: {
    de: "Technologie",
    en: "Technology",
    ru: "технологии",
    tr: "Teknoloji",
    ar: "التقنيات",
    uz: "texnologiyalar",
  } as LocaleStrings,
};

// ── Intro Section ─────────────────────────────────────────────────────────────
export const areasIntro = {
  title: {
    de: "Spezialisierte Versorgung\nfur jeden Bedarf",
    en: "Specialized Care\nfor Every Need",
    ru: "Специализированная помощь\nдля каждого пациента",
    tr: "Her Ihtiyac Icin\nUzmanlasmis Bakim",
    ar: "رعاية تخصصية\nلكل احتياج",
    uz: "Har bir ehtiyoj uchun\nixtisoslashtirilgan yordam",
  } as LocaleStrings,
  description: {
    de: "Unsere medizinischen Fachbereiche decken ein breites Spektrum ab - von der Pravention bis zur hochspezialisierten Chirurgie. Dank modernster Technologie und interdisziplinarer Zusammenarbeit erhalten Sie eine individuell abgestimmte und ganzheitliche Betreuung.",
    en: "Our medical departments cover a broad spectrum - from prevention to highly specialized surgery. Thanks to state-of-the-art technology and interdisciplinary collaboration, you receive individually tailored and holistic care.",
    ru: "Наши медицинские направления охватывают широкий спектр услуг - от профилактики до высокотехнологичной хирургии. Благодаря передовому оснащению и междисциплинарному взаимодействию вы получаете индивидуально подобранную и комплексную помощь.",
    tr: "Tibbi uzmanlik alanlarimiz, onleyici hekimlikten yuksek teknolojili cerrahiye kadar genis bir yelpazeyi kapsar. En modern teknoloji ve disiplinler arasi is birligi sayesinde bireysel ve butuncul bir bakim alirsiniz.",
    ar: "تغطي أقسامنا الطبية نطاقاً واسعاً من الخدمات - بدءاً من الطب الوقائي وحتى الجراحات الدقيقة عالية التخصص. بفضل أحدث التقنيات والتعاون بين مختلف التخصصات، نوفر لكم رعاية فردية متكاملة.",
    uz: "Bizning tibbiy bo'limlarimiz profilaktikadan tortib yuqori texnologiyali jarrohlikkacha bo'lgan keng qamrovli xizmatlarni taqdim etadi. Eng zamonaviy uskunalar va fanlararo hamkorlik tufayli siz individual va yaxlit tibbiy xizmatga ega bo'lasiz.",
  } as LocaleStrings,
  btn: {
    de: "Alle Bereiche entdecken",
    en: "Explore All Divisions",
    ru: "Все направления",
    tr: "Tum Alanlari Kesfedin",
    ar: "استكشف كافة القطاعات",
    uz: "Barcha yo'nalishlar",
  } as LocaleStrings,
  cardTitle: {
    de: "Von der Diagnose bis zur Nachsorge",
    en: "From Diagnosis to Aftercare",
    ru: "От диагностики до реабилитации",
    tr: "Tanidan Rehabilitasyona",
    ar: "من التشخيص إلى الرعاية اللاحقة",
    uz: "Diagnostikadan to reabilitatsiyagacha",
  } as LocaleStrings,
  cardDescription: {
    de: "Unsere Fachbereiche arbeiten eng zusammen, um Ihnen die bestmogliche Behandlung zu bieten - modern, schonend und auf Ihre individuellen Bedurfnisse abgestimmt.",
    en: "Our departments work closely together to provide you with the best possible treatment - modern, gentle, and tailored to your individual needs.",
    ru: "Наши отделения работают в тесном сотрудничестве, чтобы предоставить вам наилучшее лечение - современное, щадящее и ориентированное на ваши индивидуальные потребности.",
    tr: "Bolumlerimiz, size mumkun olan en iyi tedaviyi sunmak icin yakin is birligi icinde calisir; modern, koruyucu ve kisisel ihtiyaclariniza gore uyarlanmis.",
    ar: "تعمل أقسامنا بتنسيق وثيق لتقديم أفضل علاج ممكن - عصري، آمن، ومصمم خصيصاً لتلبية احتياجاتكم الفردية.",
    uz: "Bizning bo'limlarimiz sizga eng ilg'or, ehtiyotkor va shaxsiy ehtiyojlaringizga moslashtirilgan eng yaxshi davolanishni taqdim etish uchun yaqindan hamkorlik qiladi.",
  } as LocaleStrings,
  featureQuality: {
    de: "Hochste medizinische Qualitatsstandards",
    en: "Highest Medical Quality Standards",
    ru: "Высочайшие медицинские стандарты качества",
    tr: "En Yuksek Tibbi Kalite Standartlari",
    ar: "أعلى معايير الجودة الطبية",
    uz: "Eng yuqori tibbiy sifat standartlari",
  } as LocaleStrings,
  featureCollaboration: {
    de: "Interdisziplinare Zusammenarbeit",
    en: "Interdisciplinary Collaboration",
    ru: "Междисциплинарное сотрудничество",
    tr: "Disiplinler Arasi Is Birligi",
    ar: "التعاون متعدد التخصصات",
    uz: "Fanlararo hamkorlik",
  } as LocaleStrings,
  featureTechnology: {
    de: "Modernste Technik und Innovation",
    en: "State-of-the-Art Technology & Innovation",
    ru: "Передовые технологии и инновации",
    tr: "En Yeni Teknoloji ve Inovasyon",
    ar: "أحدث التقنيات والابتكارات",
    uz: "Ilg'or texnologiyalar va innovatsiyalar",
  } as LocaleStrings,
  featureCare: {
    de: "Individuelle Betreuung und Menschlichkeit",
    en: "Personal Care & Human Touch",
    ru: "Индивидуальная забота и человечность",
    tr: "Bireysel Ilgi ve Insani Yaklasim",
    ar: "رعاية شخصية ولمسة إنسانية",
    uz: "Shaxsiy e'tibor va insonparvarlik",
  } as LocaleStrings,
};

// ── Divisions Grid ────────────────────────────────────────────────────────────
export const areasDivisions = [
  {
    id: "med-departments",
    slug: "medizinische-fachbereiche",
    image: "/images/areas/medical-departments.webp",
    title: {
      de: "Medizinische Fachbereiche",
      en: "Medical Departments",
      ru: "Медицинские отделения",
      tr: "Tibbi Uzmanlik Bolumleri",
      ar: "الأقسام الطبية التخصصية",
      uz: "Tibbiy mutaxassisliklar",
    } as LocaleStrings,
    desc: {
      de: "Umfassende Versorgung uber ein breites Spektrum medizinischer Fachdisziplinen.",
      en: "Comprehensive care across a wide range of medical specialties.",
      ru: "Комплексная амбулаторная помощь по широкому спектру врачебных специальностей.",
      tr: "Genis bir tibbi uzmanlik yelpazesinde kapsamli ayakta tedavi ve bakim.",
      ar: "رعاية شاملة عبر مجموعة واسعة من التخصصات الطبية للعيادات الخارجية.",
      uz: "Keng ko'lamli tibbiy yo'nalishlar bo'yicha kompleks ambulator yordam.",
    } as LocaleStrings,
  },
  {
    id: "diagnostics",
    slug: "diagnostik",
    image: "/images/areas/diagnostics.webp",
    title: {
      de: "Diagnostik",
      en: "Diagnostics",
      ru: "Диагностика",
      tr: "Tani ve Teshis",
      ar: "التشخيص الطبي",
      uz: "Diagnostika",
    } as LocaleStrings,
    desc: {
      de: "Modernste Bildgebung und Laboranalytik fur prazise und fruhe Diagnosen.",
      en: "Advanced imaging and laboratory for accurate and early detection.",
      ru: "Передовая визуализация и лаборатория для точного и раннего выявления.",
      tr: "Hassas ve erken teshis icin en son goruntuleme ve laboratuvar analizleri.",
      ar: "أحدث تقنيات التصوير الشعاعي والتحاليل المخبرية للتشخيص الدقيق والمبكر.",
      uz: "Aniq va erta tashxis qo'yish uchun eng zamonaviy vizualizatsiya va laboratoriya tahlillari.",
    } as LocaleStrings,
  },
  {
    id: "rehabilitation",
    slug: "rehabilitation",
    image: "/images/areas/rehabilitation.webp",
    title: {
      de: "Rehabilitation",
      en: "Rehabilitation",
      ru: "Реабилитация",
      tr: "Rehabilitasyon",
      ar: "إعادة التأهيل الطبي",
      uz: "Reabilitatsiya",
    } as LocaleStrings,
    desc: {
      de: "Wiederherstellung von Mobilitat, korperlicher Kraft und Selbststandigkeit.",
      en: "Helping you regain strength, mobility and independence.",
      ru: "Восстановление подвижности, сил и независимости в повседневной жизни.",
      tr: "Hareket kabiliyetini, fiziksel gucu ve bagimsizligi yeniden kazanma.",
      ar: "استعادة الحركة والقوة البدنية والاعتماد على الذات في الحياة اليومية.",
      uz: "Harakat erkinligi, jismoniy kuch va mustaqillikni tiklashga yordam berish.",
    } as LocaleStrings,
  },
  {
    id: "pflege",
    slug: "pflege",
    image: "/images/areas/pflege.webp",
    title: {
      de: "Pflege",
      en: "Care for Seniors",
      ru: "Уход и патронаж",
      tr: "Evde Bakim ve Hemseirelik",
      ar: "التمريض والرعاية المنزلية",
      uz: "Parvarish va homiylik",
    } as LocaleStrings,
    desc: {
      de: "Qualifizierte ambulante Pflege und HomeCare im vertrauten hauslichen Umfeld.",
      en: "Compassionate, personalized care and home care for a better quality of life.",
      ru: "Квалифицированный амбулаторный уход и забота в привычной домашней обстановке.",
      tr: "Alisılmıs ev ortaminda nitelikli ayakta bakim ve HomeCare hizmetleri.",
      ar: "خدمات تمريضية متخصصة ورعاية منزلية متكاملة في المحيط الأسري المألوف.",
      uz: "O'z uyingizda malakali ambulator parvarish va HomeCare xizmatlari.",
    } as LocaleStrings,
  },
  {
    id: "consulting",
    slug: "beratung-projektentwicklung",
    image: "/images/areas/consulting.webp",
    title: {
      de: "Beratung & Projektentwicklung",
      en: "Consulting & Project Development",
      ru: "Консалтинг и развитие проектов",
      tr: "Danismanlik ve Proje Gelistirme",
      ar: "الاستشارات وتطوير المشاريع",
      uz: "Konsalting va loyihalash",
    } as LocaleStrings,
    desc: {
      de: "Konzeption, Bau und Management moderner Gesundheitsimmobilien und MVZ.",
      en: "Strategic development, planning and management of modern healthcare facilities.",
      ru: "Проектирование, развитие и управление современными медицинскими центрами.",
      tr: "Modern saglik gayrimenkullerinin ve MVZ'lerin tasarimi, insasi ve yonetimi.",
      ar: "تخطيط وبناء وإدارة العقارات والمراكز الصحية المتطورة.",
      uz: "Zamonaviy sog'liqni saqlash ko'chmas mulklari va MVZlarni loyihalash, qurish va boshqarish.",
    } as LocaleStrings,
  },
  {
    id: "international",
    slug: "internationale-kooperationen",
    image: "/images/areas/international.webp",
    title: {
      de: "Internationale Kooperationen",
      en: "International Cooperation",
      ru: "Международное сотрудничество",
      tr: "Uluslararasi Is Birlikleri",
      ar: "التعاون الدولي",
      uz: "Xalqaro hamkorlik",
    } as LocaleStrings,
    desc: {
      de: "Grenzuberschreitende Partnerschaften, Telemedizin und weltweiter Wissenstransfer.",
      en: "Cross-border medical partnerships, telemedicine and global healthcare network.",
      ru: "Трансграничные партнерства, телемедицина и глобальный обмен опытом.",
      tr: "Sinir otesi ortakliklar, teletip ve kuresel bilgi/deneyim transferi.",
      ar: "شراكات عابرة للحدود، طب اتصالي، وتبادل معرفي عالمي في المجال الصحي.",
      uz: "Transchegaraviy tibbiy hamkorlik, telemeditsina va global tajriba almashinuvi.",
    } as LocaleStrings,
  },
];

// ── Why NabiOta Section ───────────────────────────────────────────────────────
export const areasWhyNabiota = {
  title: {
    de: "Mehr als Fachbereiche.\nEin starkes Team.",
    en: "More than Departments.\nA Stronger Team.",
    ru: "Больше чем отделения.\nСильная команда.",
    tr: "Bolumlerden Daha Fazlasi.\nGuclu Bir Ekip.",
    ar: "أكثر من مجرد أقسام.\nفريق متكامل وقوي.",
    uz: "Faqatgina bo'limlar emas.\nKuchli yagona jamoa.",
  } as LocaleStrings,
  description: {
    de: "Unsere Fachbereiche sind hochspezialisiert, arbeiten jedoch niemals isoliert. Durch enge Zusammenarbeit, geteiltes Wissen und einen konsequent patientenzentrierten Ansatz ermoglichen wir eine Versorgung, die Massstabe setzt.",
    en: "Our divisions may be specialized, but we never work in isolation. Through close collaboration, shared knowledge and a patient-first mindset, we deliver healthcare that goes beyond expectations.",
    ru: "Наши направления узкоспециализированы, но мы никогда не работаем изолированно. Благодаря тесному взаимодействию, обмену знаниями и культуре ориентации на пациента мы обеспечиваем медицину, превосходящую ожидания.",
    tr: "Uzmanlik alanlarimiz son derece odaklidir ancak hicbir zaman izole calismayiz. Yakin is birligi, paylasilan bilgi ve hasta odakli yaklasim sayesinde standartlari asan bir saglik hizmeti sunuyoruz.",
    ar: "تتميز قطاعاتنا بتخصصها الدقيق، لكننا لا نعمل في معزل أبداً. بفضل التعاون الوثيق، وتبادل الخبرات، والتركيز على المريض، نقدم رعاية صحية ترتقي فوق التوقعات.",
    uz: "Bizning yo'nalishlarimiz yuqori ixtisoslashgan bo'lsa-da, hech qachon alohida ishlamaydi. Yaqin hamkorlik, tajriba almashish va bemorni birinchi o'ringa qo'yish orqali barcha kutuvlardan ustun bo'lgan tibbiy yordam ko'rsatamiz.",
  } as LocaleStrings,
  btn: {
    de: "Uber unsere Werte",
    en: "About Our Values",
    ru: "О наших ценностях",
    tr: "Degerlerimiz Hakkinda",
    ar: "حول قيمنا المؤسسية",
    uz: "Qadriyatlarimiz haqida",
  } as LocaleStrings,
  pillarCollaborationTitle: {
    de: "Collaboration",
    en: "Collaboration",
    ru: "Коллаборация",
    tr: "Is Birligi",
    ar: "التعاون المشترك",
    uz: "Hamkorlik",
  } as LocaleStrings,
  pillarCollaborationDesc: {
    de: "Different expertise. One team.",
    en: "Different expertise. One team.",
    ru: "Разные компетенции. Одна команда.",
    tr: "Farkli uzmanliklar. Tek bir ekip.",
    ar: "خبرات متنوعة، وفريق واحد.",
    uz: "Turli ko'nikmalar. Yagona jamoa.",
  } as LocaleStrings,
  pillarQualityTitle: {
    de: "Quality",
    en: "Quality",
    ru: "Качество",
    tr: "Kalite",
    ar: "الجودة",
    uz: "Sifat",
  } as LocaleStrings,
  pillarQualityDesc: {
    de: "Highest standards in everything we do.",
    en: "Highest standards in everything we do.",
    ru: "Высочайшие стандарты во всем.",
    tr: "Yaptigimiz her seyde en yuksek standartlar.",
    ar: "أعلى المعايير في كل ما نقوم به.",
    uz: "Har bir ishda eng yuqori standartlar.",
  } as LocaleStrings,
  pillarInnovationTitle: {
    de: "Innovation",
    en: "Innovation",
    ru: "Инновации",
    tr: "Inovasyon",
    ar: "الابتكار",
    uz: "Innovatsiyalar",
  } as LocaleStrings,
  pillarInnovationDesc: {
    de: "Modern technology. Better outcomes.",
    en: "Modern technology. Better outcomes.",
    ru: "Современные технологии. Лучшие результаты.",
    tr: "Modern teknoloji. Daha iyi sonuclar.",
    ar: "تقنيات متقدمة لنتائج أفضل.",
    uz: "Zamonaviy texnologiyalar. Yaxshiroq natijalar.",
  } as LocaleStrings,
  pillarPeopleTitle: {
    de: "People",
    en: "People",
    ru: "Люди",
    tr: "Insan Odaklilik",
    ar: "الإنسان أولاً",
    uz: "Insonlar",
  } as LocaleStrings,
  pillarPeopleDesc: {
    de: "Our patients, our priority.",
    en: "Our patients, our priority.",
    ru: "Наши пациенты - наш главный приоритет.",
    tr: "Hastalarimiz, bizim onceligtimiz.",
    ar: "مرضانا هم أولويتنا القصوى.",
    uz: "Bemorlarimiz - bizning asosiy ustuvorligimiz.",
  } as LocaleStrings,
};

// ── CTA Section ───────────────────────────────────────────────────────────────
export const areasCta = {
  title: {
    de: "Ihre Gesundheit ist\nunsere Mission.",
    en: "Your Health is\nOur Mission.",
    ru: "Ваше здоровье -\nнаша миссия.",
    tr: "Sagliginiz,\nBizim Misyonumuz.",
    ar: "صحتكم هي\nرسالتنا الأسمى.",
    uz: "Sizning salomatligingiz -\nbizning burchimiz.",
  } as LocaleStrings,
  desc: {
    de: "Haben Sie Fragen zu unseren Fachbereichen oder mochten Sie einen Termin vereinbaren? Wir sind gerne fur Sie da.",
    en: "Do you have questions about our specialties or would you like to schedule an appointment? We are here for you.",
    ru: "У вас есть вопросы о наших направлениях или вы хотите записаться на прием? Мы всегда готовы помочь вам.",
    tr: "Uzmanlik alanlarimiz hakkinda sorulariniz mi var veya randevu almak mi istiyorsunuz? Size yardimci olmaktan memnuniyet duyariz.",
    ar: "هل لديك استفسارات حول أقسامنا الطبية أو ترغب في حجز موعد؟ نحن دائماً في خدمتكم.",
    uz: "Yo'nalishlarimiz haqida savollaringiz bormi yoki qabulga yozilmoqchimisiz? Biz sizga yordam berishdan doimo mamnunmiz.",
  } as LocaleStrings,
  btn: {
    de: "Kontakt aufnehmen",
    en: "Contact Us",
    ru: "Связаться с нами",
    tr: "Iletisime Gecin",
    ar: "تواصل معنا",
    uz: "Bog'lanish",
  } as LocaleStrings,
};

export function getBaseAreasPageBundle() {
  return {
    areasHero,
    areasIntro,
    areasDivisions,
    areasWhyNabiota,
    areasCta,
  };
}

export function getAreasPageBundle(locale: SupportedLocale = "de") {
  return applyNamespaceOverrides(getBaseAreasPageBundle(), locale, "areasPage");
}
