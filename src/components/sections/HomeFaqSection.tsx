"use client";

import React, { useState } from "react";
import { Plus, Minus } from "@/lib/icons";
import { SupportedLocale } from "@/lib/i18n";
import { applyNamespaceOverrides } from "@/lib/cms/cms-engine";

interface HomeFaqSectionProps {
  currentLocale?: SupportedLocale;
}

export function HomeFaqSection({ currentLocale = "de" }: HomeFaqSectionProps) {
  const isRu = currentLocale === "ru";
  const isTr = currentLocale === "tr";
  const isAr = currentLocale === "ar";
  const isUz = currentLocale === "uz";
  const isEn = currentLocale === "en";

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const baseFaq = {
    title: isRu
      ? "Всё о NabiOta® Health Group"
      : isTr
        ? "NabiOta® Health Group Hakkında Merak Edilenler"
        : isAr
          ? "كل ما تريد معرفته عن مجموعة نابي أوتا الصحية"
          : isUz
            ? "NabiOta® Health Group haqida ma'lumotlar"
            : isEn
              ? "Insights into NabiOta® Health Group"
              : "Wissenswertes über die NabiOta® Health Group",
    desc: isRu
      ? "Ответы на главные вопросы о структуре холдинга, приеме пациентов, партнерстве и медицинских стандартах."
      : isTr
        ? "Holding yapımız, hasta kabulleri, ortaklık modelleri ve tıbbi kalite standartlarımız hakkındaki temel soruların yanıtları."
        : isAr
          ? "إجابات شاملة على الأسئلة الرئيسية حول هيكل المجموعة، استقبال المرضى، الشراكات الطبية والمعايير السريرية."
          : isUz
            ? "Xolding tuzilmasi, bemorlarni qabul qilish, hamkorlik va tibbiy sifat standartlari bo'yicha asosiy savollarga javoblar."
            : isEn
              ? "Answers to key questions regarding our medical network, patient admissions, partnerships, and clinical standards."
              : "Antworten auf die wichtigsten Fragen rund um unsere Unternehmensbereiche, Patientenversorgung, Kooperationen und Qualitätsstandards.",
    contactCtaText: isRu
      ? "Остались вопросы? Свяжитесь с нами"
      : isTr
        ? "Başka sorularınız mı var? Bize ulaşın"
        : isAr
          ? "هل لديك أسئلة أخرى؟ تواصل معنا مباشرة"
          : isUz
            ? "Yana savollaringiz bormi? Biz bilan bog'laning"
            : isEn
              ? "Have more questions? Get in touch"
              : "Haben Sie weitere Fragen? Kontaktieren Sie uns",
    items: [
      {
        q: isRu
          ? "Какие направления объединяет холдинг NabiOta® Health Group Germany?"
          : isTr
            ? "NabiOta® Health Group Germany hangi alanları bünyesinde birleştiriyor?"
            : isAr
              ? "ما هي القطاعات الطبية التي تجمعها مجموعة نابي أوتا الصحية ألمانيا؟"
              : isUz
                ? "NabiOta® Health Group Germany xoldingi qaysi sohalarni birlashtiradi?"
                : isEn
                  ? "Which divisions are united under NabiOta® Health Group Germany?"
                  : "Welche Unternehmensbereiche vereint die NabiOta® Health Group Germany?",
        a: isRu
          ? "NabiOta® Health Group Germany GmbH (г. Мёнхенгладбах) — управляющая холдинговая компания. В настоящее время действующий прием пациентов ведет партнерский праксис нейрохирургии (Dr. med. K. Fischer-Rahimov & Kollegen, my-bandscheibe.de). Следующие целевые направления группы находятся в стадии планирования, лицензирования и создания (прием пациентов по ним пока не ведется): медицинские центры MVZ, диагностика, реабилитация, патронаж HomeCare, ортопедический салон Sanitätshaus и аптека, а также корпоративные подразделения Medical Recruitment Services и Real Estate."
          : isTr
            ? "Mönchengladbach merkezli NabiOta® Health Group Germany GmbH bir yönetim ve holding şirketidir. Halihazırda aktif hasta kabulü yalnızca iş birliği yaptığımız Nöroşirürji Muayenehanesi (my-bandscheibe.de) tarafından yürütülmektedir. Planlanan diğer grup birimleri (MVZ merkezleri, ileri tanı, rehabilitasyon, HomeCare evde bakım, medikal market, eczane ve ihtisas kliniği) şu anda planlama ve ruhsatlandırma aşamasındadır (henüz aktif hasta kabulü yoktur)."
            : isAr
              ? "شركة NabiOta® Health Group Germany GmbH في مونشنغلادباخ هي شركة قابضة وإدارية. يقتصر الاستقبال النشط للمرضى حالياً على عيادة جراحة الأعصاب الشريكة (my-bandscheibe.de). أما القطاعات الأخرى المخطط لها (مراكز MVZ، التشخيص، التأهيل، الرعاية المنزلية، المتجر الطبي، الصيدلية والمستشفى) فهي حالياً قيد التخطيط والترخيص ولم يبدأ التشغيل السريري الفعلي لها بعد."
              : isUz
                ? "Myonxengladbaxdagi NabiOta® Health Group Germany GmbH — boshqaruv xolding kompaniyasidir. Hozirda bemorlarni faol qabul qilish faqat hamkor Neyroxirurgiya amaliyoti (my-bandscheibe.de) tomonidan olib borilmoqda. Qolgan maqsadli bo'limlar (MVZ markazlari, diagnostika, reabilitatsiya, HomeCare, tibbiy buyumlar va dorixona, klinika) hozirda rejalashtirish va litsenziyalash bosqichida (hali bemor qabuli boshlanmagan)."
                : isEn
                  ? "NabiOta® Health Group Germany GmbH in Mönchengladbach is a healthcare holding and management company. Active patient care is currently operated solely by the partnering Neurosurgery Practice (Dr. med. K. Fischer-Rahimov & Kollegen, my-bandscheibe.de). All further planned divisions—including MVZ centers, diagnostics, outpatient rehabilitation, HomeCare, medical supply, pharmacy, and inpatient clinics—are currently in planning and development and do not yet treat patients."
                  : "Die NabiOta® Health Group Germany GmbH mit Sitz in Mönchengladbach ist eine Holding- und Managementgesellschaft. Aktiv in der Patientenversorgung tätig ist derzeit die kooperierende Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen, my-bandscheibe.de). Die weiteren geplanten Gesellschaften und Bereiche — MVZ-Zentren, Diagnostik, Rehabilitation, HomeCare-Pflege, Sanitätshaus, Pharmazie sowie Fachklinik (§ 30 GewO) — befinden sich derzeit in der Planung bzw. im Aufbau und führen noch keinen aktiven Betrieb durch.",
      },
      {
        q: isRu
          ? "Как записаться на прием и какие подразделения уже открыты?"
          : isTr
            ? "Randevu nasıl alınır ve şu anda hangi birimler aktiftir?"
            : isAr
              ? "كيف يمكن حجز موعد وما هي المرافق النشطة حالياً؟"
              : isUz
                ? "Qabulga qanday yozilish mumkin va hozirda qaysi bo'limlar faol?"
                : isEn
                  ? "How do I book an appointment and which units are currently open?"
                  : "Welche Einrichtung ist aktuell geöffnet und wie kann man einen Termin vereinbaren?",
        a: isRu
          ? "Сейчас открыта и принимает пациентов только Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) в Мёнхенгладбахе, Фирзене и Дюссельдорфе — запись осуществляется напрямую через сайт my-bandscheibe.de. Новые подразделения холдинга (MVZ, диагностика, реабилитация, уход, ортопедический салон, аптека) откроют запись только после завершения этапа создания и получения лицензий."
          : isTr
            ? "Şu anda yalnızca Mönchengladbach, Viersen ve Düsseldorf'ta hizmet veren Praxis für Neurochirurgie aktiftir; randevular doğrudan my-bandscheibe.de üzerinden alınmaktadır. Holdingin diğer sağlık birimleri (MVZ, tanı, rehabilitasyon, evde bakım, medikal market, eczane) kurulum ve ruhsat süreçleri tamamlandığında hasta kabulüne başlayacaktır."
            : isAr
              ? "تستقبل المرضى حالياً عيادة جراحة الأعصاب (Praxis für Neurochirurgie) فقط في مونشنغلادباخ وفيرزن ودوسلدورف عبر موقعها my-bandscheibe.de. ولن تفتح بقية قطاعات المجموعة (MVZ والتشخيص والتأهيل والتمريض والصيدلية) أبوابها للمرضى إلا بعد استكمال التأسيس والحصول على التراخيص اللازمة."
              : isUz
                ? "Hozirda faqat Myonxengladbax, Firzen va Dyusseldorfdagi Praxis für Neurochirurgie bemorlarni qabul qilmoqda — qabulga yozilish to'g'ridan-to'g'ri my-bandscheibe.de sayti orqali amalga oshiriladi. Xoldingning yangi bo'limlari (MVZ, diagnostika, reabilitatsiya, parvarish, dorixona) tashkil etish va litsenziyalash yakunlangandan so'ng ochiladi."
                : isEn
                  ? "Currently, only the Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) in Mönchengladbach, Viersen, and Düsseldorf is open and accepting patients directly via my-bandscheibe.de. Future holding units (MVZ centers, diagnostics, rehab, nursing, medical supply, and pharmacy) will open appointment scheduling once licensed and launched."
                  : "Derzeit ist ausschließlich die Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) an den Standorten Mönchengladbach, Viersen und Düsseldorf aktiv — Termine können direkt über my-bandscheibe.de vereinbart werden. Die geplanten Einrichtungen (MVZ, Diagnostik, Rehabilitation, Pflege, Sanitätshaus und Apotheke) nehmen erst nach Abschluss der Genehmigungs- und Aufbauphase Termine an.",
      },
      {
        q: isRu
          ? "Работают ли учреждения с государственными и частными страховками (GKV / PKV)?"
          : isTr
            ? "Devlet (GKV) ve özel (PKV) sağlık sigortaları ile çalışılıyor mu?"
            : isAr
              ? "ما هو وضع التعامل مع التأمين الصحي الحكومي (GKV) والخاص (PKV)؟"
              : isUz
                ? "Davlat (GKV) va xususiy (PKV) tibbiy sug'urtalar bilan ishlash qanday yo'lga qo'yiladi?"
                : isEn
                  ? "What is the status regarding statutory (GKV) and private (PKV) insurance?"
                  : "Wie ist der Stand bei gesetzlicher (GKV) und privater Krankenversicherung (PKV)?",
        a: isRu
          ? "Действующий праксис нейрохирургии (my-bandscheibe.de) ведет прием пациентов по немецким стандартам GKV и PKV. Для новых планируемых подразделений (MVZ, диагностика, реабилитация, HomeCare, Sanitätshaus, аптека) получение соответствующих допусков и договоров с кассами запланировано на этап ввода в эксплуатацию — на данный момент эти подразделения еще не открыты."
          : isTr
            ? "Aktif Nöroşirürji Muayenehanesi (my-bandscheibe.de) halihazırda GKV ve PKV kapsamında hizmet vermektedir. Planlama aşamasındaki yeni birimler (MVZ, tanı, rehabilitasyon, bakım, medikal market, eczane) için ilgili sigorta onayları tesisler faaliyete geçtiğinde yürürlüğe girecektir."
            : isAr
              ? "تتعامل عيادة جراحة الأعصاب النشطة حالياً (my-bandscheibe.de) مع التأمين الحكومي (GKV) والخاص (PKV). أما القطاعات الجديدة قيد التخطيط (MVZ، التشخيص، التأهيل، الرعاية، المتجر الطبي، الصيدلية) فستبدأ التعاقدات والقبول التأميني بعد صدور التراخيص الرسمية وبدء التشغيل."
              : isUz
                ? "Faol Neyroxirurgiya amaliyoti (my-bandscheibe.de) hozirda GKV va PKV bemorlarini qabul qiladi. Rejadagi yangi bo'limlar (MVZ, diagnostika, reabilitatsiya, parvarish, tibbiy buyumlar, dorixona) uchun tegishli ruxsatnomalar va sug'urta shartnomalari bo'limlar ishga tushgandan so'ng rasmiylashtiriladi."
                : isEn
                  ? "The active Neurosurgery Practice (my-bandscheibe.de) treats statutory (GKV) and private (PKV) patients. For the new planned holding divisions (MVZ centers, diagnostics, rehab, nursing, medical supply, pharmacy), statutory and private accreditations are part of the planned rollout and will only take effect upon official launch."
                  : "Die bereits aktive Praxis für Neurochirurgie (my-bandscheibe.de) behandelt gesetzlich (GKV) und privat (PKV) versicherte Patienten. Für die im Aufbau befindlichen Bereiche (MVZ, Diagnostik, Rehabilitation, Pflege, Sanitätshaus, Apotheke) werden entsprechende Zulassungen und Kassenverträge erst im Rahmen der behördlichen Genehmigung und Betriebsaufnahme beantragt und bestehen derzeit noch nicht.",
      },
      {
        q: isRu
          ? "Какие возможности холдинг предлагает врачам, клиникам и инвесторам?"
          : isTr
            ? "Holding; hekimlere, kliniklere ve yatırımcılara hangi iş birliği fırsatlarını sunuyor?"
            : isAr
              ? "ما هي فرص التعاون والشراكة التي تقدمها المجموعة للأطباء والمستشفيات والمستثمرين؟"
              : isUz
                ? "Xolding shifokorlar, klinikalar va investorlarga qanday hamkorlik imkoniyatlarini taklif etadi?"
                : isEn
                  ? "What partnership models does NabiOta offer to doctors, clinics, and investors?"
                  : "Welche Kooperationsmöglichkeiten gibt es für Ärzte, Kliniken und Partner?",
        a: isRu
          ? "Мы предлагаем практикующим врачам преемственность практик, гибкие форматы работы в структуре MVZ, избавление от административной нагрузки и доступ к передовому оборудованию. Для клиник и инвесторов мы выступаем надежным партнером по совместному управлению, девелопменту медицинских комплексов и трансграничному медицинскому сотрудничеству."
          : isTr
            ? "Uzman hekimlere muayenehane devri ve sürekliliği, MVZ ağı bünyesinde esnek çalışma modelleri, tam idari yükten muafiyet ve en son teknolojiye erişim imkanı sunuyoruz. Belediyeler, hastane yönetimleri ve sağlık yatırımcıları için geleceğe dönük sağlık kampüsleri ve medikal projeler geliştiriyoruz."
            : isAr
              ? "نوفر للأطباء الاستشاريين نماذج استلام العيادات والشراكة، والعمل المرن ضمن شبكة MVZ مع التحرر التام من الأعباء الإدارية والوصول لأحدث التجهيزات. كما نقوم بتطوير مجمعات ومشاريع صحية مستقبلية بالشراكة مع الهيئات والمستثمرين."
              : isUz
                ? "Biz amaliyotchi shifokorlarga tibbiy amaliyotlarni o'tkazish, MVZ tarmog'ida moslashuvchan ishlash shartlari, ma'muriy yuklamalardan to'liq xalos bo'lish va eng ilg'or uskunalar bilan ishlash imkonini beramiz. Klinikalar, munitsipalitetlar va investorlar uchun esa zonaviy tibbiy kampuslar va istiqbolli sog'liqni saqlash loyihalarini muvaffaqiyatli rivojlantiramiz."
                : isEn
                  ? "We offer established practitioners and specialists attractive practice succession solutions, flexible employment within our MVZ network, full administrative relief, and modern infrastructure. For municipalities, institutional owners, and healthcare investors, we engineer future-ready healthcare campuses."
                  : "Wir bieten etablierten Fachärzten und Nachwuchsmedizinern attraktive Praxisübernahmen, Kooperationen im MVZ-Verbund, modernste apparative Infrastruktur und administrative Entlastung. Für Kommunen und Investoren entwickeln wir zukunftsfähige Gesundheitscampus-Projekte.",
      },
      {
        q: isRu
          ? "Где расположены подразделения и клиники группы NabiOta®?"
          : isTr
            ? "NabiOta® grubunun tesisleri ve merkezleri nerede yer almaktadır?"
            : isAr
              ? "أين تقع مرافق وفروع مجموعة نابي أوتا الصحية؟"
              : isUz
                ? "NabiOta® guruhining bo'linmalari va klinikalar qayerda joylashgan?"
                : isEn
                  ? "Where are the locations and facilities of the healthcare group located?"
                  : "Wo befinden sich die Standorte der Unternehmensgruppe?",
        a: isRu
          ? "Штаб-квартира холдинга расположена в городе Мёнхенгладбах (Aachener Straße 114). Действующий праксис нейрохирургии (my-bandscheibe.de) принимает пациентов в Мёнхенгладбахе (Bismarckstr. 106), Фирзене (Theodor-Heuss-Platz 10) и Дюссельдорфе (Münsterstr. 519). Новые запланированные подразделения и центры группы развиваются в регионе Рейн-Рур."
          : isTr
            ? "Holdingimizin merkezi Mönchengladbach'tadır (Aachener Straße 114). Aktif Nöroşirürji Muayenehanesi (my-bandscheibe.de) Mönchengladbach (Bismarckstr. 106), Viersen (Theodor-Heuss-Platz 10) ve Düsseldorf'ta (Münsterstr. 519) hizmet vermektedir. Planlanan yeni birimler Ren-Ruhr bölgesinde hazırlanmaktadır."
            : isAr
              ? "يقع المقر الرئيسي في مونشنغلادباخ (Aachener Straße 114). وتعمل عيادة جراحة الأعصاب النشطة (my-bandscheibe.de) في مونشنغلادباخ (Bismarckstr. 106) وفيرزن (Theodor-Heuss-Platz 10) ودوسلدورف (Münsterstr. 519)، بينما يجري تطوير المشاريع الجديدة في منطقة الراين-روهر."
              : isUz
                ? "Xolding bosh qarorgohi Myonxengladbaxda (Aachener Straße 114) joylashgan. Faol Neyroxirurgiya amaliyoti (my-bandscheibe.de) Myonxengladbax (Bismarckstr. 106), Firzen (Theodor-Heuss-Platz 10) va Dyusseldorfda (Münsterstr. 519) ishlaydi. Rejalashtirilgan yangi bo'limlar Reyn-Rur hududida tayyorlanmoqda."
                : isEn
                  ? "Our administrative headquarters are in Mönchengladbach (Aachener Straße 114). The active Neurosurgery Practice (my-bandscheibe.de) operates in Mönchengladbach (Bismarckstr. 106), Viersen (Theodor-Heuss-Platz 10), and Düsseldorf (Münsterstr. 519). Additional planned group divisions are currently being developed in the Rhine-Ruhr region."
                  : "Unser Hauptsitz befindet sich in Mönchengladbach (Aachener Straße 114). Bereits aktiv behandelt die Praxis für Neurochirurgie (my-bandscheibe.de) an den Standorten Mönchengladbach (Bismarckstr. 106), Viersen (Theodor-Heuss-Platz 10) und Düsseldorf (Münsterstr. 519). Weitere geplante Standorte befinden sich in der Vorbereitung.",
      },
      {
        q: isRu
          ? "Какие стандарты лежат в основе развития холдинга?"
          : isTr
            ? "Holding hangi kalite ve planlama standartlarını esas alıyor?"
            : isAr
              ? "ما هي المعايير التي تعتمد عليها المجموعة في تخطيط مشاريعها؟"
              : isUz
                ? "Xolding o'z loyihalarini rivojlantirishda qanday standartlarga tayanadi?"
                : isEn
                  ? "Which quality and compliance standards guide the group's development?"
                  : "Welche Qualitäts- und Compliance-Standards leiten die Entwicklung?",
        a: isRu
          ? "Вся структура развивается в соответствии с требованиями немецкого медицинского и конкурентного законодательства (SGB V, GewO, ApoG, UWG, HWG). Медицинская деятельность новых подразделений начнется только после прохождения всех проверок и получения официальных разрешений."
          : isTr
            ? "Tüm projeler Alman sağlık ve rekabet hukuku çerçevesinde (SGB V, GewO, ApoG) planlanmaktadır. Yeni tesislerin tıbbi faaliyeti yalnızca gerekli tüm resmi onay ve ruhsatların alınmasından sonra başlayacaktır."
            : isAr
              ? "تُخطط كافة مشاريع المجموعة وفقاً للمتطلبات القانونية والتنظيمية الألمانية في القطاع الصحي، ولن يبدأ أي نشاط سريري في المنشآت الجديدة إلا بعد الحصول على جميع التراخيص والاعتمادات الرسمية."
              : isUz
                ? "Barcha loyihalar Germaniya sog'liqni saqlash va raqobat qonunchiligi talablariga muvofiq rejalashtirilmoqda. Yangi bo'limlarda tibbiy faoliyat faqat barcha rasmiy ruxsatnomalar olingandan keyingina boshlanadi."
                : isEn
                  ? "All concepts are structured in accordance with German healthcare and regulatory requirements. Clinical operations of new facilities will commence only after all statutory permits and accreditations have been granted."
                  : "Alle Konzepte werden entlang den deutschen gesundheits- und berufsrechtlichen Anforderungen entwickelt. Die Aufnahme eines aktiven medizinischen Betriebs neuer Einrichtungen erfolgt ausschließlich nach Erteilung sämtlicher erforderlicher behördlicher Genehmigungen und Zulassungen.",
      },
    ],
  };

  const t = applyNamespaceOverrides(baseFaq, currentLocale, "homeExtras");

  return (
    <section className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24 border-t border-[#EAE3D5]/80">
      <div className="mx-auto w-full max-w-[1540px] 2xl:max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* ── Top Header: Centered above questions ── */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#0F2A1D] font-normal leading-[1.18] tracking-tight">
            {t.title}
          </h2>

          <p className="text-sm sm:text-[15px] text-[#4E6256] leading-relaxed font-sans max-w-2xl mx-auto mt-3.5">
            {t.desc}
          </p>
        </div>

        {/* ── Middle: Accordion Items Centered ── */}
        <div className="max-w-3xl lg:max-w-4xl mx-auto space-y-3.5">
          {t.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 border ${isOpen
                    ? "bg-white border-[#C8B896] shadow-sm"
                    : "bg-white/80 hover:bg-white border-[#EBE4D8] hover:border-[#D8CFBC]"
                  }`}
              >
                <button
                  type="button"
                  id={`faq-question-${idx}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B896] rounded-2xl"
                >
                  <span className="font-serif text-sm sm:text-base text-[#0F2A1D] font-medium leading-snug group-hover:text-[#9B7C38] transition-colors">
                    {item.q}
                  </span>
                  <span
                    className={`flex items-center justify-center flex-shrink-0 transition-colors duration-200 mt-0.5 ${isOpen
                        ? "text-[#9B7C38]"
                        : "text-[#244E33] group-hover:text-[#9B7C38]"
                      }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 stroke-[2]" />
                    ) : (
                      <Plus className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 stroke-[2]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    className="px-5 pb-6 sm:px-6 sm:pb-7 pt-1 text-xs sm:text-sm text-[#4E6256] leading-relaxed border-t border-[#F2ECE1] mt-1 font-sans"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
