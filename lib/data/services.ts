import type { ApplicationFormConfig, ServiceInfo } from "@/types";
import { village } from "@/lib/site";

const V = village.name.mr;
const VE = village.name.en;

/**
 * Mock service directory. Processing times and documents are SAMPLE values,
 * clearly labelled as such in the UI. `authority` separates services handled
 * at the Gram Panchayat office from those provided by other departments.
 */
export const services: ServiceInfo[] = [
  {
    slug: "birth-certificate",
    icon: "baby",
    category: "certificates",
    authority: "gram-panchayat",
    featured: true,
    hasApplicationForm: true,
    title: { mr: "जन्म दाखला", en: "Birth Certificate" },
    summary: {
      mr: "गावात झालेल्या आणि नोंद असलेल्या जन्माचा दाखला मिळवण्यासाठी अर्ज.",
      en: "Apply for a certificate of a birth that took place and was registered in the village.",
    },
    eligibility: {
      mr: "गावात नोंद झालेल्या जन्मासाठी आई-वडील किंवा कुटुंबातील सदस्य.",
      en: "Parents or a family member, for a birth registered in the village.",
    },
    documents: [
      { mr: "रुग्णालयाचा जन्म अहवाल किंवा जन्माची माहिती देणारे पत्र", en: "Hospital birth report or a letter giving birth details" },
      { mr: "आई किंवा वडिलांचा ओळखीचा पुरावा", en: "Identity proof of the mother or father" },
      { mr: "रहिवासाचा पुरावा", en: "Address proof" },
    ],
    process: [
      { mr: "अर्ज भरा आणि मुलाची माहिती द्या.", en: "Fill the application with the child's details." },
      { mr: "आवश्यक कागदपत्रे जोडा.", en: "Attach the required documents." },
      { mr: "कार्यालय जन्म नोंदवहीतील नोंद तपासेल.", en: "The office checks the entry in the birth register." },
      { mr: "तयार झालेला दाखला कार्यालयातून घ्या.", en: "Collect the certificate from the office when it is ready." },
    ],
    processingTime: { mr: "नमुना: ७ कामकाजाचे दिवस", en: "Sample: 7 working days" },
  },
  {
    slug: "death-certificate",
    icon: "scroll",
    category: "certificates",
    authority: "gram-panchayat",
    featured: true,
    hasApplicationForm: true,
    title: { mr: "मृत्यू दाखला", en: "Death Certificate" },
    summary: {
      mr: "गावात झालेल्या आणि नोंद असलेल्या मृत्यूचा दाखला मिळवण्यासाठी अर्ज.",
      en: "Apply for a certificate of a death that took place and was registered in the village.",
    },
    eligibility: {
      mr: "मृत व्यक्तीचे कुटुंबीय किंवा जवळचे नातेवाईक.",
      en: "Family members or close relatives of the deceased person.",
    },
    documents: [
      { mr: "रुग्णालयाचा अहवाल किंवा मृत्यूची माहिती देणारे पत्र", en: "Hospital report or a letter giving details of the death" },
      { mr: "अर्जदाराचा ओळखीचा पुरावा", en: "Identity proof of the applicant" },
    ],
    process: [
      { mr: "अर्ज भरा आणि मृत व्यक्तीची माहिती द्या.", en: "Fill the application with the details of the deceased." },
      { mr: "आवश्यक कागदपत्रे जोडा.", en: "Attach the required documents." },
      { mr: "कार्यालय मृत्यू नोंदवहीतील नोंद तपासेल.", en: "The office checks the entry in the death register." },
      { mr: "तयार झालेला दाखला कार्यालयातून घ्या.", en: "Collect the certificate from the office when it is ready." },
    ],
    processingTime: { mr: "नमुना: ७ कामकाजाचे दिवस", en: "Sample: 7 working days" },
  },
  {
    slug: "residence-certificate",
    icon: "house",
    category: "certificates",
    authority: "gram-panchayat",
    featured: true,
    hasApplicationForm: true,
    title: { mr: "रहिवासी दाखला", en: "Residence Certificate" },
    summary: {
      mr: `तुम्ही ${V} गावात राहता हे दाखवणारा दाखला मिळवण्यासाठी अर्ज.`,
      en: `Apply for a certificate stating that you live in ${VE} village.`,
    },
    eligibility: {
      mr: `${V} गावात राहणारे नागरिक.`,
      en: `People living in ${VE} village.`,
    },
    documents: [
      { mr: "ओळखीचा पुरावा", en: "Identity proof" },
      { mr: "पत्त्याचा पुरावा (उदा. वीज बिल किंवा रेशन कार्ड)", en: "Address proof (for example an electricity bill or ration card)" },
      { mr: "पासपोर्ट आकाराचा फोटो", en: "Passport-size photograph" },
    ],
    process: [
      { mr: "अर्ज भरा आणि गावात किती वर्षांपासून राहता ते लिहा.", en: "Fill the application and mention since when you have lived in the village." },
      { mr: "आवश्यक कागदपत्रे जोडा.", en: "Attach the required documents." },
      { mr: "कार्यालय माहितीची पडताळणी करेल.", en: "The office verifies the details." },
      { mr: "तयार झालेला दाखला कार्यालयातून घ्या.", en: "Collect the certificate from the office when it is ready." },
    ],
    processingTime: { mr: "नमुना: ५ कामकाजाचे दिवस", en: "Sample: 5 working days" },
  },
  {
    slug: "income-certificate",
    icon: "rupee",
    category: "certificates",
    authority: "other-department",
    hasApplicationForm: false,
    department: { mr: "महसूल विभाग (तहसील कार्यालय)", en: "Revenue Department (Tahsil office)" },
    officialPortal: {
      name: { mr: "आपले सरकार पोर्टल", en: "Aaple Sarkar portal" },
      url: "https://aaplesarkar.mahaonline.gov.in",
    },
    title: { mr: "उत्पन्नाचा दाखला (माहिती)", en: "Income Certificate (information)" },
    summary: {
      mr: "उत्पन्नाचा दाखला महसूल विभागाकडून दिला जातो. आपले सरकार पोर्टल किंवा जवळच्या आपले सरकार सेवा केंद्रातून अर्ज करा.",
      en: "The income certificate is issued by the Revenue Department. Apply on the Aaple Sarkar portal or at a nearby Aaple Sarkar Seva Kendra.",
    },
    documents: [
      { mr: "ओळखीचा पुरावा", en: "Identity proof" },
      { mr: "पत्त्याचा पुरावा", en: "Address proof" },
      { mr: "विभागाने मागितलेला उत्पन्नाचा पुरावा", en: "Income proof as required by the department" },
    ],
    process: [
      { mr: "आपले सरकार पोर्टलवर नोंदणी करा किंवा सेवा केंद्रात जा.", en: "Register on the Aaple Sarkar portal or visit a Seva Kendra." },
      { mr: "अर्ज भरा आणि कागदपत्रे अपलोड करा.", en: "Fill the form and upload the documents." },
      { mr: "लागू असलेले शुल्क भरा आणि पोर्टलवर अर्जाची स्थिती पहा.", en: "Pay the applicable fee and track the status on the portal." },
    ],
    processingTime: { mr: "संबंधित विभागाच्या वेळेनुसार", en: "As per the department's timeline" },
  },
  {
    slug: "no-dues-certificate",
    icon: "fileCheck",
    category: "tax-property",
    authority: "gram-panchayat",
    hasApplicationForm: true,
    title: { mr: "थकबाकी नसल्याचा दाखला", en: "No Dues Certificate" },
    summary: {
      mr: "ग्रामपंचायतीचा कोणताही कर थकीत नाही हे दाखवणारा दाखला मिळवण्यासाठी अर्ज.",
      en: "Apply for a certificate stating that no Gram Panchayat taxes are pending.",
    },
    eligibility: {
      mr: "गावातील मालमत्ताधारक, ज्यांचा सर्व कर भरलेला आहे.",
      en: "Property holders in the village whose taxes are fully paid.",
    },
    documents: [
      { mr: "घरपट्टी आणि पाणीपट्टी भरल्याची नवीन पावती", en: "Latest house tax and water tax receipts" },
      { mr: "अर्जदाराचा ओळखीचा पुरावा", en: "Identity proof of the applicant" },
    ],
    process: [
      { mr: "मालमत्ता क्रमांकासह अर्ज भरा.", en: "Fill the application with your property number." },
      { mr: "कर भरल्याच्या पावत्या जोडा.", en: "Attach the tax receipts." },
      { mr: "कार्यालय कर नोंदवही तपासेल.", en: "The office checks the tax register." },
      { mr: "तयार झालेला दाखला कार्यालयातून घ्या.", en: "Collect the certificate from the office when it is ready." },
    ],
    processingTime: { mr: "नमुना: ३ कामकाजाचे दिवस", en: "Sample: 3 working days" },
  },
  {
    slug: "property-tax",
    icon: "building",
    category: "tax-property",
    authority: "gram-panchayat",
    featured: true,
    hasApplicationForm: false,
    title: { mr: "घरपट्टी / मालमत्ता कर", en: "Property / House Tax" },
    summary: {
      mr: "घरपट्टी आणि पाणीपट्टी किती आहे ते जाणून घ्या आणि कार्यालयात कर भरून पावती घ्या.",
      en: "Know your house tax and water tax dues and pay them at the office to get a receipt.",
    },
    eligibility: {
      mr: "गावातील सर्व मालमत्ताधारक.",
      en: "All property holders in the village.",
    },
    documents: [
      { mr: "मालमत्ता क्रमांक", en: "Property number" },
      { mr: "मागील कर भरल्याची पावती (असल्यास)", en: "Previous tax receipt (if available)" },
    ],
    process: [
      { mr: "मालमत्ता क्रमांक सांगून कार्यालयात कराची माहिती घ्या.", en: "Ask the office for your tax details using your property number." },
      { mr: "कार्यालयात कर भरा.", en: "Pay the tax at the office." },
      { mr: "कर भरल्याची पावती जपून ठेवा.", en: "Keep the payment receipt safely." },
    ],
    processingTime: { mr: "कार्यालयात त्याच दिवशी पावती", en: "Receipt the same day at the office" },
  },
  {
    slug: "water-connection",
    icon: "droplets",
    category: "water",
    authority: "gram-panchayat",
    featured: true,
    hasApplicationForm: true,
    title: { mr: "नवीन नळ जोडणी", en: "New Water Connection" },
    summary: {
      mr: "घरासाठी किंवा दुकानासाठी नवीन नळ जोडणी मिळवण्यासाठी अर्ज.",
      en: "Apply for a new tap water connection for your house or shop.",
    },
    eligibility: {
      mr: "गावातील मालमत्ताधारक, ज्यांचा कर भरलेला आहे.",
      en: "Property holders in the village whose taxes are paid.",
    },
    documents: [
      { mr: "मालमत्तेचा उतारा (नमुना ८)", en: "Property extract (Form No. 8)" },
      { mr: "अर्जदाराचा ओळखीचा पुरावा", en: "Identity proof of the applicant" },
      { mr: "कर भरल्याची नवीन पावती", en: "Latest tax receipt" },
    ],
    process: [
      { mr: "मालमत्ता क्रमांक आणि जोडणीचा प्रकार भरून अर्ज करा.", en: "Apply with your property number and connection type." },
      { mr: "कर्मचारी जागेची पाहणी करतील.", en: "Staff will inspect the site." },
      { mr: "मंजुरीनंतर लागू शुल्क भरा.", en: "Pay the applicable charges after approval." },
      { mr: "ठरलेल्या दिवशी नळ जोडणी केली जाईल.", en: "The connection is made on the scheduled day." },
    ],
    processingTime: { mr: "नमुना: १५ कामकाजाचे दिवस", en: "Sample: 15 working days" },
  },
  {
    slug: "property-applications",
    icon: "landmark",
    category: "tax-property",
    authority: "gram-panchayat",
    hasApplicationForm: true,
    title: { mr: "मालमत्तेसंबंधी अर्ज", en: "Property-related Applications" },
    summary: {
      mr: "मालमत्तेचा उतारा (नमुना ८), मालमत्ता नोंदवहीत नाव बदल किंवा नोंदीतील दुरुस्तीसाठी अर्ज.",
      en: "Apply for a property extract (Form No. 8), a name change in the property register, or a correction of details.",
    },
    eligibility: {
      mr: "संबंधित मालमत्तेचे मालक किंवा कायदेशीर वारस.",
      en: "Owners or legal heirs of the property concerned.",
    },
    documents: [
      { mr: "मालकी दाखवणारे कागदपत्र", en: "Document showing ownership" },
      { mr: "अर्जदाराचा ओळखीचा पुरावा", en: "Identity proof of the applicant" },
    ],
    process: [
      { mr: "अर्जाचा प्रकार निवडा आणि मालमत्ता क्रमांक लिहा.", en: "Choose the type of request and enter the property number." },
      { mr: "आवश्यक कागदपत्रे जोडा.", en: "Attach the required documents." },
      { mr: "कार्यालय नोंदी तपासेल आणि आवश्यक असल्यास पुढील प्रक्रिया सांगेल.", en: "The office checks the records and explains any further steps." },
    ],
    processingTime: { mr: "नमुना: अर्जाच्या प्रकारानुसार ७ ते ३० दिवस", en: "Sample: 7 to 30 days depending on the request" },
  },
  {
    slug: "digital-8a",
    icon: "land",
    category: "land-records",
    authority: "other-department",
    hasApplicationForm: false,
    department: { mr: "महसूल विभाग (भूमी अभिलेख)", en: "Revenue Department (Land Records)" },
    officialPortal: {
      name: { mr: "महाभूमी डिजिटल ७/१२ पोर्टल", en: "Mahabhumi Digital 7/12 portal" },
      url: "https://digitalsatbara.mahabhumi.gov.in",
    },
    title: { mr: "डिजिटल ८अ उतारा (माहिती)", en: "Digital 8A Extract (information)" },
    summary: {
      mr: "शेतजमिनीचा डिजिटल ८अ उतारा महसूल विभागाच्या महाभूमी पोर्टलवर मिळतो. हा ग्रामपंचायतीच्या मालमत्ता उताऱ्यापेक्षा (नमुना ८) वेगळा आहे.",
      en: "Digital 8A land extracts are available on the Revenue Department's Mahabhumi portal. This is different from the Gram Panchayat's property extract (Form No. 8).",
    },
    documents: [
      { mr: "गाव, तालुका आणि खाते क्रमांकाची माहिती", en: "Village, taluka and account (khata) number details" },
      { mr: "पोर्टलवर नोंदणीसाठी मोबाईल क्रमांक", en: "A mobile number for portal registration" },
    ],
    process: [
      { mr: "महाभूमी पोर्टल उघडा आणि नोंदणी करा.", en: "Open the Mahabhumi portal and register." },
      { mr: "जिल्हा, तालुका, गाव आणि खाते क्रमांक निवडा.", en: "Select the district, taluka, village and account number." },
      { mr: "लागू शुल्क भरा आणि उतारा डाउनलोड करा.", en: "Pay the applicable fee and download the extract." },
    ],
    processingTime: { mr: "पोर्टलवर लगेच (शुल्क भरल्यानंतर)", en: "Instant on the portal (after payment)" },
  },
  {
    slug: "rti",
    icon: "rti",
    category: "other",
    authority: "other-department",
    hasApplicationForm: false,
    department: { mr: "महाराष्ट्र शासन — आरटीआय ऑनलाइन पोर्टल", en: "Government of Maharashtra — RTI Online portal" },
    officialPortal: {
      name: { mr: "महाराष्ट्र आरटीआय ऑनलाइन (अधिकृत शासकीय पोर्टल)", en: "Maharashtra RTI Online (official government portal)" },
      url: "https://rtionline.maharashtra.gov.in/",
    },
    title: { mr: "माहितीचा अधिकार (RTI)", en: "Right to Information (RTI)" },
    summary: {
      mr: "शासकीय कार्यालयांकडून आवश्यक माहिती मिळवण्यासाठी माहितीच्या अधिकारांतर्गत ऑनलाइन अर्ज करा. अर्ज अधिकृत शासकीय पोर्टलवर स्वीकारला जातो, या वेबसाइटवर नाही.",
      en: "Apply online under the Right to Information Act to get information from government offices. Applications are accepted on the official government portal, not on this website.",
    },
    documents: [
      { mr: "मोबाईल नंबर आणि ई-मेल (पोर्टलवर नोंदणीसाठी)", en: "Mobile number and email (to register on the portal)" },
      { mr: "कोणती माहिती हवी आहे याचे स्पष्ट वर्णन", en: "A clear description of the information you need" },
      { mr: "दारिद्र्य रेषेखालील असल्यास BPL पुरावा (शुल्क माफीसाठी)", en: "BPL proof, if applicable (for fee exemption)" },
    ],
    process: [
      { mr: "महाराष्ट्र आरटीआय ऑनलाइन पोर्टल उघडा.", en: "Open the Maharashtra RTI Online portal." },
      { mr: "विभाग / कार्यालय निवडा आणि हवी असलेली माहिती लिहा.", en: "Select the department / office and describe the information you need." },
      { mr: "पोर्टलवर लागू शुल्क भरा आणि अर्ज क्रमांक जपून ठेवा.", en: "Pay the applicable fee on the portal and keep the application number." },
      { mr: "अर्जाची स्थिती अधिकृत पोर्टलवरच तपासा.", en: "Check the application status on the official portal." },
    ],
    processingTime: { mr: "माहिती अधिकार कायद्यातील कालमर्यादेनुसार", en: "As per the time limits of the RTI Act" },
  },
  {
    slug: "other-services",
    icon: "grid",
    category: "other",
    authority: "gram-panchayat",
    hasApplicationForm: false,
    title: { mr: "इतर ग्रामपंचायत सेवा", en: "Other Gram Panchayat Services" },
    summary: {
      mr: "इतर दाखले, उतारे किंवा अर्जांसाठी ग्रामपंचायत कार्यालयाशी संपर्क साधा. खात्री झालेल्या सेवा पुढे येथे जोडल्या जातील.",
      en: "For other certificates, extracts or applications, contact the Gram Panchayat office. Verified services will be added here later.",
    },
    documents: [
      { mr: "सेवेनुसार कार्यालय कागदपत्रांची यादी देईल", en: "The office will share the document list for each service" },
    ],
    process: [
      { mr: "कार्यालयीन वेळेत कार्यालयाला भेट द्या किंवा फोन करा.", en: "Visit or call the office during working hours." },
      { mr: "तुम्हाला हवी असलेली सेवा सांगा.", en: "Explain the service you need." },
      { mr: "सांगितलेली कागदपत्रे घेऊन अर्ज करा.", en: "Apply with the documents you are asked for." },
    ],
    processingTime: { mr: "सेवेनुसार वेगवेगळा", en: "Varies by service" },
  },
];

const identityProof = { mr: "ओळखीचा पुरावा", en: "Identity proof" };

/** Field and document configuration for the demo application forms. */
export const applicationForms: ApplicationFormConfig[] = [
  {
    serviceSlug: "birth-certificate",
    code: "BC",
    fields: [
      { name: "childName", type: "text", required: true, label: { mr: "मुलाचे / मुलीचे नाव", en: "Child's name" }, hint: { mr: "नाव ठेवले नसल्यास 'नाव नाही' लिहा", en: "Write 'Not named' if the name is not decided" } },
      { name: "dateOfBirth", type: "date", required: true, notInFuture: true, label: { mr: "जन्म तारीख", en: "Date of birth" } },
      {
        name: "gender",
        type: "select",
        required: true,
        label: { mr: "लिंग", en: "Gender" },
        options: [
          { value: "female", label: { mr: "स्त्री", en: "Female" } },
          { value: "male", label: { mr: "पुरुष", en: "Male" } },
          { value: "other", label: { mr: "इतर", en: "Other" } },
        ],
      },
      {
        name: "placeOfBirth",
        type: "select",
        required: true,
        label: { mr: "जन्माचे ठिकाण", en: "Place of birth" },
        options: [
          { value: "hospital", label: { mr: "रुग्णालय", en: "Hospital" } },
          { value: "home", label: { mr: "घर", en: "Home" } },
          { value: "other", label: { mr: "इतर", en: "Other" } },
        ],
      },
      { name: "fatherName", type: "text", required: true, label: { mr: "वडिलांचे नाव", en: "Father's name" } },
      { name: "motherName", type: "text", required: true, label: { mr: "आईचे नाव", en: "Mother's name" } },
    ],
    documents: [
      { id: "birthReport", required: true, label: { mr: "जन्म अहवाल / रुग्णालयाचे पत्र", en: "Birth report / hospital letter" } },
      { id: "idProof", required: true, label: { mr: "आई किंवा वडिलांचा ओळखीचा पुरावा", en: "Identity proof of mother or father" } },
      { id: "addressProof", required: false, label: { mr: "रहिवासाचा पुरावा", en: "Address proof" } },
    ],
  },
  {
    serviceSlug: "death-certificate",
    code: "DC",
    fields: [
      { name: "deceasedName", type: "text", required: true, label: { mr: "मृत व्यक्तीचे पूर्ण नाव", en: "Full name of the deceased" } },
      { name: "dateOfDeath", type: "date", required: true, notInFuture: true, label: { mr: "मृत्यूची तारीख", en: "Date of death" } },
      {
        name: "placeOfDeath",
        type: "select",
        required: true,
        label: { mr: "मृत्यूचे ठिकाण", en: "Place of death" },
        options: [
          { value: "hospital", label: { mr: "रुग्णालय", en: "Hospital" } },
          { value: "home", label: { mr: "घर", en: "Home" } },
          { value: "other", label: { mr: "इतर", en: "Other" } },
        ],
      },
      { name: "relation", type: "text", required: true, label: { mr: "मृत व्यक्तीशी तुमचे नाते", en: "Your relation with the deceased" } },
    ],
    documents: [
      { id: "medicalReport", required: true, label: { mr: "रुग्णालयाचा अहवाल / मृत्यूची माहिती देणारे पत्र", en: "Hospital report / letter about the death" } },
      { id: "idProof", required: true, label: { mr: "अर्जदाराचा ओळखीचा पुरावा", en: "Identity proof of the applicant" } },
    ],
  },
  {
    serviceSlug: "residence-certificate",
    code: "RC",
    fields: [
      { name: "residingSince", type: "number", required: true, notInFuture: true, min: 1900, label: { mr: "कोणत्या वर्षापासून गावात राहता?", en: "Living in the village since (year)" }, hint: { mr: "उदा. 2005", en: "For example 2005" } },
      { name: "purpose", type: "text", required: true, label: { mr: "दाखला कशासाठी हवा आहे?", en: "Purpose of the certificate" }, hint: { mr: "उदा. शाळा प्रवेश", en: "For example school admission" } },
    ],
    documents: [
      { id: "idProof", required: true, label: identityProof },
      { id: "addressProof", required: true, label: { mr: "पत्त्याचा पुरावा", en: "Address proof" } },
      { id: "photo", required: true, label: { mr: "पासपोर्ट आकाराचा फोटो", en: "Passport-size photograph" } },
    ],
  },
  {
    serviceSlug: "no-dues-certificate",
    code: "ND",
    fields: [
      { name: "propertyNumber", type: "text", required: true, label: { mr: "मालमत्ता क्रमांक", en: "Property number" }, hint: { mr: "कर पावतीवर दिलेला क्रमांक", en: "The number printed on your tax receipt" } },
      {
        name: "purpose",
        type: "select",
        required: true,
        label: { mr: "दाखला कशासाठी हवा आहे?", en: "Purpose of the certificate" },
        options: [
          { value: "bank", label: { mr: "बँक कामासाठी", en: "For bank work" } },
          { value: "property", label: { mr: "मालमत्ता व्यवहारासाठी", en: "For a property transaction" } },
          { value: "other", label: { mr: "इतर", en: "Other" } },
        ],
      },
    ],
    documents: [
      { id: "taxReceipt", required: true, label: { mr: "कर भरल्याची नवीन पावती", en: "Latest tax receipt" } },
      { id: "idProof", required: true, label: identityProof },
    ],
  },
  {
    serviceSlug: "water-connection",
    code: "WC",
    fields: [
      { name: "propertyNumber", type: "text", required: true, label: { mr: "मालमत्ता क्रमांक", en: "Property number" }, hint: { mr: "कर पावतीवर दिलेला क्रमांक", en: "The number printed on your tax receipt" } },
      {
        name: "connectionType",
        type: "select",
        required: true,
        label: { mr: "जोडणीचा प्रकार", en: "Connection type" },
        options: [
          { value: "domestic", label: { mr: "घरगुती", en: "Domestic (house)" } },
          { value: "commercial", label: { mr: "व्यावसायिक", en: "Commercial (shop)" } },
        ],
      },
      { name: "members", type: "number", required: true, min: 1, max: 50, label: { mr: "घरातील सदस्य संख्या", en: "Number of family members" } },
    ],
    documents: [
      { id: "propertyExtract", required: true, label: { mr: "मालमत्तेचा उतारा (नमुना ८)", en: "Property extract (Form No. 8)" } },
      { id: "idProof", required: true, label: identityProof },
      { id: "taxReceipt", required: false, label: { mr: "कर भरल्याची नवीन पावती", en: "Latest tax receipt" } },
    ],
  },
  {
    serviceSlug: "property-applications",
    code: "PA",
    fields: [
      {
        name: "requestType",
        type: "select",
        required: true,
        label: { mr: "अर्जाचा प्रकार", en: "Type of request" },
        options: [
          { value: "extract", label: { mr: "मालमत्तेचा उतारा (नमुना ८)", en: "Property extract (Form No. 8)" } },
          { value: "name-change", label: { mr: "नोंदवहीत नाव बदल", en: "Name change in the register" } },
          { value: "correction", label: { mr: "नोंदीतील दुरुस्ती", en: "Correction of details" } },
        ],
      },
      { name: "propertyNumber", type: "text", required: true, label: { mr: "मालमत्ता क्रमांक", en: "Property number" } },
      { name: "details", type: "textarea", required: false, label: { mr: "अधिक माहिती", en: "More details" }, hint: { mr: "बदल किंवा दुरुस्ती थोडक्यात लिहा", en: "Briefly describe the change or correction" } },
    ],
    documents: [
      { id: "ownershipProof", required: true, label: { mr: "मालकी दाखवणारे कागदपत्र", en: "Document showing ownership" } },
      { id: "idProof", required: true, label: identityProof },
    ],
  },
];
