import type { OfficeContact, VillageInfo } from "@/types";
import { village } from "@/lib/site";

const V = village.name.mr;
const VE = village.name.en;

/**
 * SAMPLE village information. None of this is official historical or
 * statistical data; every page that shows it carries a "demo" label.
 */
export const villageInfo: VillageInfo = {
  introduction: {
    mr: `${V} हे महाराष्ट्रातील सोलापूर जिल्ह्यातील एक गाव आहे (नमुना वेबसाइट). शेती हा गावातील बहुतेक कुटुंबांचा मुख्य व्यवसाय आहे. ग्रामपंचायत गावातील पाणीपुरवठा, स्वच्छता, रस्ते, दिवाबत्ती आणि विविध दाखल्यांची कामे पाहते.`,
    en: `${VE} is a village in Solapur district, Maharashtra (demo website). Farming is the main occupation of most families. The Gram Panchayat looks after water supply, cleanliness, roads, street lights and various certificates in the village.`,
  },
  history: {
    mr: "गावाचा इतिहास येथे लिहिला जाईल. ग्रामपंचायत आणि ज्येष्ठ ग्रामस्थांकडून खात्रीशीर माहिती मिळाल्यानंतरच हा भाग भरला जाईल, जेणेकरून कोणतीही चुकीची माहिती प्रसिद्ध होणार नाही.",
    en: "The history of the village will be written here. This section will be filled only after verified information is received from the Gram Panchayat and senior villagers, so that no incorrect information is published.",
  },
  geography: {
    mr: `${V} गाव सोलापूर जिल्ह्यात आहे. गावाचे क्षेत्रफळ, जवळची गावे, रस्ते आणि हवामानाची माहिती खात्री झाल्यानंतर येथे दिली जाईल. सोलापूर जिल्हा हा महाराष्ट्राच्या दक्षिण-पूर्व भागात आहे.`,
    en: `${VE} village is in Solapur district. Details of the village area, nearby villages, roads and climate will be added here after verification. Solapur district lies in the south-eastern part of Maharashtra.`,
  },
  development: [
    {
      mr: "पाणीपुरवठा: घराघरात नळाद्वारे पाणी पोहोचवण्याचे काम (नमुना माहिती).",
      en: "Water supply: work to provide tap water to every household (sample information).",
    },
    {
      mr: "रस्ते: गावातील अंतर्गत रस्त्यांचे काँक्रीटीकरण (नमुना माहिती).",
      en: "Roads: concreting of internal village roads (sample information).",
    },
    {
      mr: "स्वच्छता: ओला व सुका कचरा वेगळा गोळा करण्याची व्यवस्था (नमुना माहिती).",
      en: "Cleanliness: separate collection of wet and dry waste (sample information).",
    },
    {
      mr: "दिवाबत्ती: मुख्य रस्त्यांवर सौर पथदिवे (नमुना माहिती).",
      en: "Street lights: solar street lights on main roads (sample information).",
    },
  ],
  stats: [
    { id: "population", icon: "users", value: 3850, label: { mr: "लोकसंख्या", en: "Population" } },
    { id: "households", icon: "house", value: 780, label: { mr: "कुटुंबे", en: "Households" } },
    { id: "wards", icon: "grid", value: 4, label: { mr: "प्रभाग", en: "Wards" } },
    { id: "literacy", icon: "book", value: 78, unit: { mr: "%", en: "%" }, label: { mr: "साक्षरता", en: "Literacy" } },
  ],
  demographics: [
    { id: "male", icon: "users", value: 1980, label: { mr: "पुरुष", en: "Male" } },
    { id: "female", icon: "users", value: 1870, label: { mr: "महिला", en: "Female" } },
    { id: "children", icon: "baby", value: 520, label: { mr: "० ते ६ वयोगटातील मुले", en: "Children aged 0–6" } },
    { id: "farmers", icon: "sprout", value: 610, label: { mr: "शेतकरी कुटुंबे", en: "Farming households" } },
  ],
  facilities: [
    {
      id: "school",
      icon: "school",
      name: { mr: "प्राथमिक शाळा", en: "Primary school" },
      description: { mr: "इयत्ता १ ते ७ (नमुना माहिती)", en: "Classes 1 to 7 (sample information)" },
    },
    {
      id: "anganwadi",
      icon: "baby",
      name: { mr: "अंगणवाडी", en: "Anganwadi" },
      description: { mr: "लहान मुले आणि मातांसाठी (नमुना माहिती)", en: "For young children and mothers (sample information)" },
    },
    {
      id: "health",
      icon: "clinic",
      name: { mr: "आरोग्य उपकेंद्र", en: "Health sub-centre" },
      description: { mr: "प्राथमिक आरोग्य सेवा (नमुना माहिती)", en: "Basic health services (sample information)" },
    },
    {
      id: "water",
      icon: "droplets",
      name: { mr: "पाणीपुरवठा योजना", en: "Water supply scheme" },
      description: { mr: "पाण्याची टाकी आणि नळ जोडण्या (नमुना माहिती)", en: "Water tank and tap connections (sample information)" },
    },
    {
      id: "library",
      icon: "book",
      name: { mr: "वाचनालय", en: "Library" },
      description: { mr: "वर्तमानपत्रे आणि पुस्तके (नमुना माहिती)", en: "Newspapers and books (sample information)" },
    },
    {
      id: "ration",
      icon: "store",
      name: { mr: "स्वस्त धान्य दुकान", en: "Fair price shop" },
      description: { mr: "रेशन वितरण (नमुना माहिती)", en: "Ration distribution (sample information)" },
    },
  ],
  representatives: [
    { id: "sarpanch", role: { mr: "सरपंच", en: "Sarpanch" }, name: { mr: "नाव अद्ययावत करायचे आहे", en: "Name to be updated" } },
    { id: "upsarpanch", role: { mr: "उपसरपंच", en: "Deputy Sarpanch" }, name: { mr: "नाव अद्ययावत करायचे आहे", en: "Name to be updated" } },
    { id: "gramsevak", role: { mr: "ग्रामसेवक / ग्रामपंचायत अधिकारी", en: "Gramsevak / Gram Panchayat Officer" }, name: { mr: "नाव अद्ययावत करायचे आहे", en: "Name to be updated" } },
    { id: "member-1", role: { mr: "सदस्य", en: "Member" }, ward: { mr: "प्रभाग १", en: "Ward 1" }, name: { mr: "नाव अद्ययावत करायचे आहे", en: "Name to be updated" } },
    { id: "member-2", role: { mr: "सदस्य", en: "Member" }, ward: { mr: "प्रभाग २", en: "Ward 2" }, name: { mr: "नाव अद्ययावत करायचे आहे", en: "Name to be updated" } },
    { id: "member-3", role: { mr: "सदस्य", en: "Member" }, ward: { mr: "प्रभाग ३", en: "Ward 3" }, name: { mr: "नाव अद्ययावत करायचे आहे", en: "Name to be updated" } },
  ],
};

/** Placeholder office contact details — not real numbers or addresses. */
export const officeContact: OfficeContact = {
  address: {
    mr: `ग्रामपंचायत कार्यालय, मु. पो. ${V}, जिल्हा सोलापूर, महाराष्ट्र – पिन कोड (नमुना)`,
    en: `Gram Panchayat Office, At/Post ${VE}, Dist. Solapur, Maharashtra – PIN (sample)`,
  },
  phone: "0000-000000",
  helpline: "00000 00000",
  email: "office@raleras-gp.example",
  timings: {
    mr: "सोमवार ते शुक्रवार, सकाळी १० ते सायंकाळी ५:४५ (नमुना वेळ)",
    en: "Monday to Friday, 10:00 am to 5:45 pm (sample timings)",
  },
  gramsevak: {
    name: { mr: "ग्रामसेवक (नाव अद्ययावत करायचे आहे)", en: "Gramsevak (name to be updated)" },
    phone: "00000 00001",
  },
};
