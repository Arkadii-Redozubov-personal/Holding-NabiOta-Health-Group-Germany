import { HoldingCompanyInfo, StatItemData } from "@/types/content";

export const companyInfo: HoldingCompanyInfo = {
  name: "NabiOta® Health Group Germany",
  brand: "NabiOta®",
  legalName: "NabiOta® Health Group Germany GmbH",
  slogan: "Kompetenz verbinden. Gesundheit gestalten.",
  mission:
    "Verschiedene Bereiche der medizinischen Versorgung unter einer gemeinsamen Marke zusammenführen und nachhaltig weiterzuentwickeln.",
  vision:
    "Eine zukunftsfähige Gesundheitsversorgung schaffen, in der medizinische Exzellenz, menschliche Zuwendung und nachhaltige Versorgungsstrukturen Hand in Hand gehen.",
  street: "Aachener Straße 114",
  postalCode: "41061",
  city: "Mönchengladbach",
  country: "Deutschland",
  phones: {
    sekretariat: "+49 2161 9170016",
    aufnahme: "+49 2161 9170017",
    geschaeftsfuehrung: "+49 2161 9170018",
    fax: "+49 2161 2706552",
  },
  email: "kontakt@nabiota-health-group-germany.de",
  website: "www.nabiota-health-group-germany.de",
  managingDirector: "Dr. med. K. Fischer-Rahimov, Alleingesellschafter und Geschäftsführer",
  medicalFounder: "Dr. med. K. Fischer-Rahimov, zugelassener Vertragsarzt (Gründungsberechtigter)",
  shareCapital: "50.000 EUR",
  registrationDate: "9. Januar 2026",
  commercialRegister: {
    court: "Amtsgericht Mönchengladbach",
    number: "HRB 16787",
    vatId: "DE303254268",
    responsiblePerson: "Dr. med. K. Fischer-Rahimov (§ 18 Abs. 2 MStV)",
  },
};

export const corporateStats: StatItemData[] = [
  {
    value: "1",
    label: "Starke Marke",
    sublabel: "NabiOta® Health Group",
  },
  {
    value: "10",
    label: "Unternehmensbereiche",
    sublabel: "Spezialisierte Gesellschaften",
  },
  {
    value: "100+",
    label: "Experten im Netzwerk",
    sublabel: "Medizinische Fachkräfte",
  },
  {
    value: "∞",
    label: "Eine Mission",
    sublabel: "Gesundheit für morgen",
  },
];
