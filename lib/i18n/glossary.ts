/**
 * Central glossary of frequently used Marathi terms.
 *
 * Use these entries (instead of retyping the words) wherever a term appears
 * in the interface, so the same idea is always called the same thing.
 *
 * IMPORTANT: this wording has NOT been officially verified. Entries marked
 * `review` should be checked by a native Marathi speaker, ideally together
 * with the Gram Panchayat office, before the website goes live.
 */
export interface GlossaryEntry {
  mr: string;
  en: string;
  /** Why this term needs a native speaker's or the office's confirmation. */
  review?: string;
}

export const glossary = {
  home: { mr: "मुख्यपृष्ठ", en: "Home" },
  about: { mr: "गावाविषयी", en: "About Village" },
  onlineServices: { mr: "ऑनलाइन सेवा", en: "Online Services" },
  governmentSchemes: { mr: "शासकीय योजना", en: "Government Schemes" },
  notices: { mr: "सूचना", en: "Notices" },
  gallery: {
    mr: "छायाचित्र दालन",
    en: "Photo Gallery",
    review: "Formal term. 'फोटो गॅलरी' is also widely understood; confirm which villagers prefer.",
  },
  contact: { mr: "संपर्क", en: "Contact" },
  gramsevak: {
    mr: "ग्रामसेवक",
    en: "Gramsevak",
    review: "The post is now often called 'ग्रामपंचायत अधिकारी'. Confirm the designation used by the office.",
  },
  gramPanchayat: { mr: "ग्रामपंचायत", en: "Gram Panchayat" },
  gramSabha: { mr: "ग्रामसभा", en: "Gram Sabha" },
  application: { mr: "अर्ज", en: "Application" },
  requiredDocuments: { mr: "आवश्यक कागदपत्रे", en: "Required documents" },
  applicationStatus: { mr: "अर्जाची स्थिती", en: "Application status" },
  applyNow: { mr: "अर्ज करा", en: "Apply now" },
  certificate: { mr: "दाखला", en: "Certificate" },
  houseTax: { mr: "घरपट्टी", en: "House tax" },
  waterTax: { mr: "पाणीपट्टी", en: "Water tax" },
  propertyExtract: {
    mr: "मालमत्तेचा उतारा (नमुना ८)",
    en: "Property extract (Form No. 8)",
    review: "Confirm the exact register/form name used by the office.",
  },
  mobile: {
    mr: "मोबाईल",
    en: "Mobile",
    review: "Both 'मोबाईल' and 'मोबाइल' are in use; 'मोबाईल' is used throughout this site for consistency.",
  },
  demo: { mr: "नमुना", en: "Demo / sample" },
  officeHours: { mr: "कार्यालयीन वेळ", en: "Office hours" },
  ward: { mr: "प्रभाग", en: "Ward", review: "'वॉर्ड' is also common in spoken Marathi." },
  dayTheme: { mr: "दिवसाचा मोड", en: "Day theme", review: "Interface term; confirm it reads naturally." },
  nightTheme: { mr: "रात्रीचा मोड", en: "Night theme", review: "Interface term; confirm it reads naturally." },
} satisfies Record<string, GlossaryEntry>;

export type GlossaryKey = keyof typeof glossary;
