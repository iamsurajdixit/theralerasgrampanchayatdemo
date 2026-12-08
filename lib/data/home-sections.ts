/**
 * Static, configurable content for the home page sections added in the
 * 2026 redesign: officials, RTI and voter services, village development and
 * the quick-access bar.
 *
 * Everything here is plain data so it can be edited without touching the
 * components (and moved to Supabase later).
 *
 * IMPORTANT: names marked `sample: true` are placeholders, not real people.
 * Replace them with verified official details before the site goes live.
 */
import type { IconName } from "@/components/ui/icon";
import type { Localized } from "@/lib/i18n/config";

/* ------------------------------------------------------------------ */
/* Officials                                                           */
/* ------------------------------------------------------------------ */

export interface OfficialProfile {
  id: string;
  name: Localized;
  designation: Localized;
  /**
   * Path under /public, e.g. "/images/officials/official-05.jpg".
   * Leave undefined to show the neutral placeholder portrait.
   * Use a square photo (about 640×640 px) for the best result.
   */
  photo?: string;
  /** True while the name / designation is placeholder information. */
  sample: boolean;
}

/**
 * माननीय मंत्री व पदाधिकारी — shown as one row of four on desktop.
 * Photographs are the files supplied by the Gram Panchayat in
 * public/images/officials/ (square portraits, used unaltered).
 */
export const honourableLeaders: OfficialProfile[] = [
  {
    id: "chief-minister",
    photo: "/images/officials/मुख्यमंत्री.png",
    name: { mr: "देवेंद्र फडणवीस", en: "Devendra Fadnavis" },
    designation: { mr: "माननीय मुख्यमंत्री", en: "Hon. Chief Minister" },
    sample: false,
  },
  {
    id: "deputy-cm-1",
    photo: "/images/officials/उपमुख्यमंत्री 1.png",
    name: { mr: "एकनाथ शिंदे", en: "Eknath Shinde" },
    designation: { mr: "माननीय उपमुख्यमंत्री", en: "Hon. Deputy Chief Minister" },
    sample: false,
  },
  {
    id: "deputy-cm-2",
    photo: "/images/officials/उपमुख्यमंत्री 2.png",
    name: { mr: "सुनेत्रा अजित पवार", en: "Sunetra Ajit Pawar" },
    designation: { mr: "माननीय उपमुख्यमंत्री", en: "Hon. Deputy Chief Minister" },
    sample: false,
  },
  {
    id: "rural-development-minister",
    // File: "ग्रामविकास, मंत्री.png". The comma must stay percent-encoded (%2C),
    // otherwise the image optimiser requests the file with a raw comma and gets a 404.
    photo: "/images/officials/ग्रामविकास%2C मंत्री.png",
    name: { mr: "जयकुमार गोरे", en: "Jaykumar Gore" },
    designation: {
      mr: "माननीय मंत्री, ग्रामविकास व पंचायतराज विभाग",
      en: "Hon. Minister, Rural Development and Panchayat Raj Department",
    },
    sample: false,
  },
];

/** ग्रामपंचायत पदाधिकारी. The roles are standard Gram Panchayat posts; names are placeholders. */
// Photos: 1000×1000 web copies (in /web) made from the supplied square
// originals सरपंच.png, उपसरपंच.png and ग्रामपंचायत अधिकारी.png.
export const panchayatOfficeBearers: OfficialProfile[] = [
  { id: "sarpanch", photo: "/images/officials/web/सरपंच.webp", designation: { mr: "सरपंच", en: "Sarpanch" }, name: { mr: "नमुना नाव (सरपंच)", en: "Sample Name (Sarpanch)" }, sample: true },
  { id: "upsarpanch", photo: "/images/officials/web/उपसरपंच.webp", designation: { mr: "उपसरपंच", en: "Deputy Sarpanch" }, name: { mr: "नमुना नाव (उपसरपंच)", en: "Sample Name (Deputy Sarpanch)" }, sample: true },
  { id: "gp-officer", photo: "/images/officials/web/ग्रामपंचायत अधिकारी.webp", designation: { mr: "ग्रामपंचायत अधिकारी", en: "Gram Panchayat Officer" }, name: { mr: "नमुना नाव (अधिकारी)", en: "Sample Name (Officer)" }, sample: true },
];

/* ------------------------------------------------------------------ */
/* Official external services (RTI, voter services)                    */
/* ------------------------------------------------------------------ */

export interface ExternalServiceLink {
  id: string;
  icon: IconName;
  title: Localized;
  description: Localized;
  cta: Localized;
  url: string;
  /** Short name of the official portal, shown on the card. */
  portal: Localized;
  secondary?: { label: Localized; url: string };
}

export const rtiService: ExternalServiceLink = {
  id: "rti",
  icon: "rti",
  title: { mr: "माहितीचा अधिकार (RTI)", en: "Right to Information (RTI)" },
  description: {
    mr: "शासकीय कार्यालयांकडून आवश्यक माहिती मिळवण्यासाठी माहितीच्या अधिकारांतर्गत ऑनलाइन अर्ज करा.",
    en: "Apply online under the Right to Information Act to get the information you need from government offices.",
  },
  cta: { mr: "RTI अर्ज करा", en: "Apply for RTI" },
  url: "https://rtionline.maharashtra.gov.in/",
  portal: { mr: "महाराष्ट्र शासन — आरटीआय ऑनलाइन", en: "Government of Maharashtra — RTI Online" },
  secondary: {
    label: { mr: "RTI अर्जाची माहिती व स्थिती", en: "RTI information and status" },
    url: "https://rti.maharashtra.gov.in/",
  },
};

export const voterServices: ExternalServiceLink[] = [
  {
    id: "voter-search",
    icon: "search",
    title: { mr: "मतदार यादीत नाव शोधा", en: "Search your name in the voter list" },
    description: {
      mr: "आपले नाव मतदार यादीत आहे की नाही ते ऑनलाइन तपासा.",
      en: "Check online whether your name is in the electoral roll.",
    },
    cta: { mr: "नाव शोधा", en: "Search name" },
    url: "https://electoralsearch.eci.gov.in/",
    portal: { mr: "भारत निवडणूक आयोग", en: "Election Commission of India" },
  },
  {
    id: "voter-list",
    icon: "download",
    title: { mr: "मतदार यादी डाउनलोड करा", en: "Download the voter list" },
    description: {
      mr: "महाराष्ट्रातील अधिकृत मतदार यादी आणि संबंधित माहिती मिळवा.",
      en: "Get the official electoral roll for Maharashtra and related information.",
    },
    cta: { mr: "मतदार यादी पहा", en: "View voter list" },
    url: "https://voters.eci.gov.in/download-eroll",
    portal: { mr: "भारत निवडणूक आयोग", en: "Election Commission of India" },
  },
  {
    id: "voter-services",
    icon: "userPen",
    title: { mr: "मतदार नोंदणी व दुरुस्ती", en: "Voter registration and corrections" },
    description: {
      mr: "नवीन मतदार नोंदणी, माहिती दुरुस्ती आणि इतर निवडणूक सेवा मिळवा.",
      en: "New voter registration, corrections to your details and other election services.",
    },
    cta: { mr: "अधिकृत पोर्टल उघडा", en: "Open official portal" },
    url: "https://voters.eci.gov.in/",
    portal: { mr: "भारत निवडणूक आयोग", en: "Election Commission of India" },
  },
];

/* ------------------------------------------------------------------ */
/* Village development                                                 */
/* ------------------------------------------------------------------ */

export interface DevelopmentArea {
  id: string;
  icon: IconName;
  title: Localized;
  /** SAMPLE description. Replace with verified information. */
  description: Localized;
  /** Optional photo path under /public (16:10 works best). */
  image?: string;
}

export const developmentAreas: DevelopmentArea[] = [
  {
    id: "roads",
    icon: "road",
    image: "/images/gallery/road.svg",
    title: { mr: "रस्ते व पायाभूत सुविधा", en: "Roads and infrastructure" },
    description: { mr: "गावातील रस्ते, गटारे आणि पायाभूत सुविधांची माहिती येथे दिली जाईल.", en: "Information about village roads, drains and infrastructure will be shown here." },
  },
  {
    id: "water",
    icon: "droplets",
    image: "/images/gallery/water-tank.svg",
    title: { mr: "पाणीपुरवठा", en: "Water supply" },
    description: { mr: "पिण्याच्या पाण्याची सोय आणि पाणीपुरवठा योजनांची माहिती.", en: "Information about drinking water and water supply schemes." },
  },
  {
    id: "sanitation",
    icon: "clean",
    title: { mr: "स्वच्छता", en: "Sanitation" },
    description: { mr: "स्वच्छ गाव, कचरा व्यवस्थापन आणि स्वच्छता उपक्रमांची माहिती.", en: "Information about a clean village, waste management and sanitation drives." },
  },
  {
    id: "streetlights",
    icon: "light",
    image: "/images/gallery/streetlight.svg",
    title: { mr: "पथदिवे", en: "Street lights" },
    description: { mr: "गावातील पथदिवे आणि सार्वजनिक प्रकाश व्यवस्थेची माहिती.", en: "Information about street lights and public lighting." },
  },
  {
    id: "education",
    icon: "school",
    image: "/images/gallery/school.svg",
    title: { mr: "शिक्षण", en: "Education" },
    description: { mr: "शाळा, अंगणवाडी आणि शैक्षणिक सुविधांची माहिती.", en: "Information about schools, anganwadi and education facilities." },
  },
  {
    id: "health",
    icon: "health",
    image: "/images/gallery/health-camp.svg",
    title: { mr: "आरोग्य", en: "Health" },
    description: { mr: "आरोग्य सुविधा, शिबिरे आणि आरोग्य जनजागृतीची माहिती.", en: "Information about health facilities, camps and awareness." },
  },
  {
    id: "plantation",
    icon: "trees",
    image: "/images/gallery/plantation.svg",
    title: { mr: "वृक्षारोपण", en: "Tree plantation" },
    description: { mr: "वृक्षारोपण आणि पर्यावरण संवर्धन उपक्रमांची माहिती.", en: "Information about tree plantation and environment care." },
  },
  {
    id: "public-facilities",
    icon: "building",
    title: { mr: "सार्वजनिक सुविधा", en: "Public facilities" },
    description: { mr: "सभागृह, वाचनालय आणि इतर सार्वजनिक सुविधांची माहिती.", en: "Information about the community hall, library and other public facilities." },
  },
];

/* ------------------------------------------------------------------ */
/* Quick access                                                        */
/* ------------------------------------------------------------------ */

export interface QuickAccessItem {
  id: string;
  icon: IconName;
  label: Localized;
  /** Internal site path (without language prefix) or an absolute official URL. */
  href: string;
  external?: boolean;
}

/** Only existing pages or official portals. */
export const quickAccess: QuickAccessItem[] = [
  { id: "birth", icon: "baby", label: { mr: "जन्म दाखला", en: "Birth certificate" }, href: "/services/birth-certificate" },
  { id: "death", icon: "fileText", label: { mr: "मृत्यू दाखला", en: "Death certificate" }, href: "/services/death-certificate" },
  // No online form yet: opens the "other services" page, which explains how to apply at the office.
  { id: "marriage", icon: "marriage", label: { mr: "विवाह नोंदणी", en: "Marriage registration" }, href: "/services/other-services" },
  { id: "rti", icon: "rti", label: { mr: "RTI अर्ज", en: "RTI application" }, href: "/services/rti" },
  { id: "voter", icon: "vote", label: { mr: "मतदार यादी", en: "Voter list" }, href: "#voter-services" },
  { id: "contact", icon: "phone", label: { mr: "संपर्क", en: "Contact" }, href: "/contact" },
];

/* ------------------------------------------------------------------ */
/* Section text                                                        */
/* ------------------------------------------------------------------ */

export const homeSectionText = {
  quickAccessTitle: { mr: "झटपट सेवा", en: "Quick access" },
  officialPortal: { mr: "अधिकृत शासकीय पोर्टल", en: "Official government portal" },
  externalNote: {
    mr: "हे बटण अधिकृत शासकीय वेबसाइट नवीन टॅबमध्ये उघडते. अर्ज, शोध आणि नोंदणी त्याच अधिकृत वेबसाइटवर होते — ग्रामपंचायतीची ही वेबसाइट कोणतीही माहिती घेत नाही किंवा अर्ज स्वीकारत नाही.",
    en: "These buttons open the official government website in a new tab. Applications, searches and registrations happen on that official website — this Gram Panchayat website does not collect any details or accept applications.",
  },
  rtiTitle: { mr: "माहितीचा अधिकार", en: "Right to Information" },
  rtiText: {
    mr: "RTI अर्ज महाराष्ट्र शासनाच्या अधिकृत पोर्टलवर केला जातो.",
    en: "RTI applications are made on the official Government of Maharashtra portal.",
  },
  voterTitle: { mr: "मतदार सेवा", en: "Voter services" },
  voterText: {
    mr: "आपले नाव मतदार यादीत तपासा आणि निवडणुकीशी संबंधित अधिकृत माहिती मिळवा.",
    en: "Check your name in the voter list and get official election-related information.",
  },
  voterStepsTitle: { mr: "कसे वापरावे?", en: "How to use" },
  voterSteps: [
    { mr: "खालील बटण दाबा. भारत निवडणूक आयोगाची अधिकृत वेबसाइट उघडेल.", en: "Tap a button below. The official Election Commission of India website opens." },
    { mr: "त्या वेबसाइटवर आपले नाव, जिल्हा किंवा EPIC क्रमांक भरा.", en: "Enter your name, district or EPIC number on that website." },
    { mr: "निकाल त्याच अधिकृत वेबसाइटवर दिसेल.", en: "The result is shown on that official website." },
  ],
  voterDisclaimer: {
    mr: "मतदार यादीतील शोध आणि नोंदणी भारत निवडणूक आयोगाच्या अधिकृत पोर्टलवर होते. ही वेबसाइट आधार क्रमांक, EPIC क्रमांक किंवा कोणतीही वैयक्तिक माहिती घेत नाही आणि नोंदणीची खात्री करत नाही.",
    en: "Voter list search and registration are handled by the official Election Commission of India portal. This website does not ask for Aadhaar, EPIC numbers or any personal details, and does not verify registration.",
  },
  leadersTitle: { mr: "माननीय मंत्री व पदाधिकारी", en: "Honourable Ministers and Office-bearers" },
  leadersText: {
    mr: "महाराष्ट्र शासनाचे माननीय मुख्यमंत्री, उपमुख्यमंत्री व ग्रामविकास मंत्री.",
    en: "The Hon. Chief Minister, Deputy Chief Ministers and Rural Development Minister of the Government of Maharashtra.",
  },
  panchayatTitle: { mr: "ग्रामपंचायत पदाधिकारी", en: "Gram Panchayat Office-bearers" },
  panchayatText: {
    mr: "ग्रामपंचायतीचे पदाधिकारी. नावे नमुना आहेत — अधिकृत माहिती मिळाल्यावर अद्ययावत केली जातील.",
    en: "Office-bearers of the Gram Panchayat. Names are samples and will be updated with official information.",
  },
  photoToBeAdded: { mr: "फोटो लवकरच", en: "Photo coming soon" },
  sampleInfo: { mr: "नमुना माहिती", en: "Sample information" },
  developmentTitle: { mr: "आमच्या गावाचा विकास", en: "Development of our village" },
  developmentText: {
    mr: "गावातील विकासकामे आणि सुविधा. येथील वर्णन नमुना आहे — अधिकृत माहिती आणि फोटो लवकरच जोडले जातील.",
    en: "Development work and facilities in the village. These descriptions are samples — official details and photos will be added soon.",
  },
} as const;
