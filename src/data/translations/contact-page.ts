import { SupportedLocale } from "@/lib/i18n";
import { applyNamespaceOverrides } from "@/lib/cms/cms-engine";

export interface LocationOffice {
  id: string;
  category: "hq" | "clinics" | "partners";
  title: string;
  address: string;
  phone: string;
  email: string;
  image: string;
  query: string;
  mapPin: string;
}

export const contactTranslations = {
    de: {
      left: {
        title: "So erreichen Sie uns",
        desc: "Wir freuen uns über Ihre Nachricht. Unser Team hilft Ihnen gerne weiter und ist für Sie da - telefonisch, per E-Mail oder vor Ort.",
        addressTitle: "Postanschrift",
        street: "Aachener Straße 114",
        city: "41061 Mönchengladbach, Deutschland",
        phoneTitle: "Telefonische Erreichbarkeit",
        reception: "Sekretariat:",
        admission: "Koordination:",
        executive: "Geschäftsführung:",
        emailTitle: "E-Mail",
        hqEmail: "Zentrale:",
        careerEmail: "Karriere:",
        hoursTitle: "Servicezeiten",
        hours: "Montag - Freitag: 08:00 - 18:00 Uhr",
        registryTitle: "Holding & Handelsregister",
        registryCourt: "Amtsgericht Mönchengladbach",
        registryHrb: "Registernummer: HRB 16787",
        registryCapital: "Stammkapital: 50.000 EUR",
      },
      form: {
        title: "Wir freuen uns auf Ihre Nachricht",
        subtitle:
          "Füllen Sie das Formular aus - wir setzen uns zeitnah mit Ihnen in Verbindung.",
        nameLabel: "VOLLSTÄNDIGER NAME *",
        namePlaceholder: "Dr. med. Maria Muster",
        emailLabel: "E-MAIL *",
        emailPlaceholder: "muster@beispiel.de",
        phoneLabel: "TELEFON (OPTIONAL)",
        phonePlaceholder: "+49 170 1234567",
        companyLabel: "UNTERNEHMEN / PRAXIS",
        companyPlaceholder: "Klinik / Gemeinschaftspraxis",
        subjectLabel: "BETREFF",
        subjects: [
          "Allgemeine Anfrage (Holding Zentrale)",
          "Praxis für Neurochirurgie – Aktiv (my-bandscheibe.de)",
          "NabiOta MVZ (Projektkonzept · im Aufbau)",
          "NabiOta Diagnostics (Projektkonzept · im Aufbau)",
          "NabiOta Rehabilitation & Therapy (Projektkonzept · im Aufbau)",
          "NabiOta HomeCare (Projektkonzept · im Aufbau)",
          "NabiOta Sanitätshaus & Apotheke (Projektkonzept · im Aufbau)",
          "NabiOta Real Estate (Praxisflächen & Immobilien)",
          "NabiOta Medical Recruitment (Fachkräfte & Karriere)",
          "Partner- & Investorendialog (2-Phasen-Architektur)",
          "Sonstiges",
        ],
        messageLabel: "IHRE NACHRICHT *",
        messagePlaceholder: "Wie können wir Sie unterstützen?",
        privacyText:
          "Ich habe die Datenschutzerklärung gelesen und erkläre mich mit der Verarbeitung meiner Daten einverstanden. *",
        submitBtn: "Nachricht absenden",
        successMsg: "Vielen Dank! Ihre Nachricht wurde erfolgreich übermittelt.",
        errorRequired: "Bitte füllen Sie alle erforderlichen Pflichtfelder aus.",
        errorPrivacy: "Bitte stimmen Sie der Datenschutzerklärung zu.",
      },
      directory: {
        title: "Holding-Bereiche & geplante Gesellschaften",
        desc: "Zentrale Ansprechpartner der Holding. Hinweis: Aktiv in der Patientenversorgung ist derzeit die Praxis für Neurochirurgie; die weiteren Versorgungsgesellschaften befinden sich im Aufbau.",
        div1Title: "Praxis Neurochirurgie & geplante MVZ-Zentren",
        div1Desc: "Praxis für Neurochirurgie (aktiv) · Geplante MVZ-Zentren (derzeit im Aufbau / vor Zulassung)",
        div1Email: "kontakt@nabiota-holding.de",
        div1Phone: "+49 2161 9170017",
        div2Title: "Diagnostik & Rehabilitation (Im Aufbau)",
        div2Desc: "NabiOta Diagnostics GmbH & NabiOta Rehabilitation & Therapy GmbH (Projektkonzept in Vorbereitung)",
        div2Email: "kontakt@nabiota-holding.de",
        div2Phone: "+49 2161 9170016",
        div3Title: "Pflege, Sanitätshaus & Pharmazie (Im Aufbau)",
        div3Desc: "NabiOta HomeCare GmbH, NabiOta Sanitätshaus GmbH & NabiOta Pharmacy (aktuell in Planung)",
        div3Email: "kontakt@nabiota-holding.de",
        div3Phone: "+49 2161 9170019",
        div4Title: "Holding-Management, Real Estate & Recruiting",
        div4Desc: "NabiOta Health Group Zentrale, NabiOta Real Estate GmbH & Medical Recruitment Services GmbH",
        div4Email: "kontakt@nabiota-holding.de",
        div4Phone: "+49 2161 9170018",
      },
      cards: {
        mapTitle: "NabiOta Health Group Germany GmbH",
        mapAddress: "Aachener Straße 114, 41061 Mönchengladbach",
        openMaps: "In Google Maps öffnen",
        qrTitle: "QR-Code für Google Maps",
        qrDesc:
          "Scannen Sie den QR-Code mit Ihrem Smartphone, um die genaue Route zu unserem Standort zu erhalten.",
        qrBtn: "QR-Code scannen",
        clinicSlogan1: "Ihre Gesundheit",
        clinicSlogan2: "in besten Händen.",
      },
    },
    en: {
      left: {
        title: "How to Reach Us",
        desc: "We look forward to hearing from you. Our team is at your disposal and here to assist you - by phone, email, or on site.",
        addressTitle: "Postal Address",
        street: "Aachener Straße 114",
        city: "41061 Mönchengladbach, Germany",
        phoneTitle: "Telephone Availability",
        reception: "Secretariat:",
        admission: "Coordination:",
        executive: "Executive Office:",
        emailTitle: "E-Mail",
        hqEmail: "Headquarters:",
        careerEmail: "Careers:",
        hoursTitle: "Service Hours",
        hours: "Monday - Friday: 08:00 - 18:00 CET",
        registryTitle: "Holding & Commercial Register",
        registryCourt: "District Court Mönchengladbach",
        registryHrb: "Registration Number: HRB 16787",
        registryCapital: "Share Capital: 50,000 EUR",
      },
      form: {
        title: "We Look Forward to Your Message",
        subtitle: "Fill out the form - we will get in touch with you promptly.",
        nameLabel: "FULL NAME *",
        namePlaceholder: "Dr. Maria Muster",
        emailLabel: "E-MAIL *",
        emailPlaceholder: "muster@example.com",
        phoneLabel: "PHONE (OPTIONAL)",
        phonePlaceholder: "+49 170 1234567",
        companyLabel: "COMPANY / CLINIC",
        companyPlaceholder: "Clinic / Medical Practice",
        subjectLabel: "SUBJECT",
        subjects: [
          "General Inquiry (Holding Headquarters)",
          "Neurosurgery Practice – Active (my-bandscheibe.de)",
          "NabiOta MVZ (Target Concept · In Development)",
          "NabiOta Diagnostics (Target Concept · In Development)",
          "NabiOta Rehabilitation & Therapy (Target Concept · In Development)",
          "NabiOta HomeCare (Target Concept · In Development)",
          "NabiOta Medical Supplies & Pharmacy (Target Concept · In Development)",
          "NabiOta Real Estate (Healthcare Properties)",
          "NabiOta Medical Recruitment (Careers & Approbation)",
          "Strategic Partnerships & Investors (2-Phase Model)",
          "Other Inquiry",
        ],
        messageLabel: "YOUR MESSAGE *",
        messagePlaceholder: "How can we assist you?",
        privacyText:
          "I have read the privacy policy and consent to the processing of my data. *",
        submitBtn: "Send Message",
        successMsg: "Thank you! Your inquiry has been submitted successfully.",
        errorRequired: "Please fill in all required fields.",
        errorPrivacy: "Please accept the privacy policy to proceed.",
      },
      directory: {
        title: "Holding Divisions & Planned Entities",
        desc: "Central holding contacts. Note: Active patient care is currently operated solely by the Neurosurgery Practice; the planned care subsidiaries are in development.",
        div1Title: "Neurosurgery Practice & Planned MVZ Centers",
        div1Desc: "Neurosurgery Practice (Active) · Planned MVZ Centers (Currently in Planning / Pending Approval)",
        div1Email: "kontakt@nabiota-holding.de",
        div1Phone: "+49 2161 9170017",
        div2Title: "Diagnostics & Rehabilitation (In Planning)",
        div2Desc: "NabiOta Diagnostics GmbH & NabiOta Rehabilitation & Therapy GmbH (Target Concepts in Preparation)",
        div2Email: "kontakt@nabiota-holding.de",
        div2Phone: "+49 2161 9170016",
        div3Title: "HomeCare, Medical Supplies & Pharmacy (In Planning)",
        div3Desc: "NabiOta HomeCare GmbH, NabiOta Sanitätshaus GmbH & NabiOta Pharmacy (Currently in Development)",
        div3Email: "kontakt@nabiota-holding.de",
        div3Phone: "+49 2161 9170019",
        div4Title: "Holding Management, Real Estate & Staffing",
        div4Desc: "NabiOta Health Group HQ, NabiOta Real Estate GmbH & Medical Recruitment Services GmbH",
        div4Email: "kontakt@nabiota-holding.de",
        div4Phone: "+49 2161 9170018",
      },
      cards: {
        mapTitle: "NabiOta Health Group Germany GmbH",
        mapAddress: "Aachener Straße 114, 41061 Mönchengladbach",
        openMaps: "Open in Google Maps",
        qrTitle: "QR Code for Google Maps",
        qrDesc:
          "Scan the QR code with your smartphone camera to get exact turn-by-turn directions to our headquarters.",
        qrBtn: "Scan QR Code",
        clinicSlogan1: "Your health",
        clinicSlogan2: "in the best hands.",
      },
    },
    ru: {
      left: {
        title: "Как с нами связаться",
        desc: "Мы рады вашему обращению. Наша команда всегда готова помочь вам и ответить на любые вопросы - по телефону, электронной почте или лично.",
        addressTitle: "Почтовый адрес",
        street: "Aachener Straße 114",
        city: "41061 Mönchengladbach, Deutschland",
        phoneTitle: "Телефоны для связи",
        reception: "Секретариат:",
        admission: "Координация:",
        executive: "Руководство:",
        emailTitle: "Электронная почта",
        hqEmail: "Центральный офис:",
        careerEmail: "Отдел кадров / карьера:",
        hoursTitle: "Часы работы",
        hours: "Понедельник - Пятница: 08:00 - 18:00",
        registryTitle: "Холдинг и торговый реестр",
        registryCourt: "Участковый суд Менхенгладбаха",
        registryHrb: "Регистрационный номер: HRB 16787",
        registryCapital: "Уставный капитал: 50 000 EUR",
      },
      form: {
        title: "Мы будем рады вашему обращению",
        subtitle:
          "Заполните контактную форму - наши специалисты оперативно свяжутся с вами.",
        nameLabel: "ПОЛНОЕ ИМЯ *",
        namePlaceholder: "Д-р мед. Мария Мустер",
        emailLabel: "E-MAIL *",
        emailPlaceholder: "muster@beispiel.de",
        phoneLabel: "ТЕЛЕФОН (НЕОБЯЗАТЕЛЬНО)",
        phonePlaceholder: "+49 170 1234567",
        companyLabel: "ОРГАНИЗАЦИЯ / ПРАКТИКА",
        companyPlaceholder: "Клиника / Медцентр",
        subjectLabel: "ТЕМА ОБРАЩЕНИЯ",
        subjects: [
          "Общий запрос (Штаб-квартира холдинга)",
          "Праксис нейрохирургии – Активен (my-bandscheibe.de)",
          "NabiOta MVZ (Концепция · в разработке)",
          "NabiOta Diagnostics (Концепция · в разработке)",
          "NabiOta Rehabilitation & Therapy (Концепция · в разработке)",
          "NabiOta HomeCare (Концепция · в разработке)",
          "NabiOta Sanitätshaus & Apotheke (Концепция · в разработке)",
          "NabiOta Real Estate (Медицинская недвижимость)",
          "NabiOta Medical Recruitment (Карьера и апробация)",
          "Партнерам и инвесторам (2-фазная модель)",
          "Другой вопрос",
        ],
        messageLabel: "ВАШЕ СООБЩЕНИЕ *",
        messagePlaceholder: "Чем мы можем вам помочь?",
        privacyText:
          "Я ознакомился с политикой конфиденциальности и даю согласие на обработку персональных данных. *",
        submitBtn: "Отправить сообщение",
        successMsg: "Спасибо! Ваше обращение успешно отправлено.",
        errorRequired: "Пожалуйста, заполните все обязательные поля.",
        errorPrivacy: "Необходимо согласиться с политикой конфиденциальности.",
      },
      directory: {
        title: "Подразделения холдинга и планируемые проекты",
        desc: "Центральные контакты холдинга. Примечание: действующий прием пациентов сейчас ведет только праксис нейрохирургии; остальные подразделения находятся на стадии создания.",
        div1Title: "Праксис нейрохирургии и планируемые MVZ",
        div1Desc: "Праксис нейрохирургии (активен) · Планируемые центры MVZ (в стадии разработки и лицензирования)",
        div1Email: "kontakt@nabiota-holding.de",
        div1Phone: "+49 2161 9170017",
        div2Title: "Диагностика и реабилитация (В планах)",
        div2Desc: "NabiOta Diagnostics GmbH и NabiOta Rehabilitation & Therapy GmbH (проекты в стадии подготовки)",
        div2Email: "kontakt@nabiota-holding.de",
        div2Phone: "+49 2161 9170016",
        div3Title: "Патронаж, ортопедический салон и аптека (В планах)",
        div3Desc: "NabiOta HomeCare GmbH, NabiOta Sanitätshaus GmbH и NabiOta Pharmacy (в стадии планирования)",
        div3Email: "kontakt@nabiota-holding.de",
        div3Phone: "+49 2161 9170019",
        div4Title: "Управление холдингом, недвижимость и рекрутинг",
        div4Desc: "Штаб-квартира NabiOta Health Group, NabiOta Real Estate GmbH и Medical Recruitment Services GmbH",
        div4Email: "kontakt@nabiota-holding.de",
        div4Phone: "+49 2161 9170018",
      },
      cards: {
        mapTitle: "NabiOta Health Group Germany GmbH",
        mapAddress: "Aachener Straße 114, 41061 Mönchengladbach",
        openMaps: "Открыть в Google Maps",
        qrTitle: "QR-код для Google Maps",
        qrDesc:
          "Отсканируйте QR-код камерой смартфона, чтобы открыть маршрут к нашему адресу в приложении Google Maps.",
        qrBtn: "Сканировать QR-код",
        clinicSlogan1: "Ваше здоровье",
        clinicSlogan2: "в надежных руках.",
      },
    },
    tr: {
      left: {
        title: "Bize Ulaşın",
        desc: "Mesajınızdan memnuniyet duyarız. Ekibimiz telefon, e-posta veya doğrudan yerleşkemizde size yardımcı olmaktan mutluluk duyar.",
        addressTitle: "Posta Adresi",
        street: "Aachener Straße 114",
        city: "41061 Mönchengladbach, Almanya",
        phoneTitle: "Telefonla Ulaşılabilirlik",
        reception: "Sekreterlik:",
        admission: "Koordinasyon:",
        executive: "Yönetim:",
        emailTitle: "E-Posta",
        hqEmail: "Merkez:",
        careerEmail: "Kariyer:",
        hoursTitle: "Hizmet Saatleri",
        hours: "Pazartesi - Cuma: 08:00 - 18:00 OAS",
        registryTitle: "Holding & Ticaret Sicili",
        registryCourt: "Mönchengladbach Sulh Mahkemesi",
        registryHrb: "Kayıt No: HRB 16787",
        registryCapital: "Şirket Sermayesi: 50.000 EUR",
      },
      form: {
        title: "Mesajınızı Bekliyoruz",
        subtitle: "Formu doldurun - en kısa sürede sizinle iletişime geçeceğiz.",
        nameLabel: "AD SOYAD *",
        namePlaceholder: "Dr. Maria Muster",
        emailLabel: "E-POSTA *",
        emailPlaceholder: "muster@example.com",
        phoneLabel: "TELEFON (İSTEĞE BAĞLI)",
        phonePlaceholder: "+49 170 1234567",
        companyLabel: "KURUM / KLİNİK",
        companyPlaceholder: "Klinik / Muayenehane",
        subjectLabel: "KONU",
        subjects: [
          "Genel Başvuru (Holding Merkezi)",
          "Nöroşirürji Muayenehanesi – Aktif (my-bandscheibe.de)",
          "NabiOta MVZ (Planlanan Konsept)",
          "NabiOta Tanı & Görüntüleme (Planlanan Konsept)",
          "NabiOta Rehabilitasyon & Terapi (Planlanan Konsept)",
          "NabiOta HomeCare (Planlanan Konsept)",
          "NabiOta Medikal Malzeme & Eczane (Planlanan Konsept)",
          "NabiOta Sağlık Gayrimenkulleri",
          "NabiOta Sağlık Personeli İşe Alım (Kariyer & Denklik)",
          "Stratejik Ortaklıklar & Yatırımcılar (2 Aşamalı Model)",
          "Diğer Konular",
        ],
        messageLabel: "MESAJINIZ *",
        messagePlaceholder: "Size nasıl yardımcı olabiliriz?",
        privacyText:
          "Gizlilik politikasını okudum ve verilerimin işlenmesini kabul ediyorum. *",
        submitBtn: "Mesajı Gönder",
        successMsg: "Teşekkürler! Başvurunuz başarıyla iletildi.",
        errorRequired: "Lütfen tüm zorunlu alanları doldurun.",
        errorPrivacy: "Lütfen devam etmek için gizlilik politikasını onaylayın.",
      },
      directory: {
        title: "Holding Bölümleri ve Planlanan Birimler",
        desc: "Merkezi holding iletişim bilgileri. Not: Halihazırda aktif hasta kabulü yalnızca Nöroşirürji Muayenehanesi tarafından yapılmakta olup diğer birimler kurulum aşamasındadır.",
        div1Title: "Nöroşirürji Muayenehanesi & Planlanan MVZ",
        div1Desc: "Nöroşirürji Muayenehanesi (Aktif) · Planlanan MVZ Merkezleri (Kurulum ve Ruhsat Aşamasında)",
        div1Email: "kontakt@nabiota-holding.de",
        div1Phone: "+49 2161 9170017",
        div2Title: "Tanı & Rehabilitasyon (Planlama Aşamasında)",
        div2Desc: "NabiOta Diagnostics GmbH & NabiOta Rehabilitation & Therapy GmbH (Hazırlık Aşamasında)",
        div2Email: "kontakt@nabiota-holding.de",
        div2Phone: "+49 2161 9170016",
        div3Title: "HomeCare, Medikal & Eczane (Planlama Aşamasında)",
        div3Desc: "NabiOta HomeCare GmbH, NabiOta Sanitätshaus GmbH & NabiOta Pharmacy (Kurulum Aşamasında)",
        div3Email: "kontakt@nabiota-holding.de",
        div3Phone: "+49 2161 9170019",
        div4Title: "Holding Yönetimi, Gayrimenkul & İşe Alım",
        div4Desc: "NabiOta Health Group HQ, NabiOta Real Estate GmbH & Medical Recruitment Services GmbH",
        div4Email: "kontakt@nabiota-holding.de",
        div4Phone: "+49 2161 9170018",
      },
      cards: {
        mapTitle: "NabiOta Health Group Germany GmbH",
        mapAddress: "Aachener Straße 114, 41061 Mönchengladbach",
        openMaps: "Google Haritalar'da Aç",
        qrTitle: "Google Haritalar için QR Kodu",
        qrDesc:
          "Akıllı telefon kameranızla QR kodunu tarayarak adresimize yol tarifini Google Haritalar uygulamasında açın.",
        qrBtn: "QR Kodunu Tara",
        clinicSlogan1: "Sağlığınız",
        clinicSlogan2: "güvenli ellerde.",
      },
    },
    ar: {
      left: {
        title: "كيفية الوصول إلينا",
        desc: "يسعدنا تلقي رسالتكم. فريقنا جاهز دائماً لمساعدتكم وتقديم الدعم - هاتفياً، عبر البريد الإلكتروني أو مباشرة في مقرنا.",
        addressTitle: "العنوان البريدي",
        street: "Aachener Straße 114",
        city: "41061 Mönchengladbach, Germany",
        phoneTitle: "ساعات الاتصال الهاتفي",
        reception: "السكرتارية والاستقبال:",
        admission: "التنسيق:",
        executive: "الإدارة العامة:",
        emailTitle: "البريد الإلكتروني",
        hqEmail: "المقر الرئيسي:",
        careerEmail: "التوظيف والمهن:",
        hoursTitle: "أوقات الدوام",
        hours: "الاثنين - الجمعة: 08:00 - 18:00 بتوقيت وسط أوروبا",
        registryTitle: "الشركة والسجل التجاري",
        registryCourt: "محكمة مونشنغلادباخ الابتدائية",
        registryHrb: "رقم السجل التجاري: HRB 16787",
        registryCapital: "رأس المال المصرح به: 50,000 يورو",
      },
      form: {
        title: "نتطلع إلى استلام رسالتكم",
        subtitle: "يرجى ملء النموذج أدناه - وسنتواصل معكم في أقرب وقت ممكن.",
        nameLabel: "الاسم الكامل *",
        namePlaceholder: "د. ماريا موستر",
        emailLabel: "البريد الإلكتروني *",
        emailPlaceholder: "muster@example.com",
        phoneLabel: "رقم الهاتف (اختياري)",
        phonePlaceholder: "+49 170 1234567",
        companyLabel: "المؤسسة / العيادة",
        companyPlaceholder: "مستشفى / عيادة طبية",
        subjectLabel: "الموضوع",
        subjects: [
          "استفسار عام (المقر الرئيسي للمجموعة)",
          "عيادة جراحة الأعصاب – نشطة (my-bandscheibe.de)",
          "مراكز MVZ (مفهوم قيد التخطيط)",
          "التشخيص الطبي (مفهوم قيد التخطيط)",
          "التأهيل والعلاج الطبيعي (مفهوم قيد التخطيط)",
          "التمريض والرعاية المنزلية HomeCare (قيد التخطيط)",
          "المستلزمات الطبية والصيدلية (قيد التخطيط)",
          "العقارات والمرافق الصحية والمجمعات الطبية",
          "توظيف الكوادر الطبية ومعادلة الشهادات (Approbation)",
          "الشراكات الاستراتيجية والمستثمرون (نموذج المرحلتين)",
          "استفسار آخر",
        ],
        messageLabel: "نص الرسالة *",
        messagePlaceholder: "كيف يمكننا مساعدتكم؟",
        privacyText:
          "لقد قرأت سياسة الخصوصية وأوافق على معالجة بياناتي وفقاً لها. *",
        submitBtn: "إرسال الرسالة",
        successMsg: "شكراً لكم! تم إرسال رسالتكم بنجاح.",
        errorRequired: "يرجى ملء جميع الحقول المطلوبة.",
        errorPrivacy: "يرجى الموافقة على سياسة الخصوصية للمتابعة.",
      },
      directory: {
        title: "أقسام المجموعة والكيانات قيد التخطيط",
        desc: "جهات الاتصال المركزية للمجموعة. ملاحظة: النشاط الفعلي لاستقبال المرضى يقتصر حالياً على عيادة جراحة الأعصاب، بينما تخضع بقية القطاعات للتأسيس.",
        div1Title: "عيادة جراحة الأعصاب ومراكز MVZ المخطط لها",
        div1Desc: "عيادة جراحة الأعصاب (نشطة) · مراكز MVZ المخطط لها (قيد التخطيط والترخيص)",
        div1Email: "kontakt@nabiota-holding.de",
        div1Phone: "+49 2161 9170017",
        div2Title: "التشخيص والتأهيل الطبي (قيد التخطيط)",
        div2Desc: "NabiOta Diagnostics GmbH و NabiOta Rehabilitation & Therapy GmbH (قيد التأسيس)",
        div2Email: "kontakt@nabiota-holding.de",
        div2Phone: "+49 2161 9170016",
        div3Title: "الرعاية المنزلية والمتجر الطبي والصيدلية (قيد التخطيط)",
        div3Desc: "NabiOta HomeCare GmbH والمتجر الطبي والصيدلية (مفاهيم قيد التخطيط والتأسيس)",
        div3Email: "kontakt@nabiota-holding.de",
        div3Phone: "+49 2161 9170019",
        div4Title: "إدارة المجموعة، العقارات والتوظيف الطبي",
        div4Desc: "المقر الرئيسي لمجموعة نابي أوتا، شركة العقارات الصحية وخدمات استقطاب الكوادر الطبية",
        div4Email: "kontakt@nabiota-holding.de",
        div4Phone: "+49 2161 9170018",
      },
      cards: {
        mapTitle: "NabiOta Health Group Germany GmbH",
        mapAddress: "Aachener Straße 114, 41061 Mönchengladbach",
        openMaps: "فتح في خرائط Google",
        qrTitle: "رمز QR لخرائط Google",
        qrDesc:
          "امسح رمز QR بكاميرا هاتفك الذكي لفتح الاتجاهات إلى عنواننا في تطبيق خرائط Google مباشرة.",
        qrBtn: "مسح رمز QR",
        clinicSlogan1: "صحتكم",
        clinicSlogan2: "في أيدٍ أمينة.",
      },
    },
    uz: {
      left: {
        title: "Biz bilan bog'lanish",
        desc: "Murojaatingizdan mamnun bo'lamiz. Bizning jamoamiz sizga yordam berishga va savollaringizga javob berishga doim tayyor - telefon, elektron pochta orqali yoki shaxsan uchrashuvda.",
        addressTitle: "Pochta manzili",
        street: "Aachener Straße 114",
        city: "41061 Mönchengladbach, Deutschland",
        phoneTitle: "Telefon orqali bog'lanish",
        reception: "Kotibiyat:",
        admission: "Koordinatsiya:",
        executive: "Rahbariyat:",
        emailTitle: "Elektron pochta",
        hqEmail: "Bosh ofis:",
        careerEmail: "Kadrlar bo'limi / Karyera:",
        hoursTitle: "Ish vaqti",
        hours: "Dushanba - Juma: 08:00 - 18:00",
        registryTitle: "Xolding va tijorat reestri",
        registryCourt: "Amtsgericht Mönchengladbach",
        registryHrb: "Reestr raqami: HRB 16787",
        registryCapital: "Ustav kapitali: 50 000 EUR",
      },
      form: {
        title: "Murojaatingizni kutib qolamiz",
        subtitle:
          "Aloqa shaklini to'ldiring - mutaxassislarimiz tez orada siz bilan bog'lanishadi.",
        nameLabel: "TO'LIQ ISM *",
        namePlaceholder: "masalan, Dr. med. Nodira Karimova",
        emailLabel: "E-MAIL *",
        emailPlaceholder: "pochta@misol.uz",
        phoneLabel: "TELEFON (IXTIYORIY)",
        phonePlaceholder: "+49 170 1234567",
        companyLabel: "TASHKILOT / PRAKSIS",
        companyPlaceholder: "Klinika / Tibbiyot markazi",
        subjectLabel: "MUROJAAT MAVZUSI",
        subjects: [
          "Umumiy so'rov (Xolding bosh qarorgohi)",
          "Neyroxirurgiya amaliyoti – Faol (my-bandscheibe.de)",
          "NabiOta MVZ (Rejadagi konsepsiya)",
          "NabiOta Diagnostics (Rejadagi konsepsiya)",
          "NabiOta Rehabilitation & Therapy (Rejadagi konsepsiya)",
          "NabiOta HomeCare (Rejadagi konsepsiya)",
          "NabiOta Sanitätshaus & Apotheke (Rejadagi konsepsiya)",
          "NabiOta Real Estate (Tibbiy ko'chmas mulk)",
          "NabiOta Medical Recruitment (Karyera va approbatsiya)",
          "Hamkorlar va investorlar (2 bosqichli model)",
          "Boshqa masala",
        ],
        messageLabel: "XABARINGIZ *",
        messagePlaceholder: "Sizga qanday yordam bera olamiz?",
        privacyText:
          "Men maxfiylik siyosati bilan tanishdim va shaxsiy ma'lumotlarim qayta ishlanishiga rozilik bildiraman. *",
        submitBtn: "Xabarni yuborish",
        successMsg: "Rahmat! Murojaatingiz muvaffaqiyatli yuborildi.",
        errorRequired: "Iltimos, barcha majburiy maydonlarni to'ldiring.",
        errorPrivacy: "Maxfiylik siyosatiga rozilik bildirish majburiydir.",
      },
      directory: {
        title: "Xolding bo'limlari va rejadagi tuzilmalar",
        desc: "Xoldingning markaziy aloqa ma'lumotlari. Eslatma: hozircha bemorlarni faol qabul qilish faqat Neyroxirurgiya amaliyoti tomonidan olib boriladi; qolgan bo'limlar tashkil etish bosqichida.",
        div1Title: "Neyroxirurgiya amaliyoti va rejadagi MVZ",
        div1Desc: "Neyroxirurgiya amaliyoti (faol) · Rejadagi MVZ markazlari (tashkil etish va litsenziya bosqichida)",
        div1Email: "kontakt@nabiota-holding.de",
        div1Phone: "+49 2161 9170017",
        div2Title: "Diagnostika va reabilitatsiya (Rejalashtirishda)",
        div2Desc: "NabiOta Diagnostics GmbH va NabiOta Rehabilitation & Therapy GmbH (tayyorlanish bosqichida)",
        div2Email: "kontakt@nabiota-holding.de",
        div2Phone: "+49 2161 9170016",
        div3Title: "Patronaj, tibbiy buyumlar va dorixona (Rejalashtirishda)",
        div3Desc: "NabiOta HomeCare GmbH, NabiOta Sanitätshaus GmbH va NabiOta Pharmacy (tashkil etish bosqichida)",
        div3Email: "kontakt@nabiota-holding.de",
        div3Phone: "+49 2161 9170019",
        div4Title: "Xolding boshqaruvi, ko'chmas mulk va rekruting",
        div4Desc: "NabiOta Health Group bosh qarorgohi, NabiOta Real Estate GmbH va Medical Recruitment Services GmbH",
        div4Email: "kontakt@nabiota-holding.de",
        div4Phone: "+49 2161 9170018",
      },
      cards: {
        mapTitle: "NabiOta Health Group Germany GmbH",
        mapAddress: "Aachener Straße 114, 41061 Mönchengladbach",
        openMaps: "Google Maps orqali ochish",
        qrTitle: "Google Maps uchun QR-kod",
        qrDesc:
          "Google Maps ilovasida manzilimizga marshrutni ochish uchun smartfon kamerasi bilan QR-kodni skanerlang.",
        qrBtn: "QR-kodni skanerlash",
        clinicSlogan1: "Sizning salomatligingiz",
        clinicSlogan2: "ishonchli qo'llarda.",
      },
    },
  };;

export function getBaseContactPageTranslations(locale: SupportedLocale = "de") {
  return (
    contactTranslations[locale as keyof typeof contactTranslations] ||
    contactTranslations.de
  );
}

export function getContactPageTranslations(locale: SupportedLocale = "de") {
  return applyNamespaceOverrides(
    getBaseContactPageTranslations(locale),
    locale,
    "contactPage"
  );
}

export function getBaseContactLocations(locale: SupportedLocale = "de"): LocationOffice[] {
  return [
    {
      id: "hq",
      category: "hq",
      title:
        locale === "uz"
          ? "Bosh ofis"
          : locale === "ru"
          ? "Головной офис"
          : locale === "en"
          ? "Headquarters"
          : locale === "tr"
          ? "Merkez Ofis"
          : locale === "ar"
          ? "المقر الرئيسي"
          : "Holding-Hauptsitz",
      address: "Aachener Straße 114\n41061 Mönchengladbach, Deutschland",
      phone: "+49 2161 9170016",
      email: "kontakt@nabiota-holding.de",
      image: "/images/partners/phase1-office.webp",
      query: "Aachener+Stra%C3%9Fe+114,+41061+M%C3%B6nchengladbach",
      mapPin:
        locale === "uz"
          ? "Bosh ofis"
          : locale === "ru"
          ? "Головной офис"
          : locale === "en"
          ? "Headquarters"
          : locale === "tr"
          ? "Merkez Ofis"
          : locale === "ar"
          ? "المقر الرئيسي"
          : "Holding-Hauptsitz",
    },
    {
      id: "klinik-dusseldorf",
      category: "clinics",
      title:
        locale === "uz"
          ? "Neyroxirurgiya amaliyoti · Dyusseldorf"
          : locale === "ru"
          ? "Праксис нейрохирургии · Дюссельдорф"
          : locale === "en"
          ? "Neurosurgery Practice · Düsseldorf"
          : locale === "tr"
          ? "Nöroşirürji Muayenehanesi · Düsseldorf"
          : locale === "ar"
          ? "عيادة جراحة الأعصاب · دوسلدورف"
          : "Praxis für Neurochirurgie · Düsseldorf",
      address: "Münsterstr. 519 (5. OG)\n40472 Düsseldorf",
      phone: "+49 2161 9170017",
      email: "kontakt@nabiota-holding.de",
      image: "/images/partners/phase2-clinic.webp",
      query: "M%C3%BCnsterstr.+519,+40472+D%C3%BCsseldorf",
      mapPin:
        locale === "uz"
          ? "Neyroxirurgiya · Dyusseldorf"
          : locale === "ru"
          ? "Нейрохирургия · Дюссельдорф"
          : locale === "ar"
          ? "جراحة الأعصاب · دوسلدورف"
          : "Praxis Neurochirurgie · Düsseldorf",
    },
    {
      id: "klinik-viersen",
      category: "clinics",
      title:
        locale === "uz"
          ? "Neyroxirurgiya amaliyoti · Firsen"
          : locale === "ru"
          ? "Праксис нейрохирургии · Фирзен"
          : locale === "en"
          ? "Neurosurgery Practice · Viersen"
          : locale === "tr"
          ? "Nöroşirürji Muayenehanesi · Viersen"
          : locale === "ar"
          ? "عيادة جراحة الأعصاب · فيرزن"
          : "Praxis für Neurochirurgie · Viersen",
      address: "Theodor-Heuss-Platz 10, 4. OG\n41747 Viersen",
      phone: "+49 2161 9170017",
      email: "kontakt@nabiota-holding.de",
      image: "/images/areas/atrium-lounge.webp",
      query: "Theodor-Heuss-Platz+10,+41747+Viersen",
      mapPin:
        locale === "uz"
          ? "Neyroxirurgiya · Firsen"
          : locale === "ru"
          ? "Нейрохирургия · Фирзен"
          : locale === "ar"
          ? "جراحة الأعصاب · فيرزن"
          : "Praxis Neurochirurgie · Viersen",
    },
    {
      id: "klinik-mg",
      category: "clinics",
      title:
        locale === "uz"
          ? "Neyroxirurgiya amaliyoti · Myonxengladbax"
          : locale === "ru"
          ? "Праксис нейрохирургии · Мёнхенгладбах"
          : locale === "en"
          ? "Neurosurgery Practice · Mönchengladbach"
          : locale === "tr"
          ? "Nöroşirürji Muayenehanesi · Mönchengladbach"
          : locale === "ar"
          ? "عيادة جراحة الأعصاب · مونشنغلادباخ"
          : "Praxis für Neurochirurgie · Mönchengladbach",
      address:
        locale === "uz"
          ? "Bismarckstr. 106\n41061 Mönchengladbach, 3-qavat"
          : locale === "ru"
          ? "Bismarckstr. 106\n41061 Mönchengladbach, 3-й этаж"
          : locale === "en"
          ? "Bismarckstr. 106\n41061 Mönchengladbach, 3rd floor"
          : locale === "tr"
          ? "Bismarckstr. 106\n41061 Mönchengladbach, 3. kat"
          : locale === "ar"
          ? "Bismarckstr. 106\n41061 Mönchengladbach، الطابق الثالث"
          : "Bismarckstr. 106\n41061 Mönchengladbach, 3. OG",
      phone: "+49 2161 9170017",
      email: "kontakt@nabiota-holding.de",
      image: "/images/contact/clinic-reception.webp",
      query: "Bismarckstr.+106,+41061+M%C3%B6nchengladbach",
      mapPin:
        locale === "uz"
          ? "Neyroxirurgiya · Myonxengladbax"
          : locale === "ru"
          ? "Нейрохирургия · Мёнхенгладбах"
          : locale === "ar"
          ? "جراحة الأعصاب · مونشنغلادباخ"
          : "Praxis Neurochirurgie · Mönchengladbach",
    },
    {
      id: "partners-nrw",
      category: "partners",
      title:
        locale === "uz"
          ? "Hamkorlar tarmog'i"
          : locale === "ru"
          ? "Партнерская сеть"
          : locale === "en"
          ? "Partner Network"
          : locale === "tr"
          ? "Ortaklık Ağı"
          : locale === "ar"
          ? "شبكة الشركاء"
          : "Partnernetzwerk NRW",
      address: "Nordrhein-Westfalen &\nBundesweites Kliniknetzwerk",
      phone: "+49 2161 9170018",
      email: "kontakt@nabiota-holding.de",
      image: "/images/partners/artium.webp",
      query: "Nordrhein-Westfalen,+Germany",
      mapPin:
        locale === "uz"
          ? "Hamkorlar tarmog'i"
          : locale === "ru"
          ? "Партнерская сеть"
          : locale === "en"
          ? "Partner Network"
          : locale === "tr"
          ? "Ortaklık Ağı"
          : locale === "ar"
          ? "شبكة الشركاء"
          : "Partnernetzwerk",
    },
  ];
}

export function getContactLocations(locale: SupportedLocale = "de"): LocationOffice[] {
  return applyNamespaceOverrides(
    getBaseContactLocations(locale),
    locale,
    "contactLocations"
  );
}
