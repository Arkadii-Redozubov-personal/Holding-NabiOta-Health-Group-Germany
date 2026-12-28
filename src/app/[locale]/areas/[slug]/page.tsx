import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, CheckCircle2, Award, Stethoscope, Building2 } from "@/lib/icons";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { BusinessCard } from "@/components/ui/BusinessCard";
import { PageHero } from "@/components/layout/PageHero";
import { businessAreas } from "@/data/areas";
import { MedizinischeFachbereichePageComponent } from "@/components/pages/MedizinischeFachbereichePageComponent";
import { DiagnostikPageComponent } from "@/components/pages/DiagnostikPageComponent";
import { RehabilitationPageComponent } from "@/components/pages/RehabilitationPageComponent";
import { PflegePageComponent } from "@/components/pages/PflegePageComponent";
import { BeratungPageComponent } from "@/components/pages/BeratungPageComponent";
import { InternationalPageComponent } from "@/components/pages/InternationalPageComponent";
import { SupportedLocale, getDictionary, getLocalePath } from "@/lib/i18n";
import { Metadata } from "next";
import { getLocaleAlternates } from "@/lib/seo";

export function generateStaticParams() {
  return businessAreas.map((area) => ({ slug: area.slug }));
}

interface LocalizedAreaDetailProps {
  params: Promise<{ locale: SupportedLocale; slug: string }>;
}

const areaTitles: Record<string, Record<SupportedLocale, string>> = {
  "medizinische-fachbereiche": {
    de: "Medizinische Fachbereiche",
    en: "Medical Departments",
    ru: "Медицинские направления",
    tr: "Tıbbi Uzmanlık Alanları",
    ar: "الأقسام الطبية التخصصية",
    uz: "Tibbiyot yo'nalishlari",
  },
  "diagnostik": {
    de: "Diagnostik",
    en: "Diagnostics",
    ru: "Диагностика",
    tr: "Tanı & Teşhis",
    ar: "التشخيص والتحاليل",
    uz: "Diagnostika",
  },
  "rehabilitation": {
    de: "Rehabilitation",
    en: "Rehabilitation",
    ru: "Реабилитация",
    tr: "Rehabilitasyon",
    ar: "إعادة التأهيل",
    uz: "Reabilitatsiya",
  },
  "pflege": {
    de: "Pflege & Betreuung",
    en: "Care & Support",
    ru: "Уход и забота",
    tr: "Hasta Bakımı & Destek",
    ar: "التمريض والرعاية المنزلية",
    uz: "Parvarish va qo'llab-quvvatlash",
  },
  "beratung-projektentwicklung": {
    de: "Beratung & Services",
    en: "Consulting & Services",
    ru: "Консалтинг и развитие проектов",
    tr: "Danışmanlık & Hizmetler",
    ar: "الاستشارات والخدمات",
    uz: "Konsalting va xizmatlar",
  },
  "internationale-kooperationen": {
    de: "Internationale Kooperationen",
    en: "International Partnerships",
    ru: "Международная деятельность",
    tr: "Uluslararası İş Birlikleri",
    ar: "التعاون الدولي والكوادر",
    uz: "Xalqaro hamkorlik",
  },
};

const areaDescriptions: Record<string, Partial<Record<SupportedLocale, string>>> = {
  "medizinische-fachbereiche": {
    en: "Outpatient MVZ medical centers, neurosurgery, orthopedics, primary care, and specialized clinics across Germany within the NabiOta® Health Group.",
    ru: "Многопрофильные амбулаторные центры MVZ, нейрохирургия, ортопедия, семейная медицина и специализированные клиники NabiOta® Health Group в Германии.",
    tr: "NabiOta® Health Group bünyesinde ayakta tedavi MVZ tıp merkezleri, beyin ve sinir cerrahisi, ortopedi ve aile hekimliği hizmetleri.",
    ar: "مراكز الرعاية الطبية المتنقلة MVZ، جراحة الأعصاب والعمود الفقري، طب العظام والرعاية الأولية ضمن مجموعة NabiOta® الصحية في ألمانيا.",
    uz: "Germaniyadagi NabiOta® Health Group tarkibidagi MVZ ambulatoriya markazlari, neyroxirurgiya, ortopediya va ixtisoslashgan klinikalar.",
  },
  "diagnostik": {
    en: "High-precision 3T MRI, CT, radiology, laboratory diagnostics, and preventive medical screening by NabiOta Diagnostics.",
    ru: "Высокоточная МРТ 3 Тесла, КТ, лучевая и лабораторная диагностика, а также профилактические чекапы от NabiOta Diagnostics в Германии.",
    tr: "NabiOta Diagnostics tarafından 3 Tesla MR, BT, radyoloji, laboratuvar tanısı ve kapsamlı koruyucu sağlık taramaları.",
    ar: "تصوير بالرنين المغناطيسي 3 تسلا، الأشعة المقطعية، التحاليل المخبرية والفحوصات الوقائية الدقيقة من NabiOta Diagnostics.",
    uz: "NabiOta Diagnostics tomonidan yuqori aniqlikdagi 3T MRT, KT, laboratoriya diagnostikasi va profilaktik tekshiruvlar.",
  },
  "rehabilitation": {
    en: "Outpatient and inpatient orthopedic, neurological, and post-surgical rehabilitation concepts in Germany by NabiOta Rehabilitation.",
    ru: "Амбулаторная и стационарная ортопедическая, неврологическая и послеоперационная реабилитация в Германии от NabiOta Rehabilitation.",
    tr: "NabiOta Rehabilitation ile ortopedik, nörolojik ve ameliyat sonrası ayakta veya yatarak rehabilitasyon programları.",
    ar: "برامج التأهيل الطبي العظمي والعصبي وما بعد الجراحة في ألمانيا من مجموعة NabiOta لإعادة التأهيل.",
    uz: "NabiOta Rehabilitation tomonidan Germaniyada ortopedik, nevrologik va operatsiyadan keyingi reabilitatsiya dasturlari.",
  },
  "pflege": {
    en: "Compassionate outpatient nursing care, homecare medical supplies, and Sanitätshaus services across North Rhine-Westphalia.",
    ru: "Выездной сестринский уход (патронаж), снабжение медицинскими изделиями HomeCare и ортопедические салоны Sanitätshaus в Германии.",
    tr: "Kuzey Ren-Vestfalya'da evde bakım (Pflege), HomeCare medikal tedarik ve Sanitätshaus ortopedi çözümleri.",
    ar: "خدمات التمريض والرعاية المنزلية، وتوفير المستلزمات الطبية HomeCare، ومنتجات العظام والطوارئ الصحية في ألمانيا.",
    uz: "Germaniyada uyda hamshiralik parvarishi, HomeCare tibbiy vositalar ta'minoti va Sanitätshaus xizmatlari.",
  },
  "beratung-projektentwicklung": {
    en: "Turnkey medical real estate development, MVZ planning, clinical architecture, radiation protection, and healthcare consulting in Germany.",
    ru: "Проектирование и развитие медицинских объектов под ключ, планирование MVZ и клиник, консалтинг в сфере здравоохранения Германии.",
    tr: "Almanya'da anahtar teslim hastane ve klinik gayrimenkul geliştirme, MVZ planlama ve sağlık sektörü danışmanlığı.",
    ar: "تطوير العقارات الطبية المتكاملة، وتخطيط المراكز الطبية والعيادات، والاستشارات الهندسية والتشغيلية في ألمانيا.",
    uz: "Germaniyada tibbiy ko'chmas mulkni kalit topshirish asosida rivojlantirish, MVZ va klinikalar konsaltingi.",
  },
  "internationale-kooperationen": {
    en: "Global healthcare partnerships, medical workforce recruitment, clinical knowledge transfer, and international patient support by NabiOta®.",
    ru: "Международное медицинское партнёрство, привлечение медицинского персонала, трансфер знаний и сопровождение иностранных пациентов.",
    tr: "Uluslararası sağlık iş birlikleri, uzman hekim/hemşire istihdamı, klinik eğitim ve yurt dışı hasta koordinasyonu.",
    ar: "شراكات الرعاية الصحية الدولية، استقطاب الكوادر الطبية، نقل المعرفة السريرية، وخدمات المرضى الدوليين.",
    uz: "Xalqaro tibbiy hamkorlik, tibbiyot kadrlarini jalb qilish, klinik tajriba almashish va xorijiy bemorlarni qo'llab-quvvatlash.",
  },
};

export async function generateMetadata({ params }: LocalizedAreaDetailProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const area = businessAreas.find((a) => a.slug === slug);
  const notFoundText =
    locale === "tr"
      ? "Faaliyet alanı bulunamadı"
      : locale === "ar"
      ? "القسم غير موجود"
      : locale === "ru"
      ? "Направление не найдено"
      : locale === "uz"
      ? "Yo'nalish topilmadi"
      : locale === "en"
      ? "Area not found"
      : "Bereich nicht gefunden";
  if (!area) return { title: notFoundText };

  const displayTitle = areaTitles[slug]?.[locale] || area.title;
  const displayDescription = areaDescriptions[slug]?.[locale] || area.description;

  return {
    title: `${displayTitle} | NabiOta® Health Group`,
    description: displayDescription,
    alternates: getLocaleAlternates(locale, `areas/${slug}`),
  };
}

export default async function LocalizedAreaDetailPage({ params }: LocalizedAreaDetailProps) {
  const { locale, slug } = await params;
  const area = businessAreas.find((a) => a.slug === slug);
  const dict = getDictionary(locale);

  if (!area) {
    notFound();
  }

  if (slug === "medizinische-fachbereiche") {
    return <MedizinischeFachbereichePageComponent locale={locale} />;
  }

  if (slug === "diagnostik") {
    return <DiagnostikPageComponent locale={locale} />;
  }

  if (slug === "rehabilitation") {
    return <RehabilitationPageComponent locale={locale} />;
  }

  if (slug === "pflege") {
    return <PflegePageComponent locale={locale} />;
  }

  if (slug === "beratung-projektentwicklung") {
    return <BeratungPageComponent locale={locale} />;
  }

  if (slug === "internationale-kooperationen") {
    return <InternationalPageComponent locale={locale} />;
  }

  const relatedAreas = businessAreas.filter((a) => a.slug !== slug).slice(0, 3);

  const isRu = locale === "ru";
  const isEn = locale === "en";
  const isTr = locale === "tr";
  const isAr = locale === "ar";
  const isUz = locale === "uz";

  const displayTitle = areaTitles[slug]?.[locale] || area.title;

  const areaBadges = [
    {
      icon: <Award className="w-5 h-5 text-[#ECCF96]" />,
      title: isRu ? "Высокие" : isEn ? "Highest" : isTr ? "En Yüksek" : isAr ? "أعلى" : isUz ? "Eng yuqori" : "Höchste",
      sub: isRu ? "Стандарты" : isEn ? "Standards" : isTr ? "Standartlar" : isAr ? "المعايير" : isUz ? "Standartlar" : "Standards",
    },
    {
      icon: <Stethoscope className="w-5 h-5 text-[#ECCF96]" />,
      title: isRu ? "Врачебная" : isEn ? "Medical" : isTr ? "Uzman Tıbbi" : isAr ? "خبرة طبية" : isUz ? "Ixtisoslashgan" : "Fachärztliche",
      sub: isRu ? "Экспертиза" : isEn ? "Expertise" : isTr ? "Uzmanlık" : isAr ? "تخصصية" : isUz ? "Ekspertiza" : "Expertise",
    },
    {
      icon: <Building2 className="w-5 h-5 text-[#ECCF96]" />,
      title: isRu ? "В составе" : isEn ? "Group" : isTr ? "Holding" : isAr ? "ضمن شبكة" : isUz ? "Xolding" : "Holding",
      sub: isRu ? "Холдинга" : isEn ? "Network" : isTr ? "Ağı" : isAr ? "المجموعة" : isUz ? "Tarkibida" : "Verbund",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header currentLocale={locale} />
      <main className="flex-1 pb-20">
        {/* Hero Section */}
        <PageHero
          title={displayTitle}
          description={area.description}
          imageSrc={area.image || "/images/heroes/hero-areas.webp"}
          badges={areaBadges}
        />

        {/* Overview & Image Section */}
        <section className="py-16 sm:py-20 bg-[#FAF8F5]">
          <Container size="wide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border border-forest-900/10">
                <Image
                  src={area.image}
                  alt={area.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="lg:col-span-6 space-y-6">
                <h2 className="font-display text-3xl sm:text-4xl text-forest-950 leading-tight">
                  {isRu
                    ? "Высокотехнологичная медицинская помощь немецкого качества"
                    : isEn
                    ? "Structured Healthcare Excellence according to German Standards"
                    : isTr
                    ? "Alman Standartlarında Yapılandırılmış Üst Düzey Sağlık Hizmeti"
                    : isAr
                    ? "رعاية صحية متقدمة ومنظمة وفق أعلى المعايير الألمانية"
                    : isUz
                    ? "Nemis standartlari bo'yicha yuqori texnologiyali tibbiy xizmat"
                    : "Strukturierte Spitzenversorgung nach deutschen Standards"}
                </h2>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
                  {area.fullDescription || area.description}
                </p>

                {area.stats && (
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-forest-900/10">
                    {area.stats.map((stat, idx) => (
                      <div key={idx} className="flex flex-col">
                        <span className="font-display text-2xl sm:text-3xl text-gold-600 font-semibold">
                          {stat.value}
                        </span>
                        <span className="text-xs text-text-secondary font-medium mt-0.5">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* Key Services & Advantages */}
        <section className="py-16 sm:py-20 bg-white border-y border-forest-900/10">
          <Container size="wide">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {area.keyServices && (
                <div>
                  <h3 className="font-display text-2xl text-forest-950 mb-6">
                    {isRu
                      ? "Ключевые направления"
                      : isEn
                      ? "Core Capabilities"
                      : isTr
                      ? "Temel Hizmet Alanları"
                      : isAr
                      ? "مجالات الخدمات الرئيسية"
                      : isUz
                      ? "Asosiy yo'nalishlar"
                      : "Leistungsschwerpunkte"}
                  </h3>
                  <div className="space-y-3.5">
                    {area.keyServices.map((svc, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-forest-950">
                          {svc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {area.advantages && (
                <div>
                  <h3 className="font-display text-2xl text-forest-950 mb-6">
                    {isRu
                      ? "Преимущества в составе холдинга"
                      : isEn
                      ? "Group Advantages"
                      : isTr
                      ? "Holding Bünyesindeki Avantajlarınız"
                      : isAr
                      ? "مزايا الانضمام إلى شبكة المجموعة"
                      : isUz
                      ? "Xolding tarkibidagi afzalliklaringiz"
                      : "Ihre Vorteile im Verbund"}
                  </h3>
                  <div className="space-y-3.5">
                    {area.advantages.map((adv, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-text-secondary">
                          {adv}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* CTA Banner */}
            <div className="mt-16 p-8 rounded-xl bg-forest-900 text-ivory-50 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="font-display text-2xl mb-1">
                  {isRu
                    ? `Хотите узнать больше о направлении «${displayTitle}»?`
                    : isEn
                    ? `Would you like to learn more about ${displayTitle}?`
                    : isTr
                    ? `${displayTitle} hakkında daha fazla bilgi almak ister misiniz?`
                    : isAr
                    ? `هل ترغبون في معرفة المزيد عن ${displayTitle}؟`
                    : isUz
                    ? `«${displayTitle}» yo'nalishi haqida ko'proq bilmoqchimisiz?`
                    : `Möchten Sie mehr über ${displayTitle} erfahren?`}
                </h4>
                <p className="text-xs sm:text-sm text-ivory-200/80">
                  {isRu
                    ? "Наша команда с радостью ответит на ваши индивидуальные вопросы и обсудит возможности сотрудничества."
                    : isEn
                    ? "Our team is at your disposal to answer questions and discuss partnership options."
                    : isTr
                    ? "Ekibimiz özel sorularınızı yanıtlamaktan ve iş birliği olanaklarını görüşmekten memnuniyet duyacaktır."
                    : isAr
                    ? "يسعد فريقنا الإجابة عن كافة استفساراتكم وبحث فرص التعاون المشترك معكم."
                    : isUz
                    ? "Bizning jamoamiz savollaringizga mamnuniyat bilan javob beradi va hamkorlik imkoniyatlarini muhokama qiladi."
                    : "Unser Team beantwortet gerne Ihre individuellen Fragen und Kooperationsanfragen."}
                </p>
              </div>
              <Button variant="gold-solid" size="md" href={getLocalePath(locale, "contact")}>
                {dict.nav.contactCta}
              </Button>
            </div>
          </Container>
        </section>

        {/* Related Areas */}
        <section className="py-16 sm:py-20 bg-[#FAF8F5]">
          <Container size="wide">
            <h3 className="font-display text-2xl sm:text-3xl text-forest-950 mb-8">
              {isRu
                ? "Другие направления холдинга"
                : isEn
                ? "Related Divisions"
                : isTr
                ? "Holdingin Diğer Faaliyet Alanları"
                : isAr
                ? "قطاعات المجموعة الأخرى"
                : isUz
                ? "Xoldingning boshqa yo'nalishlari"
                : "Weitere Unternehmensbereiche"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {relatedAreas.map((rel) => (
                <BusinessCard key={rel.id} area={rel} currentLocale={locale} />
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer currentLocale={locale} />
    </div>
  );
}
