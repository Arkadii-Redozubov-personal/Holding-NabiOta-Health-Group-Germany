import {
  Stethoscope,
  Microscope,
  HeartPulse,
  Users,
  Network,
  Globe,
  IconComponent,
} from "@/lib/icons";
import { SupportedLocale } from "@/lib/i18n";
import { BusinessArea } from "@/types/content";

export interface MultilingualArea {
  id: string;
  slug: string;
  icon: IconComponent;
  iconName: string;
  image: string;
  titles: Record<SupportedLocale, string>;
  navTitles: Record<SupportedLocale, string>;
  subtitles: Record<SupportedLocale, string>;
  stripLabels: Record<SupportedLocale, string>;
  descriptions: Record<SupportedLocale, string>;
  highlights: Record<SupportedLocale, string[]>;
  stats: Record<SupportedLocale, { value: string; label: string }[]>;
}

export const MEDICAL_AREAS: MultilingualArea[] = [
  {
    id: "med-fachbereiche",
    slug: "medizinische-fachbereiche",
    icon: Stethoscope,
    iconName: "Stethoscope",
    image: "/images/areas/medical-departments.webp",
    titles: {
      de: "Medizinische Fachbereiche",
      en: "Medical Departments",
      ru: "Медицинские направления",
      tr: "Tıbbi Uzmanlık Alanları",
      ar: "الأقسام والتخصصات الطبية",
      uz: "Tibbiyot yo'nalishlari",
    },
    navTitles: {
      de: "Medizinische Fachbereiche",
      en: "Medical Specialties",
      ru: "Медицинские направления",
      tr: "Tıbbi Uzmanlıklar",
      ar: "التخصصات الطبية",
      uz: "Tibbiyot yo'nalishlari",
    },
    stripLabels: {
      de: "Medizinische\nFachbereiche",
      en: "Medical\nSpecialties",
      ru: "Медицинские\nнаправления",
      tr: "Tıbbi\nUzmanlıklar",
      ar: "التخصصات\nالطبية",
      uz: "Tibbiyot\nyo'nalishlari",
    },
    subtitles: {
      de: "Praxis Neurochirurgie aktiv · MVZ & Kliniken im Aufbau",
      en: "Neurosurgery Practice Active · MVZ & Clinics Planned",
      ru: "Праксис нейрохирургии активен · MVZ и клиники в плане",
      tr: "Nöroşirürji Aktif · MVZ & Klinikler Planlanıyor",
      ar: "عيادة جراحة الأعصاب نشطة · MVZ والمستشفيات قيد التخطيط",
      uz: "Neyroxirurgiya faol · MVZ va klinikalar rejada",
    },
    descriptions: {
      de: "Bereits aktiv: Praxis für Neurochirurgie (MG, Viersen, Düsseldorf). Geplante MVZ-Zentren und stationäre Fachkliniken befinden sich im Aufbau.",
      en: "Currently active: Neurosurgery Practice (MG, Viersen, Düsseldorf). Planned MVZ medical centers and inpatient specialist clinics are currently in development.",
      ru: "Действует сейчас: праксис нейрохирургии (МГ, Фирзен, Дюссельдорф). Планируемые центры MVZ и стационарные клиники находятся в стадии создания.",
      tr: "Halihazırda aktif: Nöroşirürji Muayenehanesi (MG, Viersen, Düsseldorf). Planlanan MVZ merkezleri ve klinikler kurulum aşamasındadır.",
      ar: "نشط حالياً: عيادة جراحة الأعصاب (مونشنغلادباخ، فيرزن، دوسلدورف). مراكز MVZ والمستشفيات التخصصية قيد التخطيط والتأسيس.",
      uz: "Hozir faol: Neyroxirurgiya amaliyoti (MG, Firzen, Dyusseldorf). Rejalashtirilgan MVZ markazlari va klinikalar tashkil etish bosqichida.",
    },
    highlights: {
      de: [
        "Interdisziplinäre Versorgung",
        "Moderne medizinische Standards",
        "Nahtlose Patientenbetreuung",
      ],
      en: [
        "Interdisciplinary care",
        "Modern medical standards",
        "Seamless patient management",
      ],
      ru: [
        "Междисциплинарный подход",
        "Современные медицинские стандарты",
        "Непрерывное ведение пациентов",
      ],
      tr: [
        "Disiplinlerarası uzmanlık",
        "Modern tıbbi standartlar",
        "Kesintisiz hasta takibi",
      ],
      ar: [
        "رعاية متعددة التخصصات",
        "معايير طبية متقدمة",
        "متابعة متكاملة للمرضى",
      ],
      uz: [
        "Fanlararo kompleks yondashuv",
        "Zamonaviy tibbiy standartlar",
        "Uzluksiz bemor parvarishi",
      ],
    },
    stats: {
      de: [
        { value: "Aktiv", label: "Praxis für Neurochirurgie" },
        { value: "2", label: "MVZ-Konzepte in Planung" },
        { value: "Im Aufbau", label: "Genehmigungsphase" },
      ],
      en: [
        { value: "Active", label: "Neurosurgery Practice" },
        { value: "2", label: "MVZ Concepts Planned" },
        { value: "Planned", label: "Licensing in Preparation" },
      ],
      ru: [
        { value: "Активен", label: "Праксис нейрохирургии" },
        { value: "2", label: "Проекта MVZ в планах" },
        { value: "В планах", label: "Стадия лицензирования" },
      ],
      tr: [
        { value: "Aktif", label: "Nöroşirürji Muayenehanesi" },
        { value: "2", label: "Planlanan MVZ Konsepti" },
        { value: "Kurulumda", label: "Ruhsat Aşaması" },
      ],
      ar: [
        { value: "نشطة", label: "عيادة جراحة الأعصاب" },
        { value: "2", label: "مفاهيم MVZ قيد التخطيط" },
        { value: "قيد التأسيس", label: "مرحلة التراخيص" },
      ],
      uz: [
        { value: "Faol", label: "Neyroxirurgiya amaliyoti" },
        { value: "2", label: "Rejadagi MVZ loyihalari" },
        { value: "Tayyorlanmoqda", label: "Litsenziya bosqichi" },
      ],
    },
  },
  {
    id: "diagnostik",
    slug: "diagnostik",
    icon: Microscope,
    iconName: "Microscope",
    image: "/images/areas/diagnostics.webp",
    titles: {
      de: "Diagnostik",
      en: "Diagnostics",
      ru: "Диагностика",
      tr: "Tanı & Radyoloji",
      ar: "التشخيص الطبي والتصوير",
      uz: "Diagnostika",
    },
    navTitles: {
      de: "Diagnostik",
      en: "Diagnostics",
      ru: "Диагностика",
      tr: "Tanı & Görüntüleme",
      ar: "التشخيص والتصوير الطبي",
      uz: "Diagnostika",
    },
    stripLabels: {
      de: "Diagnostik",
      en: "Diagnostics",
      ru: "Диагностика",
      tr: "Tanı ve\nTeşhis",
      ar: "التشخيص\nوالتحاليل",
      uz: "Diagnostika",
    },
    subtitles: {
      de: "Zielkonzept · In Planung (Im Aufbau)",
      en: "Target Concept · Planned / In Development",
      ru: "Целевая концепция · В стадии планирования",
      tr: "Hedef Konsept · Planlama Aşamasında",
      ar: "المفهوم المستهدف · قيد التخطيط والتأسيس",
      uz: "Maqsadli konsepsiya · Rejalashtirish bosqichida",
    },
    descriptions: {
      de: "Geplantes Konzept (aktuell im Aufbau, noch kein aktiver Betrieb): Vorgesehen sind High-End Bildgebung (3T MRT, Low-Dose CT), digitales Röntgen und neurophysiologische Diagnostik.",
      en: "Planned concept (currently in development, no active operations yet): Envisioned high-end imaging (3T MRI, low-dose CT), digital radiography, and neurophysiology.",
      ru: "Планируемая концепция (в стадии создания, прием не ведется): проект высокоточной визуализации (3Т МРТ, низкодозовая КТ, цифровой рентген и нейрофизиология).",
      tr: "Planlanan konsept (kurulum aşamasında, henüz aktif hizmet verilmemektedir): İleri görüntüleme (3T MR, düşük dozlu BT) ve klinik nörofizyoloji hedeflenmektedir.",
      ar: "مفهوم قيد التخطيط (قيد التأسيس ولا يوجد تشغيل فعلي بعد): التصوير المتقدم (3T MRI والأشعة المقطعية والرقمية والتخطيط العصبي) بعد استكمال التراخيص.",
      uz: "Rejalashtirilayotgan konsepsiya (tashkil etish bosqichida, hali faol ishlamaydi): 3T MRT, past dozali KT, raqamli rentgen va neyrofiziologik diagnostika ko'zda tutilgan.",
    },
    highlights: {
      de: [
        "Geplant: 3T MRT & Niedrigdosis-CT",
        "Konzept: Digitale radiologische Befundung",
        "Vorbereitung der Betreibergenehmigungen",
      ],
      en: [
        "Planned: 3T MRI & low-dose CT",
        "Concept: Digital radiological reporting",
        "Preparation of regulatory approvals",
      ],
      ru: [
        "В планах: 3T МРТ и низкодозовая КТ",
        "Концепция: Цифровая радиология",
        "Подготовка разрешений и лицензий",
      ],
      tr: [
        "Planlanan: 3T MR ve düşük doz BT",
        "Konsept: Dijital radyolojik değerlendirme",
        "Ruhsat süreçleri hazırlık aşamasında",
      ],
      ar: [
        "قيد التخطيط: رنين 3T وأشعة منخفضة الجرعة",
        "مفهوم: تقارير إشعاعية رقمية",
        "تجهيز التراخيص والموافقات الرسمية",
      ],
      uz: [
        "Rejada: 3T MRT va past dozali KT",
        "Konsepsiya: Raqamli radiologiya",
        "Ruxsatnoma va litsenziyalar tayyorgarligi",
      ],
    },
    stats: {
      de: [
        { value: "In Planung", label: "Status / Aufbau" },
        { value: "3T / CT", label: "Geplante Modalitäten" },
        { value: "Digital", label: "Zielkonzept Befundung" },
      ],
      en: [
        { value: "Planned", label: "Development Phase" },
        { value: "3T / CT", label: "Envisioned Modalities" },
        { value: "Digital", label: "Target Reporting Concept" },
      ],
      ru: [
        { value: "В планах", label: "Стадия разработки" },
        { value: "3T / КТ", label: "Планируемое оснащение" },
        { value: "Цифровая", label: "Модель заключений" },
      ],
      tr: [
        { value: "Planlamada", label: "Kurulum Aşaması" },
        { value: "3T / BT", label: "Hedeflenen Cihazlar" },
        { value: "Dijital", label: "Hedef Raporlama" },
      ],
      ar: [
        { value: "قيد التخطيط", label: "مرحلة التأسيس" },
        { value: "3T / CT", label: "الأجهزة المستهدفة" },
        { value: "رقمية", label: "منظومة التقارير المستهدفة" },
      ],
      uz: [
        { value: "Rejada", label: "Tashkil etish bosqichi" },
        { value: "3T / KT", label: "Rejadagi uskunalar" },
        { value: "Raqamli", label: "Maqsadli xulosa tizimi" },
      ],
    },
  },
  {
    id: "rehabilitation",
    slug: "rehabilitation",
    icon: HeartPulse,
    iconName: "HeartPulse",
    image: "/images/areas/rehabilitation.webp",
    titles: {
      de: "Rehabilitation",
      en: "Rehabilitation",
      ru: "Реабилитация",
      tr: "Rehabilitasyon",
      ar: "التأهيل الطبي المتكامل",
      uz: "Reabilitatsiya",
    },
    navTitles: {
      de: "Rehabilitation",
      en: "Rehabilitation",
      ru: "Реабилитация",
      tr: "Rehabilitasyon",
      ar: "التأهيل والعلاج الطبيعي",
      uz: "Reabilitatsiya",
    },
    stripLabels: {
      de: "Rehabilitation",
      en: "Rehabilitation",
      ru: "Реабилитация",
      tr: "Rehabilitasyon",
      ar: "إعادة التأهيل",
      uz: "Reabilitatsiya",
    },
    subtitles: {
      de: "Zielkonzept · In Planung (Im Aufbau)",
      en: "Target Concept · Planned / In Development",
      ru: "Целевая концепция · В стадии планирования",
      tr: "Hedef Konsept · Planlama Aşamasında",
      ar: "المفهوم المستهدف · قيد التخطيط والتأسيس",
      uz: "Maqsadli konsepsiya · Rejalashtirish bosqichida",
    },
    descriptions: {
      de: "Geplantes Konzept (aktuell in Vorbereitung, noch kein aktiver Reha-Betrieb): Ambulante Reha, Physiotherapie, Ergotherapie und medizinische Trainingstherapie.",
      en: "Planned concept (currently in preparation, no active rehab operations yet): Outpatient rehab, physiotherapy, occupational therapy, and medical exercise training.",
      ru: "Планируемая концепция (прием еще не ведется): проект амбулаторной реабилитации, физиотерапии, эрготерапии и лечебной физкультуры.",
      tr: "Planlanan konsept (henüz aktif hasta kabulü yoktur): Ayakta rehabilitasyon, fizyoterapi ve ergoterapi birimleri hazırlık aşamasındadır.",
      ar: "مفهوم قيد التخطيط (لم يبدأ التشغيل الفعلي بعد): برامج إعادة التأهيل بالعيادات الخارجية والعلاج الطبيعي والوظيفي.",
      uz: "Rejalashtirilayotgan konsepsiya (hali faol ishlamaydi): ambulator reabilitatsiya, fizioterapiya va ergoterapiya bo'limlari tayyorlanmoqda.",
    },
    highlights: {
      de: [
        "Geplant: Physio- & Ergotherapie",
        "Konzept: Medizinische Trainingstherapie",
        "Individuelle Therapiekonzepte nach Zulassung",
      ],
      en: [
        "Planned: Physio & occupational therapy",
        "Concept: Medical exercise therapy",
        "Individual rehab plans upon approval",
      ],
      ru: [
        "В планах: Физио- и эрготерапия",
        "Концепция: Медицинский тренинг (МТТ)",
        "Индивидуальные программы после запуска",
      ],
      tr: [
        "Planlanan: Fizyo ve ergoterapi",
        "Konsept: Tıbbi egzersiz tedavisi",
        "Ruhsat sonrası kişiye özel planlar",
      ],
      ar: [
        "قيد التخطيط: علاج طبيعي ووظيفي",
        "مفهوم: التدريب العلاجي الطبي",
        "برامج تأهيل مخصصة بعد الترخيص",
      ],
      uz: [
        "Rejada: Fizio- va ergoterapiya",
        "Konsepsiya: Tibbiy mashqlar terapiyasi",
        "Ruxsatnomadan so'ng shaxsiy rejalar",
      ],
    },
    stats: {
      de: [
        { value: "In Planung", label: "Status / Aufbau" },
        { value: "Konzept", label: "Physio · Ergo · MTT" },
        { value: "Aufbau", label: "Zulassungsverfahren" },
      ],
      en: [
        { value: "Planned", label: "Development Phase" },
        { value: "Concept", label: "Physio · Occupational · MTT" },
        { value: "Setup", label: "Licensing Preparation" },
      ],
      ru: [
        { value: "В планах", label: "Стадия создания" },
        { value: "Концепция", label: "Физио · Эрго · МТТ" },
        { value: "Подготовка", label: "Лицензирование" },
      ],
      tr: [
        { value: "Planlamada", label: "Kurulum Aşaması" },
        { value: "Konsept", label: "Fizyo · Ergo · MTT" },
        { value: "Hazırlık", label: "Ruhsat Süreci" },
      ],
      ar: [
        { value: "قيد التخطيط", label: "مرحلة التأسيس" },
        { value: "مفهوم", label: "العلاج الطبيعي والوظيفي" },
        { value: "إعداد", label: "إجراءات الترخيص" },
      ],
      uz: [
        { value: "Rejada", label: "Tashkil etish bosqichi" },
        { value: "Konsepsiya", label: "Fizio · Ergo · MTT" },
        { value: "Tayyorgarlik", label: "Litsenziya jarayoni" },
      ],
    },
  },
  {
    id: "pflege",
    slug: "pflege",
    icon: Users,
    iconName: "Users",
    image: "/images/areas/pflege.webp",
    titles: {
      de: "Pflege & HomeCare",
      en: "Nursing & HomeCare",
      ru: "Патронаж и уход",
      tr: "Bakım & HomeCare",
      ar: "التمريض والرعاية المنزلية",
      uz: "Parvarish va HomeCare",
    },
    navTitles: {
      de: "Pflege",
      en: "Nursing Care",
      ru: "Патронаж и уход",
      tr: "Hasta Bakımı & HomeCare",
      ar: "التمريض والرعاية المنزلية",
      uz: "Parvarish va patronaj",
    },
    stripLabels: {
      de: "Pflege",
      en: "Nursing",
      ru: "Уход и\nпатронаж",
      tr: "Hasta\nBakımı",
      ar: "التمريض\nوالرعاية",
      uz: "Parvarish va\npatronaj",
    },
    subtitles: {
      de: "Zielkonzept · In Planung (Im Aufbau)",
      en: "Target Concept · Planned / In Development",
      ru: "Целевая концепция · В стадии планирования",
      tr: "Hedef Konsept · Planlama Aşamasında",
      ar: "المفهوم المستهدف · قيد التخطيط والتأسيس",
      uz: "Maqsadli konsepsiya · Rejalashtirish bosqichida",
    },
    descriptions: {
      de: "Geplantes Konzept (aktuell im Aufbau, noch kein aktiver Pflegedienst-, Sanitätshaus- oder Apothekenbetrieb): Häusliche Pflege, Wundversorgung und Hilfsmittelversorgung.",
      en: "Planned concept (currently in setup, no active nursing, medical supply, or pharmacy operations yet): Home nursing, wound management, and assistive supply.",
      ru: "Планируемая концепция (служба ухода, салон и аптека еще не открыты): амбулаторный уход на дому, лечение ран и обеспечение медтехникой.",
      tr: "Planlanan konsept (henüz aktif bakım, medikal market veya eczane hizmeti verilmemektedir): Evde bakım, yara bakımı ve tıbbi destek hazırlığı.",
      ar: "مفهوم قيد التخطيط (لا يوجد خدمة تمريض أو متجر طبي أو صيدلية عاملة بعد): الرعاية المنزلية، رعاية الجروح، والمستلزمات الطبية بعد الترخيص.",
      uz: "Rejalashtirilayotgan konsepsiya (parvarish, tibbiy buyumlar va dorixona hali ochilmagan): uyda parvarish, jarohat davolash va yordamchi vositalar.",
    },
    highlights: {
      de: [
        "Geplant: Qualifizierte Wundversorgung",
        "Konzept: Ambulante Pflege nach Zulassung",
        "Sanitätshaus & Apotheke im Aufbau",
      ],
      en: [
        "Planned: Qualified wound management",
        "Concept: Outpatient care upon licensing",
        "Medical supply & pharmacy in development",
      ],
      ru: [
        "В планах: Лечение ран (ICW-концепция)",
        "Концепция: Патронаж после лицензирования",
        "Салон ортопедии и аптека в стадии создания",
      ],
      tr: [
        "Planlanan: Nitelikli yara bakımı",
        "Konsept: Ruhsat sonrası evde bakım",
        "Medikal market & eczane kurulum aşamasında",
      ],
      ar: [
        "قيد التخطيط: رعاية متخصصة للجروح",
        "مفهوم: التمريض المنزلي بعد الترخيص",
        "المتجر الطبي والصيدلية قيد التأسيس",
      ],
      uz: [
        "Rejada: Malakali jarohat parvarishi",
        "Konsepsiya: Litsenziyadan so'ng patronaj",
        "Tibbiy buyumlar va dorixona tashkil etilmoqda",
      ],
    },
    stats: {
      de: [
        { value: "In Planung", label: "Status / Aufbau" },
        { value: "Konzept", label: "SGB V/XI Vorbereitung" },
        { value: "Aufbau", label: "Sanitätshaus & Apotheke" },
      ],
      en: [
        { value: "Planned", label: "Development Phase" },
        { value: "Concept", label: "SGB V/XI Preparation" },
        { value: "Setup", label: "Supply & Pharmacy Concept" },
      ],
      ru: [
        { value: "В планах", label: "Стадия создания" },
        { value: "Концепция", label: "Подготовка SGB V/XI" },
        { value: "В разработке", label: "Салон и аптека" },
      ],
      tr: [
        { value: "Planlamada", label: "Kurulum Aşaması" },
        { value: "Konsept", label: "SGB V/XI Hazırlığı" },
        { value: "Kurulumda", label: "Medikal & Eczane" },
      ],
      ar: [
        { value: "قيد التخطيط", label: "مرحلة التأسيس" },
        { value: "مفهوم", label: "تجهيز SGB V/XI" },
        { value: "قيد التأسيس", label: "المتجر والصيدلية" },
      ],
      uz: [
        { value: "Rejada", label: "Tashkil etish bosqichi" },
        { value: "Konsepsiya", label: "SGB V/XI tayyorgarligi" },
        { value: "Tayyorlanmoqda", label: "Do'kon va dorixona" },
      ],
    },
  },
  {
    id: "beratung-projektentwicklung",
    slug: "beratung-projektentwicklung",
    icon: Network,
    iconName: "Network",
    image: "/images/areas/consulting.webp",
    titles: {
      de: "Beratung & Projektentwicklung",
      en: "Consulting & Project Development",
      ru: "Консалтинг и развитие проектов",
      tr: "Danışmanlık & Proje Geliştirme",
      ar: "الاستشارات وتطوير المشاريع",
      uz: "Konsalting va loyihalarni rivojlantirish",
    },
    navTitles: {
      de: "Beratung & Projektentwicklung",
      en: "Consulting & Project Development",
      ru: "Консалтинг и развитие проектов",
      tr: "Danışmanlık & Proje Geliştirme",
      ar: "الاستشارات والتطوير الطبي",
      uz: "Konsalting va loyihalar boshqaruvi",
    },
    stripLabels: {
      de: "Beratung &\nServices",
      en: "Consulting &\nDevelopment",
      ru: "Консалтинг и\nразвитие проектов",
      tr: "Danışmanlık &\nGeliştirme",
      ar: "الاستشارات\nوالتطوير",
      uz: "Konsalting va\nloyihalar",
    },
    subtitles: {
      de: "Gesundheitsimmobilien & MVZ-Strukturen",
      en: "Healthcare Facilities & Centers",
      ru: "Медицинские центры и проекты MVZ",
      tr: "Sağlık Tesisleri & Klinik Projeleri",
      ar: "تطوير المرافق والمجمعات الطبية",
      uz: "Tibbiy ko'chmas mulk va MVZ tuzilmalari",
    },
    descriptions: {
      de: "Entwicklung von Gesundheitsimmobilien, MVZ-Strukturen, Praxisnachfolge sowie zentrale Managementleistungen.",
      en: "Development of medical real estate, MVZ structures, physician succession models, and central holding management.",
      ru: "Проектирование и развитие медицинских объектов, создание структур MVZ, преемственность практик и управленческие услуги.",
      tr: "Sağlık gayrimenkullerinin geliştirilmesi, MVZ yapıları, muayenehane devir modelleri ve merkezi yönetim hizmetleri.",
      ar: "تطوير العقارات الصحية، إنشاء مراكز MVZ، حلول تعاقب الأطباء، وإدارة استراتيجية مركزية.",
      uz: "Tibbiy ko'chmas mulkni rivojlantirish, MVZ tuzilmalari, shifokorlar amaliyoti vorisligi va boshqaruv xizmatlari.",
    },
    highlights: {
      de: [
        "Moderne OP-Zentren (DIN 1946-4)",
        "Strukturierte MVZ-Konzepte",
        "Rechtssichere Nachfolgemodelle",
      ],
      en: [
        "Modern DIN 1946-4 surgical suites",
        "Structured MVZ development",
        "Legally compliant succession",
      ],
      ru: [
        "Чистые операционные DIN 1946-4",
        "Структурированные решения MVZ",
        "Правовая безопасность преемственности",
      ],
      tr: [
        "DIN 1946-4 ameliyathane standartları",
        "Yapılandırılmış MVZ geliştirme",
        "Hukuki güvenceli devir modelleri",
      ],
      ar: [
        "أجنحة جراحية وفق معايير DIN 1946-4",
        "تطوير هياكل المراكز الطبية MVZ",
        "حلول تعاقب موثوقة قانونياً",
      ],
      uz: [
        "DIN 1946-4 operatsiya xonalari",
        "Tizimli MVZ rivojlantirish",
        "Qonuniy himoyalangan vorislik",
      ],
    },
    stats: {
      de: [
        { value: "Holding", label: "Strategie & Management" },
        { value: "A-Z", label: "Standort- & Projektplanung" },
        { value: "Geprüft", label: "Rechtliche Konzeption" },
      ],
      en: [
        { value: "Holding", label: "Strategy & Management" },
        { value: "A-Z", label: "Site & Project Planning" },
        { value: "Compliant", label: "Regulatory Concept" },
      ],
      ru: [
        { value: "Холдинг", label: "Стратегия и управление" },
        { value: "A-Z", label: "От анализа до концепции" },
        { value: "Право", label: "Юридическая проработка" },
      ],
      tr: [
        { value: "Holding", label: "Strateji & Yönetim" },
        { value: "A-Z", label: "Analizden Planlamaya" },
        { value: "Uyumlu", label: "Mevzuat Hazırlığı" },
      ],
      ar: [
        { value: "القابضة", label: "الإدارة والاستراتيجية" },
        { value: "A-Z", label: "من الدراسة حتى التخطيط" },
        { value: "متوافق", label: "الإعداد القانوني" },
      ],
      uz: [
        { value: "Xolding", label: "Strategiya va boshqaruv" },
        { value: "A-Z", label: "Tahlildan rejalashtirishgacha" },
        { value: "Moslik", label: "Huquqiy tayyorgarlik" },
      ],
    },
  },
  {
    id: "internationale-kooperationen",
    slug: "internationale-kooperationen",
    icon: Globe,
    iconName: "Globe",
    image: "/images/areas/international.webp",
    titles: {
      de: "Internationale Kooperationen",
      en: "International Cooperations",
      ru: "Международное сотрудничество",
      tr: "Uluslararası İş Birlikleri",
      ar: "التعاون والشراكات الدولية",
      uz: "Xalqaro hamkorlik",
    },
    navTitles: {
      de: "Internationale Kooperationen",
      en: "International Cooperations",
      ru: "Международное сотрудничество",
      tr: "Uluslararası İş Birlikleri",
      ar: "التعاون الدولي والكوادر",
      uz: "Xalqaro hamkorlik",
    },
    stripLabels: {
      de: "Internationale\nKooperationen",
      en: "International\nPartnerships",
      ru: "Международное\nсотрудничество",
      tr: "Uluslararası\nOrtaklıklar",
      ar: "التعاون\nالدولي",
      uz: "Xalqaro\nhamkorlik",
    },
    subtitles: {
      de: "Fachkräftegewinnung & Klinikpartnerschaften",
      en: "Healthcare Recruitment & Global Partnerships",
      ru: "Рекрутинг врачей и партнерство с клиниками",
      tr: "Hekim İstihdamı & Klinik Ortaklıkları",
      ar: "استقطاب الكوادر والشراكات الطبية",
      uz: "Kadrlar jalb qilish va klinik hamkorlik",
    },
    descriptions: {
      de: "Nationale & internationale Gewinnung von medizinischen Fachkräften, Approbationsbegleitung und globale Klinikpartnerschaften.",
      en: "National and international recruitment of healthcare professionals, licensing (Approbation) support, and global hospital partnerships.",
      ru: "Привлечение врачей и медицинского персонала, сопровождение Approbation, нострификация и международные партнерства.",
      tr: "Sağlık profesyonellerinin ulusal ve uluslararası istihdamı, denklik (Approbation) danışmanlığı ve küresel klinik ortaklıkları.",
      ar: "استقطاب الكوادر الطبية التخصصية، الدعم الشامل لمعادلة الشهادات (Approbation)، وشراكات المستشفيات العالمية.",
      uz: "Tibbiy mutaxassislarni xalqaro jalb qilish, Approbation va diplom tan olinishi bo'yicha ko'mak, global klinik hamkorlik.",
    },
    highlights: {
      de: [
        "Approbations- & Anerkennungsbegleitung",
        "Gezielte Fachkräftegewinnung",
        "Akademische Klinikpartnerschaften",
      ],
      en: [
        "Licensing & Approbation guidance",
        "Targeted healthcare recruitment",
        "Academic hospital partnerships",
      ],
      ru: [
        "Сопровождение Approbation и нострификации",
        "Целевой подбор врачей",
        "Партнерство с клиниками",
      ],
      tr: [
        "Denklik & Approbation rehberliği",
        "Hedefe yönelik personel istihdamı",
        "Akademik klinik ortaklıkları",
      ],
      ar: [
        "مرافقة معادلة الشهادات وترخيص مزاولة المهنة",
        "استقطاب نوعي للكوادر الطبية",
        "شراكات أكاديمية وطبية دولية",
      ],
      uz: [
        "Approbation va diplom tan olinishi ko'magi",
        "Maqsadli tibbiy kadrlarni tanlash",
        "Akademik klinik hamkorlik",
      ],
    },
    stats: {
      de: [
        { value: "Aufbau", label: "Internationales Netzwerk" },
        { value: "Fokus", label: "Approbationsbegleitung" },
        { value: "Full-Care", label: "Integration & Koordination" },
      ],
      en: [
        { value: "Growing", label: "International Network" },
        { value: "Focus", label: "Licensing Guidance" },
        { value: "Full-Care", label: "From Licensing to Integration" },
      ],
      ru: [
        { value: "Сеть", label: "Международные партнеры" },
        { value: "Фокус", label: "Сопровождение Approbation" },
        { value: "Full-Care", label: "От нострификации к работе" },
      ],
      tr: [
        { value: "Gelişen", label: "Uluslararası Ağ" },
        { value: "Odak", label: "Denklik Rehberliği" },
        { value: "Full-Care", label: "Denklikten Entegrasyona" },
      ],
      ar: [
        { value: "نامية", label: "شبكة الشركاء الدولية" },
        { value: "تركيز", label: "مرافقة معادلة الشهادات" },
        { value: "Full-Care", label: "من المعادلة حتى الاندماج" },
      ],
      uz: [
        { value: "Tarmoq", label: "Xalqaro hamkorlik" },
        { value: "Fokus", label: "Approbation ko'magi" },
        { value: "Full-Care", label: "Litsenziyadan integratsiyagacha" },
      ],
    },
  },
];

/**
 * Returns BusinessArea objects localized for a specific locale.
 * Compatible with existing BusinessArea consumers.
 */
export function getLocalizedMedicalAreas(locale: SupportedLocale = "de"): BusinessArea[] {
  return MEDICAL_AREAS.map((area) => ({
    id: area.id,
    slug: area.slug,
    title: area.titles[locale] || area.titles.de,
    subtitle: area.subtitles[locale] || area.subtitles.de,
    description: area.descriptions[locale] || area.descriptions.de,
    fullDescription: area.descriptions[locale] || area.descriptions.de,
    image: area.image,
    iconName: area.iconName,
    stats: area.stats[locale] || area.stats.de,
    keyServices: area.highlights[locale] || area.highlights.de,
    advantages: area.highlights[locale] || area.highlights.de,
  }));
}

/**
 * Returns a specific business area by slug localized for a specific locale.
 */
export function getLocalizedMedicalAreaBySlug(
  slug: string,
  locale: SupportedLocale = "de"
): (BusinessArea & { icon: IconComponent; raw: MultilingualArea }) | undefined {
  const found = MEDICAL_AREAS.find((a) => a.slug === slug);
  if (!found) return undefined;

  return {
    id: found.id,
    slug: found.slug,
    title: found.titles[locale] || found.titles.de,
    subtitle: found.subtitles[locale] || found.subtitles.de,
    description: found.descriptions[locale] || found.descriptions.de,
    fullDescription: found.descriptions[locale] || found.descriptions.de,
    image: found.image,
    iconName: found.iconName,
    icon: found.icon,
    stats: found.stats[locale] || found.stats.de,
    keyServices: found.highlights[locale] || found.highlights.de,
    advantages: found.highlights[locale] || found.highlights.de,
    raw: found,
  };
}

/**
 * Navigation items used by Header.tsx
 */
export const medicalAreaNavItems = MEDICAL_AREAS.map((area) => ({
  slug: area.slug,
  icon: area.icon,
  titles: area.navTitles,
  subtitles: area.subtitles,
}));
