import type { Localized } from "@/lib/i18n/config";
import type { Scheme } from "@/types";

/**
 * Scheme summaries for awareness only. Eligibility is written in general terms
 * and always points villagers to the official website for current rules.
 * Verify the official links before going live.
 */
const verifyRules: Localized = {
  mr: " सविस्तर पात्रता अधिकृत मार्गदर्शक सूचनांनुसार.",
  en: " Detailed eligibility as per official guidelines.",
};

function eligibility(mr: string, en: string): Localized {
  return { mr: mr + verifyRules.mr, en: en + verifyRules.en };
}

const docs = {
  identity: { mr: "ओळखीचा पुरावा", en: "Identity proof" },
  address: { mr: "रहिवासाचा पुरावा", en: "Address proof" },
  bank: { mr: "बँक खात्याचा तपशील", en: "Bank account details" },
  land: { mr: "जमिनीचे कागदपत्र (७/१२, ८अ)", en: "Land records (7/12, 8A)" },
  ration: { mr: "रेशन कार्ड", en: "Ration card" },
  photo: { mr: "पासपोर्ट आकाराचा फोटो", en: "Passport-size photograph" },
  birth: { mr: "जन्म दाखला", en: "Birth certificate" },
  income: { mr: "उत्पन्नाचा दाखला (लागू असल्यास)", en: "Income certificate (if applicable)" },
} satisfies Record<string, Localized>;

export const schemes: Scheme[] = [
  {
    id: "pm-kisan",
    level: "central",
    category: "agriculture",
    featured: true,
    visible: true,
    title: { mr: "प्रधानमंत्री किसान सन्मान निधी (पीएम-किसान)", en: "PM Kisan Samman Nidhi (PM-KISAN)" },
    description: {
      mr: "शेतकरी कुटुंबांना थेट बँक खात्यात आर्थिक मदत देणारी केंद्र शासनाची योजना.",
      en: "Central government scheme giving income support directly to the bank accounts of farmer families.",
    },
    eligibility: eligibility("शेतजमीन असलेली शेतकरी कुटुंबे, काही अपवाद वगळून.", "Landholding farmer families, with some exclusions."),
    documents: [docs.identity, docs.land, docs.bank],
    officialUrl: "https://pmkisan.gov.in",
  },
  {
    id: "pmay-g",
    level: "central",
    category: "housing",
    featured: true,
    visible: true,
    title: { mr: "प्रधानमंत्री आवास योजना – ग्रामीण", en: "Pradhan Mantri Awas Yojana – Gramin" },
    description: {
      mr: "ग्रामीण भागातील गरजू कुटुंबांना पक्के घर बांधण्यासाठी मदत करणारी योजना.",
      en: "Helps eligible rural families without a proper house to build a pucca house.",
    },
    eligibility: eligibility("पक्के घर नसलेली ग्रामीण कुटुंबे, शासनाच्या यादीनुसार.", "Rural families without a pucca house, as per government lists."),
    documents: [docs.identity, docs.bank, docs.ration],
    officialUrl: "https://pmayg.nic.in",
  },
  {
    id: "mgnrega",
    level: "central",
    category: "rural-development",
    featured: true,
    visible: true,
    title: { mr: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना (मनरेगा)", en: "Mahatma Gandhi NREGA (MGNREGA)" },
    description: {
      mr: "ग्रामीण कुटुंबांना अकुशल कामाच्या स्वरूपात रोजगार देणारी योजना. जॉब कार्डसाठी ग्रामपंचायतीकडे नोंदणी केली जाते.",
      en: "Provides wage employment in unskilled work to rural households. Job card registration is done through the Gram Panchayat.",
    },
    eligibility: eligibility("अकुशल काम करण्यास तयार असलेल्या ग्रामीण कुटुंबातील प्रौढ सदस्य.", "Adult members of rural households willing to do unskilled manual work."),
    documents: [docs.identity, docs.photo, docs.bank],
    officialUrl: "https://nrega.nic.in",
  },
  {
    id: "sbm-g",
    level: "central",
    category: "rural-development",
    visible: true,
    title: { mr: "स्वच्छ भारत मिशन (ग्रामीण)", en: "Swachh Bharat Mission (Gramin)" },
    description: {
      mr: "गाव स्वच्छ ठेवणे, शौचालय वापर आणि कचरा व्यवस्थापनासाठी असलेले अभियान.",
      en: "Mission for village cleanliness, toilet use and solid and liquid waste management.",
    },
    eligibility: eligibility("ग्रामीण कुटुंबे आणि ग्रामपंचायती, घटकानुसार.", "Rural households and Gram Panchayats, depending on the component."),
    documents: [docs.identity, docs.bank],
    officialUrl: "https://swachhbharatmission.ddws.gov.in",
  },
  {
    id: "jjm",
    level: "central",
    category: "rural-development",
    visible: true,
    title: { mr: "जल जीवन मिशन", en: "Jal Jeevan Mission" },
    description: {
      mr: "ग्रामीण भागातील प्रत्येक घरात नळाद्वारे सुरक्षित पिण्याचे पाणी पोहोचवण्याचे अभियान.",
      en: "Mission to provide safe drinking water through tap connections to rural households.",
    },
    eligibility: eligibility("ग्रामीण कुटुंबे, गावाच्या पाणीपुरवठा योजनेमार्फत.", "Rural households, through the village water supply plan."),
    documents: [docs.identity, docs.address],
    officialUrl: "https://jaljeevanmission.gov.in",
  },
  {
    id: "pmjay",
    level: "central",
    category: "health",
    visible: true,
    title: { mr: "आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना", en: "Ayushman Bharat – PM Jan Arogya Yojana" },
    description: {
      mr: "पात्र कुटुंबांना सूचीबद्ध रुग्णालयांमध्ये उपचारासाठी आरोग्य विमा संरक्षण देणारी योजना.",
      en: "Health cover for hospital treatment at empanelled hospitals for eligible families.",
    },
    eligibility: eligibility("शासनाच्या यादीतील पात्र कुटुंबे.", "Eligible families as per government lists."),
    documents: [docs.identity, docs.ration],
    officialUrl: "https://pmjay.gov.in",
  },
  {
    id: "pmmvy",
    level: "central",
    category: "women-child",
    visible: true,
    title: { mr: "प्रधानमंत्री मातृ वंदना योजना", en: "Pradhan Mantri Matru Vandana Yojana" },
    description: {
      mr: "गर्भवती आणि स्तनदा मातांना आरोग्य व पोषणासाठी आर्थिक मदत देणारी योजना.",
      en: "Financial support to pregnant women and new mothers for health and nutrition.",
    },
    eligibility: eligibility("पात्र गर्भवती आणि स्तनदा माता.", "Eligible pregnant women and lactating mothers."),
    documents: [docs.identity, docs.bank, { mr: "माता व बाल संरक्षण कार्ड", en: "Mother and Child Protection card" }],
    officialUrl: "https://pmmvy.wcd.gov.in",
  },
  {
    id: "pmuy",
    level: "central",
    category: "women-child",
    visible: true,
    title: { mr: "प्रधानमंत्री उज्ज्वला योजना", en: "Pradhan Mantri Ujjwala Yojana" },
    description: {
      mr: "गरजू कुटुंबातील महिलांना स्वयंपाकाच्या गॅसची (एलपीजी) जोडणी देणारी योजना.",
      en: "Provides LPG cooking gas connections to women from eligible households.",
    },
    eligibility: eligibility("पात्र कुटुंबातील प्रौढ महिला.", "Adult women from eligible households."),
    documents: [docs.identity, docs.ration, docs.bank],
    officialUrl: "https://pmuy.gov.in",
  },
  {
    id: "mjpjay",
    level: "state",
    category: "health",
    featured: true,
    visible: true,
    title: { mr: "महात्मा ज्योतिराव फुले जन आरोग्य योजना", en: "Mahatma Jyotirao Phule Jan Arogya Yojana" },
    description: {
      mr: "महाराष्ट्रातील पात्र कुटुंबांना सूचीबद्ध रुग्णालयांत उपचारासाठी आरोग्य संरक्षण देणारी राज्य शासनाची योजना.",
      en: "Maharashtra government health scheme for treatment at empanelled hospitals for eligible families.",
    },
    eligibility: eligibility("महाराष्ट्रातील पात्र कुटुंबे.", "Eligible families in Maharashtra."),
    documents: [docs.identity, docs.ration],
    officialUrl: "https://www.jeevandayee.gov.in",
  },
  {
    id: "majhi-kanya-bhagyashree",
    level: "state",
    category: "women-child",
    visible: true,
    title: { mr: "माझी कन्या भाग्यश्री योजना", en: "Majhi Kanya Bhagyashree Yojana" },
    description: {
      mr: "मुलींच्या जन्माचे स्वागत आणि त्यांच्या शिक्षणाला प्रोत्साहन देणारी महाराष्ट्र शासनाची योजना.",
      en: "Maharashtra government scheme to welcome the birth of girls and support their education.",
    },
    eligibility: eligibility("पात्र कुटुंबातील मुली.", "Girls from eligible families."),
    documents: [docs.birth, docs.identity, docs.bank],
    officialUrl: "https://womenchild.maharashtra.gov.in",
  },
  {
    id: "ladki-bahin",
    level: "state",
    category: "women-child",
    visible: true,
    title: { mr: "मुख्यमंत्री माझी लाडकी बहीण योजना", en: "Mukhyamantri Majhi Ladki Bahin Yojana" },
    description: {
      mr: "महाराष्ट्रातील पात्र महिलांना थेट बँक खात्यात आर्थिक मदत देणारी राज्य शासनाची योजना.",
      en: "Maharashtra government scheme giving financial support directly to the bank accounts of eligible women.",
    },
    eligibility: eligibility("महाराष्ट्रातील पात्र महिला.", "Eligible women in Maharashtra."),
    documents: [docs.identity, docs.address, docs.bank, docs.income],
    officialUrl: "https://ladakibahin.maharashtra.gov.in",
  },
  {
    id: "mahadbt-farmer",
    level: "state",
    category: "agriculture",
    visible: true,
    title: { mr: "महाडीबीटी शेतकरी योजना", en: "MahaDBT Farmer Schemes" },
    description: {
      mr: "शेती अवजारे, सिंचन आणि इतर कृषी योजनांसाठी एकाच पोर्टलवर अर्ज करण्याची सुविधा.",
      en: "Single portal to apply for state agriculture schemes such as farm equipment and irrigation support.",
    },
    eligibility: eligibility("महाराष्ट्रातील शेतकरी, योजनेनुसार.", "Farmers in Maharashtra, depending on the scheme."),
    documents: [docs.identity, docs.land, docs.bank],
    officialUrl: "https://mahadbt.maharashtra.gov.in",
  },
];
