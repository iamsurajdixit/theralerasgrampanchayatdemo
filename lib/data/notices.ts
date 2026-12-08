import type { Notice } from "@/types";

/**
 * Demo notices. Every notice is fictional and dates are illustrative.
 * Body text uses blank lines ("\n\n") to separate paragraphs.
 */
export const notices: Notice[] = [
  {
    id: "gram-sabha-december-2026",
    category: "gram-sabha",
    important: true,
    published: true,
    publishedOn: "2026-11-28",
    title: { mr: "विशेष ग्रामसभेची सूचना (नमुना)", en: "Notice of Special Gram Sabha (demo)" },
    summary: {
      mr: "गावाच्या विकास आराखड्यावर चर्चा करण्यासाठी विशेष ग्रामसभा आयोजित करण्यात येत आहे.",
      en: "A special Gram Sabha is being held to discuss the village development plan.",
    },
    body: {
      mr: "सर्व ग्रामस्थांना कळविण्यात येते की गावाच्या पुढील वर्षाच्या विकास आराखड्यावर चर्चा करण्यासाठी विशेष ग्रामसभा आयोजित करण्यात येत आहे.\n\nठिकाण: ग्रामपंचायत कार्यालयाचे सभागृह (नमुना). वेळ: सकाळी ११ वाजता (नमुना).\n\nसर्व ग्रामस्थांनी, विशेषतः महिला आणि युवकांनी, मोठ्या संख्येने उपस्थित राहावे.\n\nही नमुना सूचना आहे.",
      en: "All villagers are informed that a special Gram Sabha is being held to discuss next year's village development plan.\n\nVenue: Gram Panchayat office hall (sample). Time: 11 am (sample).\n\nAll villagers, especially women and youth, are requested to attend in large numbers.\n\nThis is a demo notice.",
    },
  },
  {
    id: "water-supply-maintenance",
    category: "water",
    important: true,
    published: true,
    publishedOn: "2026-11-25",
    title: { mr: "पाणीपुरवठा देखभाल कामाची सूचना (नमुना)", en: "Water supply maintenance notice (demo)" },
    summary: {
      mr: "पाण्याच्या टाकीच्या स्वच्छतेमुळे एक दिवस पाणीपुरवठा बंद राहील.",
      en: "Water supply will be stopped for one day for cleaning of the water tank.",
    },
    body: {
      mr: "गावातील पाण्याच्या टाकीची स्वच्छता आणि देखभाल करण्यात येणार असल्याने एक दिवस पाणीपुरवठा बंद राहील.\n\nकृपया आदल्या दिवशी आवश्यक पाणी साठवून ठेवावे आणि सहकार्य करावे.\n\nही नमुना सूचना आहे.",
      en: "Water supply will be stopped for one day because the village water tank will be cleaned and maintained.\n\nPlease store the water you need on the previous day and cooperate.\n\nThis is a demo notice.",
    },
  },
  {
    id: "property-tax-reminder",
    category: "tax",
    important: false,
    published: true,
    publishedOn: "2026-11-20",
    title: { mr: "घरपट्टी व पाणीपट्टी भरण्याबाबत आवाहन (नमुना)", en: "Reminder to pay house and water tax (demo)" },
    summary: {
      mr: "थकीत घरपट्टी आणि पाणीपट्टी वेळेत भरून ग्रामपंचायतीला सहकार्य करावे.",
      en: "Please pay pending house tax and water tax on time and support the Gram Panchayat.",
    },
    body: {
      mr: "सर्व मालमत्ताधारकांना आवाहन करण्यात येते की त्यांनी चालू वर्षाची घरपट्टी आणि पाणीपट्टी ग्रामपंचायत कार्यालयात वेळेत भरावी.\n\nकर भरल्यानंतर पावती अवश्य घ्यावी. कराच्या रकमेतूनच गावातील पाणीपुरवठा, दिवाबत्ती आणि स्वच्छतेची कामे केली जातात.\n\nही नमुना सूचना आहे.",
      en: "All property holders are requested to pay this year's house tax and water tax at the Gram Panchayat office on time.\n\nPlease always collect a receipt after payment. Tax money is used for water supply, street lights and cleanliness in the village.\n\nThis is a demo notice.",
    },
  },
  {
    id: "health-camp",
    category: "health",
    important: false,
    published: true,
    publishedOn: "2026-11-15",
    title: { mr: "मोफत आरोग्य तपासणी शिबिर (नमुना)", en: "Free health check-up camp (demo)" },
    summary: {
      mr: "ज्येष्ठ नागरिक, महिला आणि मुलांसाठी आरोग्य तपासणी शिबिराचे आयोजन.",
      en: "A health check-up camp for senior citizens, women and children.",
    },
    body: {
      mr: "ग्रामपंचायत आणि आरोग्य विभागाच्या सहकार्याने गावात आरोग्य तपासणी शिबिराचे आयोजन करण्यात येत आहे (नमुना).\n\nरक्तदाब, मधुमेह तपासणी आणि सर्वसाधारण आरोग्य सल्ला दिला जाईल. येताना जुनी औषधे आणि तपासणी अहवाल सोबत आणावेत.\n\nही नमुना सूचना आहे.",
      en: "A health check-up camp is being organised in the village with the support of the health department (sample).\n\nBlood pressure and sugar checks and general health advice will be provided. Please bring your current medicines and old reports.\n\nThis is a demo notice.",
    },
  },
  {
    id: "scheme-awareness-camp",
    category: "schemes",
    important: false,
    published: true,
    publishedOn: "2026-11-10",
    title: { mr: "शासकीय योजना माहिती शिबिर (नमुना)", en: "Government schemes awareness camp (demo)" },
    summary: {
      mr: "शेतकरी, महिला आणि ज्येष्ठ नागरिकांसाठी शासकीय योजनांची माहिती देणारे शिबिर.",
      en: "A camp to share information about government schemes for farmers, women and senior citizens.",
    },
    body: {
      mr: "ग्रामस्थांना विविध शासकीय योजनांची माहिती मिळावी यासाठी माहिती शिबिर आयोजित करण्यात येत आहे.\n\nयोजनांसाठी लागणारी कागदपत्रे आणि अर्ज कसा करावा याबाबत मार्गदर्शन केले जाईल.\n\nही नमुना सूचना आहे.",
      en: "An information camp is being organised so that villagers can learn about various government schemes.\n\nGuidance will be given on the documents needed and how to apply.\n\nThis is a demo notice.",
    },
  },
  {
    id: "cleanliness-drive",
    category: "general",
    important: false,
    published: true,
    publishedOn: "2026-10-30",
    title: { mr: "गाव स्वच्छता मोहीम (नमुना)", en: "Village cleanliness drive (demo)" },
    summary: {
      mr: "गावातील रस्ते आणि सार्वजनिक जागा स्वच्छ करण्यासाठी श्रमदान मोहीम.",
      en: "A community drive to clean village roads and public places.",
    },
    body: {
      mr: "गाव स्वच्छ आणि सुंदर ठेवण्यासाठी स्वच्छता मोहीम राबवण्यात येत आहे. सर्व ग्रामस्थांनी श्रमदानात सहभागी व्हावे.\n\nओला आणि सुका कचरा वेगळा ठेवावा आणि उघड्यावर कचरा टाकू नये.\n\nही नमुना सूचना आहे.",
      en: "A cleanliness drive is being held to keep the village clean and beautiful. All villagers are requested to volunteer.\n\nPlease keep wet and dry waste separate and do not throw waste in the open.\n\nThis is a demo notice.",
    },
  },
  {
    id: "online-services-prototype",
    category: "general",
    important: false,
    published: true,
    publishedOn: "2026-10-15",
    title: { mr: "ग्रामपंचायत वेबसाइटची नमुना आवृत्ती", en: "Prototype version of the Gram Panchayat website" },
    summary: {
      mr: "ही वेबसाइट सध्या नमुना स्वरूपात आहे. येथील ऑनलाइन अर्ज अधिकृत नाहीत.",
      en: "This website is currently a prototype. Online applications here are not official.",
    },
    body: {
      mr: "ग्रामस्थांना माहिती आणि सेवा सहज मिळाव्यात यासाठी ही वेबसाइट तयार केली जात आहे. सध्या ती नमुना स्वरूपात आहे.\n\nयेथील अर्ज कोणत्याही कार्यालयाकडे पाठवले जात नाहीत. अधिकृत कामासाठी कृपया ग्रामपंचायत कार्यालयात भेट द्या.",
      en: "This website is being built so that villagers can access information and services easily. It is currently a prototype.\n\nApplications made here are not sent to any office. For official work, please visit the Gram Panchayat office.",
    },
  },
  {
    id: "tree-plantation-draft",
    category: "general",
    important: false,
    published: false,
    publishedOn: "2026-12-05",
    title: { mr: "वृक्षारोपण कार्यक्रम (नमुना मसुदा)", en: "Tree plantation programme (demo draft)" },
    summary: {
      mr: "ही सूचना अद्याप प्रसिद्ध केलेली नाही (प्रशासन पॅनेलमधील मसुदा).",
      en: "This notice is not published yet (a draft in the admin panel).",
    },
    body: {
      mr: "ही मसुदा सूचना फक्त प्रशासन पॅनेलमध्ये दिसते.",
      en: "This draft notice is only visible in the admin panel.",
    },
  },
];
