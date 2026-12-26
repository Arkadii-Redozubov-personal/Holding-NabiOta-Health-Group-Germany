import { SupportedLocale } from "@/lib/i18n";

export interface AreasStripHeading {
  line1: string;
  line2?: string;
}

export const areasStripHeadings: Record<SupportedLocale, string> = {
  de: "Vielfältige Kompetenz für eine gesündere Zukunft.",
  en: "Diverse expertise for a healthier future.",
  ru: "Многогранная компетенция для здорового будущего.",
  tr: "Sağlıklı bir gelecek için çok yönlü uzmanlık.",
  ar: "كفاءات متعددة لمستقبل أكثر صحة.",
  uz: "Sog'lom kelajak uchun ko'p tarmoqli salohiyat.",
};

export interface StripStatItem {
  number: string | null;
  titles: Record<SupportedLocale, string>;
  subtitles: Record<SupportedLocale, string>;
}

export const areasStripStats: StripStatItem[] = [
  {
    number: null,
    titles: {
      de: "Starke Marke",
      en: "Strong Brand",
      ru: "Сильный бренд",
      tr: "Güçlü Marka",
      ar: "علامة رائدة",
      uz: "Kuchli brend",
    },
    subtitles: {
      de: "Für eine gesündere Gesellschaft.",
      en: "For a healthier society.",
      ru: "Для более здорового общества.",
      tr: "Daha sağlıklı bir toplum için.",
      ar: "من أجل مجتمع أكثر صحة.",
      uz: "Sog'lom jamiyat sari.",
    },
  },
  {
    number: "6+",
    titles: {
      de: "Bereiche im Aufbau",
      en: "Divisions in Development",
      ru: "Направлений в планах",
      tr: "Planlanan Alan",
      ar: "قطاعات قيد التخطيط",
      uz: "Rejadagi yo'nalishlar",
    },
    subtitles: {
      de: "Konzepte & Genehmigungen in Vorbereitung.",
      en: "Concepts & regulatory approvals in preparation.",
      ru: "Концепции и лицензии в стадии подготовки.",
      tr: "Konsept ve ruhsat süreçleri hazırlık aşamasında.",
      ar: "المفاهيم والتراخيص قيد الإعداد.",
      uz: "Konsepsiya va ruxsatnomalar tayyorlanmoqda.",
    },
  },
  {
    number: null,
    titles: {
      de: "Praxis Neurochirurgie aktiv",
      en: "Neurosurgery Practice Active",
      ru: "Праксис нейрохирургии активен",
      tr: "Nöroşirürji Muayenehanesi Aktif",
      ar: "عيادة جراحة الأعصاب نشطة",
      uz: "Neyroxirurgiya amaliyoti faol",
    },
    subtitles: {
      de: "MG · Viersen · Düsseldorf (my-bandscheibe.de).",
      en: "MG · Viersen · Düsseldorf (my-bandscheibe.de).",
      ru: "МГ · Фирзен · Дюссельдорф (my-bandscheibe.de).",
      tr: "MG · Viersen · Düsseldorf (my-bandscheibe.de).",
      ar: "مونشنغلادباخ · فيرزن · دوسلدورف (my-bandscheibe.de).",
      uz: "MG · Viersen · Düsseldorf (my-bandscheibe.de).",
    },
  },
  {
    number: null,
    titles: {
      de: "Eine Mission",
      en: "One Mission",
      ru: "Одна миссия",
      tr: "Ortak Misyon",
      ar: "رسالة مشتركة",
      uz: "Yagona missiya",
    },
    subtitles: {
      de: "Nachhaltige Gesundheitsversorgung für kommende Generationen.",
      en: "Sustainable healthcare for coming generations.",
      ru: "Устойчивое здравоохранение для будущих поколений.",
      tr: "Gelecek nesiller için sürdürülebilir sağlık.",
      ar: "رعاية صحية مستدامة للأجيال القادمة.",
      uz: "Kelajak avlodlar uchun barqaror sog'liqni saqlash.",
    },
  },
];
