import React from "react";
import { Info, ExternalLink } from "@/lib/icons";
import { SupportedLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export type PlanningNoticeVariant = "planned" | "mixed";

interface PlanningNoticeBannerProps {
  locale: SupportedLocale;
  variant?: PlanningNoticeVariant;
  className?: string;
}

interface NoticeCopy {
  badge: string;
  title: string;
  body: string;
  activePracticeLabel: string;
}

const NOTICE_COPY: Record<
  PlanningNoticeVariant,
  Record<SupportedLocale, NoticeCopy>
> = {
  planned: {
    de: {
      badge: "Transparenzhinweis · In Planung / Im Aufbau",
      title: "Unternehmensbereich derzeit im Aufbau (noch keine aktive Patientenversorgung)",
      body: "Die hier dargestellten Einrichtungen, Standorte und Versorgungsangebote befinden sich aktuell in der Konzept-, Genehmigungs- und Aufbauphase. Ein aktiver klinischer, diagnostischer, pflegerischer, therapeutischer oder apothekenrechtlicher Betrieb findet durch diese geplanten Gesellschaften derzeit noch nicht statt; sämtliche dargestellten Leistungen und Zulassungen beziehen sich auf das geplante Zielkonzept nach Erteilung der jeweiligen behördlichen Genehmigungen.",
      activePracticeLabel: "Aktive Praxis für Neurochirurgie (my-bandscheibe.de)",
    },
    en: {
      badge: "Transparency Notice · Planned / In Development",
      title: "Division currently in development (no active patient operations yet)",
      body: "The facilities, locations, and care concepts presented in this section are currently in the planning, licensing, and setup phase. No active clinical, diagnostic, nursing, therapeutic, or pharmacy operations are conducted by these planned entities at this time; all described services and accreditations reflect the target concept subject to statutory approvals.",
      activePracticeLabel: "Active Neurosurgery Practice (my-bandscheibe.de)",
    },
    ru: {
      badge: "Правовое уведомление · В стадии планирования и создания",
      title: "Направление находится в стадии разработки (прием пациентов пока не ведется)",
      body: "Представленные в данном разделе учреждения, локации и форматы медицинской помощи находятся в стадии концептуальной разработки, лицензирования и организации. Эти планируемые подразделения в настоящее время еще не ведут прием пациентов и не оказывают медицинских, диагностических, реабилитационных, патронажных или аптечных услуг; все указанные характеристики описывают целевую концепцию после получения соответствующих государственных разрешений.",
      activePracticeLabel: "Действующая нейрохирургическая практика (my-bandscheibe.de)",
    },
    tr: {
      badge: "Şeffaflık Bildirimi · Planlama / Kurulum Aşamasında",
      title: "Birim şu anda kurulum aşamasındadır (henüz aktif hasta kabulü yoktur)",
      body: "Bu bölümde tanıtılan tesisler, lokasyonlar ve sağlık hizmeti modelleri şu anda planlama, ruhsatlandırma ve kurulum sürecindedir. Planlanan bu birimler tarafından henüz aktif klinik, tanısal, bakım, rehabilitasyon veya eczacılık faaliyeti yürütülmemektedir; açıklanan tüm hizmet ve yetkiler, ilgili resmi onayların alınması sonrasındaki hedef konsepti ifade etmektedir.",
      activePracticeLabel: "Aktif Nöroşirürji Muayenehanesi (my-bandscheibe.de)",
    },
    ar: {
      badge: "إشعار شفافية · قيد التخطيط والتأسيس",
      title: "القطاع حالياً قيد التأسيس (لا يوجد استقبال نشط للمرضى بعد)",
      body: "تخضع المنشآت والمواقع ومفاهيم الرعاية المعروضة في هذا القسم حالياً لمرحلة التخطيط والترخيص والتأسيس. لا تمارس هذه الكيانات المخطط لها حالياً أي نشاط سريري أو تشخيصي أو تمريضي أو تأهيلي أو صيدلاني فعلي؛ وتشير جميع الخدمات والاعتمادات المذكورة إلى المفهوم المستهدف بعد استكمال الموافقات الرسمية اللازمة.",
      activePracticeLabel: "عيادة جراحة الأعصاب النشطة (my-bandscheibe.de)",
    },
    uz: {
      badge: "Shaffoflik xabarnomasi · Rejalashtirish / Tashkil etish bosqichida",
      title: "Yo'nalish hozirda tashkil etilmoqda (hali faol bemor qabuli yo'q)",
      body: "Ushbu bo'limda taqdim etilgan muassasalar, manzillar va tibbiy xizmat konsepsiyalari hozirda rejalashtirish, litsenziyalash va tashkil etish bosqichida. Mazkur rejalashtirilayotgan tuzilmalar tomonidan hozircha faol klinik, diagnostik, parvarish, reabilitatsiya yoki dorixona xizmatlari ko'rsatilmaydi; barcha ko'rsatilgan xizmatlar va ruxsatnomalar tegishli davlat ruxsatnomalari olingandan keyingi maqsadli konsepsiyani aks ettiradi.",
      activePracticeLabel: "Faol neyroxirurgiya amaliyoti (my-bandscheibe.de)",
    },
  },
  mixed: {
    de: {
      badge: "Status des Unternehmensverbunds · Transparente Abgrenzung",
      title: "Aktive Praxis für Neurochirurgie & geplante Holding-Gesellschaften",
      body: "Bereits aktiv in der ambulanten Patientenversorgung tätig ist die Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) an den Standorten Mönchengladbach (Bismarckstr. 106), Viersen (Theodor-Heuss-Platz 10) und Düsseldorf (Münsterstr. 519). Die weiteren aufgeführten Tochtergesellschaften und Versorgungsbereiche (MVZ, Fachkliniken, Diagnostik, Rehabilitation, Pflege/HomeCare, Sanitätshaus und Apotheke) befinden sich derzeit in der Planung bzw. im Aufbau und führen noch keinen aktiven Betrieb durch.",
      activePracticeLabel: "Zur aktiven Praxis für Neurochirurgie (my-bandscheibe.de)",
    },
    en: {
      badge: "Group Status · Transparent Distinction",
      title: "Active Neurosurgery Practice & Planned Holding Divisions",
      body: "Already active in outpatient care is the Neurosurgery Practice (Dr. med. K. Fischer-Rahimov & Kollegen) in Mönchengladbach (Bismarckstr. 106), Viersen (Theodor-Heuss-Platz 10), and Düsseldorf (Münsterstr. 519). The other subsidiaries and care divisions presented (MVZ centers, specialist clinics, diagnostics, rehabilitation, nursing/HomeCare, medical supply store, and pharmacy) are currently in planning or development and do not yet operate active patient services.",
      activePracticeLabel: "Visit Active Neurosurgery Practice (my-bandscheibe.de)",
    },
    ru: {
      badge: "Статус группы компаний · Четкое разграничение",
      title: "Действующий праксис нейрохирургии и направления в стадии планирования",
      body: "На сегодняшний день действующий амбулаторный прием пациентов ведет исключительно партнерский праксис нейрохирургии Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) в Мёнхенгладбахе (Bismarckstr. 106), Фирзене (Theodor-Heuss-Platz 10) и Дюссельдорфе (Münsterstr. 519). Остальные дочерние компании и медицинские направления холдинга (MVZ, клиники, диагностика, реабилитация, уход/HomeCare, ортопедический салон и аптека) находятся на этапе планирования и организации и пока не ведут прием пациентов.",
      activePracticeLabel: "Перейти на сайт действующего праксиса (my-bandscheibe.de)",
    },
    tr: {
      badge: "Şirketler Grubu Durumu · Şeffaf Bilgilendirme",
      title: "Aktif Nöroşirürji Muayenehanesi ve Planlanan Holding Birimleri",
      body: "Halihazırda aktif hasta kabulü yalnızca iş birliği yaptığımız Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) tarafından Mönchengladbach (Bismarckstr. 106), Viersen (Theodor-Heuss-Platz 10) ve Düsseldorf (Münsterstr. 519) şubelerinde yürütülmektedir. Tanıtılan diğer iştirakler ve sağlık birimleri (MVZ, klinikler, tanı, rehabilitasyon, bakım/HomeCare, medikal market ve eczane) şu anda planlama ve kurulum aşamasındadır ve henüz aktif hizmet vermemektedir.",
      activePracticeLabel: "Aktif Nöroşirürji Muayenehanesine Git (my-bandscheibe.de)",
    },
    ar: {
      badge: "حالة المجموعة · توضيح شفاف",
      title: "عيادة جراحة الأعصاب النشطة والأقسام القابضة قيد التخطيط",
      body: "تعمل حالياً بشكل فعلي في تقديم الرعاية الطبية للمرضى عيادة جراحة الأعصاب الشريكة Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) في فروع مونشنغلادباخ (Bismarckstr. 106) وفيرزن (Theodor-Heuss-Platz 10) ودوسلدورف (Münsterstr. 519). أما بقية الشركات التابعة وقطاعات الرعاية المعروضة (مراكز MVZ والمستشفيات والتشخيص وإعادة التأهيل والرعاية المنزلية والمتجر الطبي والصيدلية) فهي حالياً قيد التخطيط والتأسيس ولم تبدأ العمل الفعلي بعد.",
      activePracticeLabel: "الانتقال إلى عيادة جراحة الأعصاب النشطة (my-bandscheibe.de)",
    },
    uz: {
      badge: "Guruh holati · Shaffof ajratish",
      title: "Faol neyroxirurgiya amaliyoti va rejalashtirilgan holding bo'limlari",
      body: "Hozirgi vaqtda bemorlarni faol ambulator qabul qilish faqat hamkor neyroxirurgiya amaliyoti Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) tomonidan Myonxengladbax (Bismarckstr. 106), Firzen (Theodor-Heuss-Platz 10) va Dyusseldorf (Münsterstr. 519) manzillarida olib borilmoqda. Ko'rsatilgan boshqa sho'ba korxonalar va yo'nalishlar (MVZ, klinikalar, diagnostika, reabilitatsiya, parvarish/HomeCare, tibbiy buyumlar do'koni va dorixona) hozirda rejalashtirish hamda tashkil etish bosqichida bo'lib, hali faol ishlamaydi.",
      activePracticeLabel: "Faol neyroxirurgiya saytiga o'tish (my-bandscheibe.de)",
    },
  },
};

export function getAreaStatusBadge(
  slug: string,
  locale: SupportedLocale
): { label: string; isMixed: boolean } | null {
  if (slug === "medizinische-fachbereiche") {
    const labels: Record<SupportedLocale, string> = {
      de: "Praxis aktiv · MVZ im Aufbau",
      en: "Practice active · MVZ planned",
      ru: "Праксис активен · MVZ в планах",
      tr: "Pratik aktif · MVZ planlanıyor",
      ar: "العيادة نشطة · MVZ قيد التخطيط",
      uz: "Amaliyot faol · MVZ rejada",
    };
    return { label: labels[locale] || labels.de, isMixed: true };
  }

  if (
    slug === "diagnostik" ||
    slug === "rehabilitation" ||
    slug === "pflege"
  ) {
    const labels: Record<SupportedLocale, string> = {
      de: "In Planung / Im Aufbau",
      en: "Planned / In Development",
      ru: "В стадии планирования",
      tr: "Planlama Aşamasında",
      ar: "قيد التخطيط والتأسيس",
      uz: "Rejalashtirish bosqichida",
    };
    return { label: labels[locale] || labels.de, isMixed: false };
  }

  return null;
}

export function PlanningNoticeBanner({
  locale,
  variant = "planned",
  className,
}: PlanningNoticeBannerProps) {
  const copy = NOTICE_COPY[variant][locale] || NOTICE_COPY[variant].de;
  const isRtl = locale === "ar";

  return (
    <div
      dir={isRtl ? "rtl" : undefined}
      role="note"
      className={cn(
        "rounded-2xl border border-[#C5A56A]/45 bg-[#FAF8F3] px-5 py-4 sm:px-6 sm:py-5 shadow-xs",
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-3.5">
        <div className="w-9 h-9 rounded-full bg-[#18261C] text-[#D4B982] flex items-center justify-center shrink-0 mt-0.5">
          <Info className="w-4.5 h-4.5" />
        </div>
        <div className="flex-1 space-y-1.5 text-left">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B7242]">
            <span>{copy.badge}</span>
          </div>
          <h3 className="text-[15px] sm:text-[16px] font-bold text-[#18261C] leading-snug">
            {copy.title}
          </h3>
          <p className="text-[13.5px] sm:text-[14px] text-[#354439] leading-relaxed">
            {copy.body}
          </p>
          <div className="pt-1">
            <a
              href="https://my-bandscheibe.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#18261C] hover:text-[#8B7242] underline underline-offset-4 decoration-[#C5A56A] transition-colors"
            >
              <span>{copy.activePracticeLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

