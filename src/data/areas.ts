import { BusinessArea } from "@/types/content";

export const businessAreas: BusinessArea[] = [
  {
    id: "med-fachbereiche",
    slug: "medizinische-fachbereiche",
    title: "Medizinische Fachbereiche",
    subtitle: "Aktive Praxis Neurochirurgie · Geplante MVZ & Kliniken (im Aufbau)",
    description:
      "Bereits aktiv: Praxis für Neurochirurgie (MG, Viersen, Düsseldorf). Geplante MVZ-Zentren und stationäre Fachkliniken befinden sich in der Entwicklung.",
    fullDescription:
      "Im Zentrum der bereits aktiven Patientenversorgung steht unsere Kooperation mit der Praxis für Neurochirurgie (Dr. med. K. Fischer-Rahimov & Kollegen) an den Standorten Mönchengladbach, Viersen und Düsseldorf. Darüber hinaus befinden sich spezialisierte medizinische Versorgungszentren (NabiOta MVZ für hausärztliche und fachärztliche Versorgung, NabiOta MVZ für Chirurgie und Anästhesiologie) sowie die geplante stationäre NabiOta Clinics Germany GmbH derzeit in der Konzept-, Genehmigungs- und Aufbauphase (aktuell noch kein aktiver MVZ-/Klinikbetrieb).",
    image: "/images/areas/medical-departments.webp",
    iconName: "Stethoscope",
    stats: [
      { value: "Aktiv", label: "Praxis für Neurochirurgie" },
      { value: "2", label: "MVZ-Konzepte in Planung" },
      { value: "Im Aufbau", label: "Zulassungs- & Genehmigungsphase" },
    ],
    keyServices: [
      "Bereits aktiv: Ambulante Neurochirurgie, Wirbelsäulen- und Schmerztherapie (Praxis Dr. Fischer-Rahimov)",
      "In Planung: Hausärztliche & internistische Versorgung im geplanten MVZ (Kardiologie, Gastroenterologie u.a.)",
      "In Planung: Chirurgie & Anästhesiologie im geplanten Fach-MVZ nach entsprechender Zulassung",
      "In Planung: Multimodale Schmerztherapie & perioperative Konzepte",
      "In Planung: Stationäre Fachabteilungen der NabiOta Clinics Germany GmbH vorbehaltlich behördlicher Konzession",
    ],
    advantages: [
      "Klare Trennung: Aktive Praxis für Neurochirurgie vs. geplante Holding-Bereiche im Aufbau",
      "Geplante Versorgungsstruktur nach Erteilung der jeweiligen behördlichen und kassenärztlichen Zulassungen",
      "Konzept für moderne apparative Praxisausstattung und barrierefreie Untersuchungsräume",
      "Künftige Verzahnung geplanter Diagnostik-, Reha- und Pflegebereiche unter einem Dach",
    ],
  },
  {
    id: "diagnostik",
    slug: "diagnostik",
    title: "Diagnostik",
    subtitle: "NabiOta Diagnostics GmbH · Zielkonzept (In Planung)",
    description:
      "Geplant: High-End Bildgebung mit 3T MRT, Low-Dose CT, digitalem Röntgen sowie neurophysiologische Diagnostik (aktuell im Aufbau).",
    fullDescription:
      "Die NabiOta Diagnostics GmbH plant den Aufbau moderner diagnostischer Infrastruktur – ein aktiver klinischer Diagnostikbetrieb findet derzeit noch nicht statt. Das geplante Zielkonzept umfasst High-Field Magnetresonanztomographie (3T MRT), strahlungsarme Computertomographie (Low-Dose CT), digitales Röntgen, Sonographie sowie neurophysiologische Diagnostik und Probenmanagement vorbehaltlich ärztlicher und behördlicher Genehmigungen.",
    image: "/images/areas/diagnostics.webp",
    iconName: "Microscope",
    stats: [
      { value: "Geplant", label: "Aufbauphase / Konzept" },
      { value: "3T / CT", label: "Geplante Modalitäten" },
      { value: "Digital", label: "Zielkonzept Befundung" },
    ],
    keyServices: [
      "Geplant: Magnetresonanztomographie (3T MRT) mit patientenfreundlichen weiten Tunnelsystemen",
      "Geplant: Computertomographie (Low-Dose CT) mit reduzierter Strahlenbelastung",
      "Geplant: Konventionelle digitale Röntgendiagnostik nach Strahlenschutzvorgaben",
      "Geplant: Medizinisch indizierte Ultraschalluntersuchungen (Doppler- und Duplexsonographie)",
      "Geplant: Neurophysiologische Diagnostik (EMG, ENG, EEG) und Probenlogistik im Zielkonzept",
    ],
    advantages: [
      "Konzept für hohe Bildauflösung zur späteren Unterstützung ärztlicher Diagnostik",
      "Geplante digitale Befundübermittlung an behandelnde Ärztinnen und Ärzte",
      "Vorbereitung aller erforderlichen Betreiber- und Strahlenschutzgenehmigungen vor Inbetriebnahme",
      "Strukturierte Standort- und Geräteplanung für künftige Versorgungskapazitäten",
    ],
  },
  {
    id: "rehabilitation",
    slug: "rehabilitation",
    title: "Rehabilitation",
    subtitle: "NabiOta Rehabilitation & Therapy GmbH · Zielkonzept (In Planung)",
    description:
      "Geplant: Ambulante Reha, Physiotherapie, Ergotherapie und medizinische Trainingstherapie (aktuell in Vorbereitung).",
    fullDescription:
      "Die NabiOta Rehabilitation & Therapy GmbH konzipiert Strukturen für eine künftige ambulante Rehabilitation und Heilmitteltherapie; ein aktiver Therapie- und Reha-Betrieb findet derzeit noch nicht statt. Das geplante Leistungsspektrum umfasst Physiotherapie (MTT), Manuelle Therapie, Ergotherapie sowie logopädische Konzepte für Orthopädie und Neurologie nach Erteilung der erforderlichen Kassenzulassungen.",
    image: "/images/areas/rehabilitation.webp",
    iconName: "HeartPulse",
    stats: [
      { value: "In Planung", label: "Status / Aufbau" },
      { value: "Zielkonzept", label: "Physio · Ergo · MTT" },
      { value: "Vorbereitung", label: "Zulassungsprozess" },
    ],
    keyServices: [
      "Geplant: Physiotherapie, Krankengymnastik am Gerät & Medizinische Trainingstherapie (MTT)",
      "Geplant: Manuelle Therapie & Manuelle Lymphdrainage",
      "Geplant: Ergotherapie zur Förderung motorischer Fähigkeiten und Alltags-Selbstständigkeit",
      "Geplant: Logopädische Konzepte bei Sprach-, Sprech- und Schluckstörungen",
      "Geplant: Strukturierte Nachsorgeprogramme in enger Abstimmung mit behandelnden Ärztinnen und Ärzten",
    ],
    advantages: [
      "Konzipierte Verzahnung von Therapieplänen mit behandelnden Ärztinnen und Ärzten",
      "Beantragung entsprechender Kassen-, DRV- und BG-Zulassungen im Rahmen der Inbetriebnahme vorgesehen",
      "Planung barrierefreier Therapie- und Trainingsräume nach modernen Standards",
      "Ausrichtung auf nachhaltige Wiederherstellung von Mobilität und Teilhabe",
    ],
  },
  {
    id: "pflege",
    slug: "pflege",
    title: "Pflege",
    subtitle: "NabiOta HomeCare GmbH · Zielkonzept (In Planung)",
    description:
      "Geplant: Ambulante Krankenpflege, spezialisierte Wundversorgung sowie Sanitätshaus- und Apothekenkonzept (aktuell im Aufbau).",
    fullDescription:
      "Die NabiOta HomeCare GmbH sowie die ergänzenden Konzepte NabiOta Sanitätshaus GmbH und NabiOta Pharmacy befinden sich derzeit in der Vorbereitung; ein aktiver Pflegedienst, Sanitätshaus- oder Apothekenbetrieb wird aktuell noch nicht geführt. Vorgesehen sind nach behördlicher Zulassung die häusliche Kranken- und Behandlungspflege nach SGB V/XI, zertifizierte Wundversorgung sowie eine abgestimmte Hilfsmittel- und Arzneimittelversorgung.",
    image: "/images/areas/pflege.webp",
    iconName: "Users",
    stats: [
      { value: "In Planung", label: "Status / Aufbau" },
      { value: "Konzept", label: "SGB V/XI & Wundversorgung" },
      { value: "Vorbereitung", label: "Genehmigungsverfahren" },
    ],
    keyServices: [
      "Geplant: Häusliche Krankenpflege & medizinische Behandlungspflege nach künftiger Zulassung",
      "Geplant: Wundversorgung chronischer und postoperativer Wunden durch qualifiziertes Personal",
      "Geplant: Überleitungsmanagement nach stationären Aufenthalten",
      "Geplant: Pflege- und Entlastungskonzepte sowie Anleitung von Angehörigen",
      "Geplant: Ergänzende Hilfsmittel- und Arzneimittelstrukturen (Sanitätshaus & Apotheke im Aufbau)",
    ],
    advantages: [
      "Planung fester Bezugspflegestrukturen für verlässliche Versorgungskontinuität",
      "Konzipierter Austausch mit behandelnden Haus- und Fachärztinnen",
      "Einholung aller erforderlichen Kassen-, SGB- und apothekenrechtlichen Genehmigungen vor Start",
      "Langfristig ausgelegte Versorgungskette im Aufbau",
    ],
  },
  {
    id: "beratung-projektentwicklung",
    slug: "beratung-projektentwicklung",
    title: "Beratung & Projektentwicklung",
    subtitle: "NabiOta Real Estate GmbH & Holding Management",
    description:
      "Entwicklung von Gesundheitsimmobilien, MVZ-Strukturen, Praxisnachfolge sowie zentrale Managementleistungen.",
    fullDescription:
      "Hervorgegangen aus langjähriger Branchenerfahrung verbindet dieser Bereich die NabiOta Real Estate GmbH mit den zentralen Managementleistungen der Holding. Wir erwerben, entwickeln und verwalten moderne Gesundheitsimmobilien, Ärztehäuser, OP-Zentren und Mitarbeiterwohnungen. Gleichzeitig unterstützen wir Ärzte bei Praxisübernahmen, MVZ-Gründungen und entlasten medizinische Einrichtungen durch IT, Einkauf, Qualitätsmanagement, Controlling und Abrechnungsorganisation.",
    image: "/images/areas/consulting.webp",
    iconName: "Network",
    stats: [
      { value: "Holding", label: "Strategie & Management" },
      { value: "A-Z", label: "Standort- & Projektplanung" },
      { value: "Konform", label: "Rechtlich geprüfte Strukturen" },
    ],
    keyServices: [
      "Entwicklung und Bewirtschaftung von Gesundheitsimmobilien (NabiOta Real Estate GmbH)",
      "Standortanalyse, Bedarfsplanung, Barrierefreiheit, Brandschutz und Raumkonzepte für Arztpraxen",
      "Strukturierung und Gründung von Medizinischen Versorgungszentren (MVZ nach § 95 SGB V)",
      "Praxisnachfolge, Vertragsarztsitz-Bewertung und Kooperationsmodelle für Fachärzte",
      "Zentrale Holding-Managementleistungen: IT, Abrechnung, Controlling, QM, Marketing und Einkauf",
    ],
    advantages: [
      "Entlastung der Ärzte von bürokratischen und administrativen Pflichten",
      "Rechtssichere Gestaltung unter Beachtung der KV- und berufsrechtlichen Vorgaben",
      "Wertsteigerung und langfristiger Werterhalt von Spezialimmobilien im Gesundheitswesen",
      "Zukunftssichere Arbeitsplätze in modernen, technisch vollausgestatteten Praxisräumen",
    ],
  },
  {
    id: "internationale-kooperationen",
    slug: "internationale-kooperationen",
    title: "Internationale Kooperationen & Fachkräfte",
    subtitle: "NabiOta Medical Recruitment Services GmbH",
    description:
      "Nationale & internationale Gewinnung von medizinischen Fachkräften, Approbationsbegleitung und globale Klinikpartnerschaften.",
    fullDescription:
      "Gesundheit verbindet Menschen über Grenzen hinweg. Die NabiOta Medical Recruitment Services GmbH übernimmt die gezielte Gewinnung, Auswahl und nachhaltige Integration von Ärzten, Pflegefachkräften, MTAs und Therapeuten für das deutsche Gesundheitswesen. Wir begleiten Fachkräfte umfassend bei Berufserlaubnis, Approbation, Visaverfahren, Sprachausbildung und Einleben in Deutschland. Gleichzeitig pflegt die Gruppe internationale Kooperationen für Wissensaustausch und Telemedizin.",
    image: "/images/areas/international.webp",
    iconName: "Globe",
    stats: [
      { value: "Aufbau", label: "Internationales Netzwerk" },
      { value: "Prozess", label: "Approbationsbegleitung" },
      { value: "Full-Care", label: "Integration & Koordination" },
    ],
    keyServices: [
      "Nationale und internationale Fachkräftegewinnung (Ärzte, Pflege, MTAs, Therapeuten)",
      "Unterstützung bei Berufsanerkennung: Approbation, Berufserlaubnis, Visa- und Behördenverfahren",
      "Organisation von Fachsprachkursen, Prüfungsvorbereitung und Anpassungsmaßnahmen",
      "Ganzheitliches Onboarding: Unterstützung bei Wohnungssuche, Umzug und gesellschaftlicher Integration",
      "Grenzüberschreitende Klinikpartnerschaften, telemedizinische Konsile und Best-Practice-Transfer",
    ],
    advantages: [
      "Strukturierte, behördlich abgestimmte Verfahren für faire und ethische Rekrutierung",
      "Nachhaltige Mitarbeiterbindung und interkulturelle Betreuung vor Ort",
      "Lösung des akuten Fachkräftemangels in Kliniken, Praxen und Pflegeeinrichtungen",
      "Mehrsprachiges Team für reibungslose Koordination in allen Projektphasen",
    ],
  },
];
