import { GovernmentScheme, MandiPrice, Equipment, BuyProduct, SoilLab, AppNotification, WeatherData } from '../types';

export const INITIAL_SCHEMES: GovernmentScheme[] = [
  {
    id: "scheme-pmkisan-namo",
    name: {
      mr: "नमो शेतकरी महासन्मान निधी + PM-KISAN योजना",
      hi: "नमो शेतकारी महासम्मान निधि + पीएम-किसान योजना",
      en: "Namo Shetkari Mahasanman Nidhi + PM-KISAN Scheme"
    },
    department: {
      mr: "कृषी व शेतकरी कल्याण विभाग, महाराष्ट्र शासन व केंद्र शासन",
      hi: "कृषि एवं किसान कल्याण विभाग, महाराष्ट्र शासन व केंद्र सरकार",
      en: "Dept. of Agriculture & Farmers Welfare, Govt of Maharashtra & GoI"
    },
    level: "maharashtra",
    shortDescription: {
      mr: "पात्र शेतकरी कुटुंबांना दरवर्षी एकूण ₹१२,००० थेट बँक खात्यात (केंद्र सरकार ₹६,००० + महाराष्ट्र शासन ₹६,०००).",
      hi: "पात्र किसान परिवारों को प्रति वर्ष कुल ₹12,000 सीधे बैंक खाते में (केंद्र ₹6,000 + महाराष्ट्र ₹6,000)।",
      en: "Direct financial support of ₹12,000 per year (Central PM-KISAN ₹6,000 + Maharashtra Namo Shetkari ₹6,000) directly into Aadhaar-linked accounts."
    },
    longDescription: {
      mr: "पंतप्रधान किसान सन्मान निधी आणि महाराष्ट्र शासनाची नमो शेतकरी महासन्मान निधी योजना एकत्र येऊन राज्यातील पात्र शेतकऱ्यांना दर ४ महिन्यांनी ₹२,००० (एकूण ₹१२,००० वार्षिक) थेट डीबीटी द्वारे प्रदान केले जातात.",
      hi: "पीएम-किसान और महाराष्ट्र सरकार की नमो शेतकारी योजना के तहत पात्र किसानों को हर 4 महीने पर ₹2,000+₹2,000 (कुल ₹12,000 सालाना) दिए जाते हैं।",
      en: "Under PM-KISAN and Maharashtra's Namo Shetkari Yojana, all landholding farmer families receive ₹12,000 annually in 3 equal installments of ₹4,000 each."
    },
    whoCanApply: {
      mr: "ज्या शेतकऱ्यांच्या नावे शेतीजमीन (७/१२ आणि ८-अ) आहे व ई-केवायसी (e-KYC) पूर्ण आहे.",
      hi: "जिन किसानों के नाम कृषि भूमि (7/12 खतौनी) है और e-KYC पूर्ण है।",
      en: "All cultivable landholding farmer families with valid 7/12 extract and Aadhaar e-KYC."
    },
    eligibilityCriteria: {
      maxLandAcres: 50,
      farmerCategories: ["marginal", "small", "medium", "large", "women_farmer", "general"],
      applicableCrops: ["All Crops", "सर्व पिके"],
      districts: ["All Districts of Maharashtra", "महाराष्ट्रातील सर्व जिल्हे"],
      otherCriteria: [
        {
          mr: "बँक खाते आधार क्रमांकाशी लिंक (NPCI DBT Enabled) असणे बंधनकारक आहे.",
          hi: "बैंक खाता आधार से डीबीटी हेतु लिंक होना अनिवार्य है।",
          en: "Bank account must be NPCI Aadhaar-seeded for Direct Benefit Transfer."
        },
        {
          mr: "शेतकरी कुटुंबातील कोणतीही व्यक्ती आयकरदाता (Income Tax Payer) नसावी.",
          hi: "परिवार का कोई सदस्य आयकर दाता नहीं होना चाहिए।",
          en: "No member of the farmer family should be an institutional holder or income tax payer."
        }
      ]
    },
    requiredDocuments: [
      {
        id: "doc-aadhaar",
        name: { mr: "आधार कार्ड (Aadhaar Card)", hi: "आधार कार्ड", en: "Aadhaar Card" },
        isRequired: true,
        whereToGet: { mr: "UIDAI अधिकृत केंद्र किंवा mAadhaar ॲप", hi: "आधार सेवा केंद्र", en: "UIDAI Center or mAadhaar App" }
      },
      {
        id: "doc-712",
        name: { mr: "७/१२ उतारा आणि ८-अ (डिजिटल स्वाक्षरीत)", hi: "7/12 खतौनी व 8-A", en: "Digital 7/12 and 8-A Extract" },
        isRequired: true,
        whereToGet: { mr: "mahabhumi.gov.in किंवा महा-ई-सेवा केंद्र", hi: "महाभूमि पोर्टल", en: "mahabhumi.gov.in portal" }
      },
      {
        id: "doc-bank",
        name: { mr: "आधार-लिंक बँक पासबुक व NPCI स्टेटस", hi: "आधार लिंक बैंक पासबुक", en: "Aadhaar Linked Bank Passbook" },
        isRequired: true,
        whereToGet: { mr: "तुमची बँक शाखा किंवा पोस्ट ऑफिस पेमेंट बँक", hi: "बैंक शाखा", en: "Bank Branch / IPPB" }
      }
    ],
    benefits: {
      mr: "दरवर्षी ₹१२,००० (३ हप्त्यांत प्रत्येकी ₹४,०००) थेट बँक खात्यात.",
      hi: "हर साल ₹12,000 (3 किस्तों में ₹4,000 प्रत्येक) सीधे खाते में।",
      en: "₹12,000 per year credited in 3 equal installments of ₹4,000 directly."
    },
    subsidyAmountOrPercentage: "₹12,000 / वर्ष",
    applicationDeadline: "सतत सुरू (Continuous Open Enrollment)",
    applicationStatus: "active",
    officialSourceUrl: "https://pmkisan.gov.in",
    officialPortalName: "PM-KISAN Official Portal / MahaDBT",
    verificationStatus: "verified",
    lastUpdatedDate: "2026-08-15",
    categories: ["Subsidy", "Direct Benefit", "All Farmers", "Financial Aid"],
    officialHelpline: "155261 / 011-24300606",
    steps: [
      {
        stepNumber: 1,
        title: { mr: "अधिकृत पीएम किसान पोर्टल उघडा", hi: "आधिकारिक पोर्टल खोलें", en: "Open Official PM-KISAN Portal" },
        actionDescription: {
          mr: "ब्राउझरमध्ये https://pmkisan.gov.in उघडा आणि 'Farmers Corner' पर्यायावर जा.",
          hi: "https://pmkisan.gov.in खोलें और 'Farmers Corner' पर जाएं।",
          en: "Navigate to https://pmkisan.gov.in and locate the 'Farmers Corner' section."
        },
        requiredInfo: { mr: "मोबाईल नंबर व इंटरनेट कनेक्शन", hi: "मोबाइल नंबर", en: "Mobile number" },
        requiredDocumentNames: ["आधार कार्ड"],
        whereToFindInfo: { mr: "तुमचा चालू मोबाईल", hi: "अपना फोन", en: "Your phone" },
        exampleInput: { mr: "pmkisan.gov.in उघडून New Farmer Registration निवडा", hi: "New Farmer Registration चुनें", en: "Click on New Farmer Registration" },
        commonMistakes: { mr: "फर्जी किंवा खाजगी अनधिकृत वेबसाईटवर माहिती भरू नका.", hi: "अनधिकृत वेबसाइट से बचें।", en: "Avoid unauthorized fake websites." },
        afterCompletion: { mr: "नोंदणी फॉर्म उघडेल.", hi: "पंजीकरण फॉर्म खुलेगा।", en: "Registration page opens." }
      },
      {
        stepNumber: 2,
        title: { mr: "ग्रामीण किंवा शहरी शेतकरी नोंदणी निवडा", hi: "ग्रामीण / शहरी किसान चुनें", en: "Select Rural / Urban Farmer" },
        actionDescription: {
          mr: "'Rural Farmer Registration' किंवा 'Urban Farmer Registration' निवडा.",
          hi: "'Rural Farmer Registration' चुनें।",
          en: "Select 'Rural Farmer Registration' for villages or Urban if in town limits."
        },
        requiredInfo: { mr: "गाव किंवा शहराचे नाव", hi: "गांव/शहर", en: "Village or City name" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "तुमचा रहिवासी पत्ता", hi: "निवास प्रमाण", en: "Your residential address" },
        exampleInput: { mr: "Rural Farmer Registration पर्याय निवडा", hi: "Rural Farmer चुनें", en: "Select Rural Farmer option" },
        commonMistakes: { mr: "शहरी शेती असल्यास ग्रामीण निवडल्यास पडताळणी अडकू शकते.", hi: "गलत क्षेत्र न चुनें।", en: "Do not select wrong area." },
        afterCompletion: { mr: "आधार व मोबाईल प्रमाणीकरण स्क्रीन येईल.", hi: "ओटीपी स्क्रीन आएगी।", en: "Aadhaar verification page opens." }
      },
      {
        stepNumber: 3,
        title: { mr: "आधार क्रमांक आणि मोबाईल नंबर प्रविष्ट करा", hi: "आधार नंबर व मोबाइल दर्ज करें", en: "Enter Aadhaar & Mobile" },
        actionDescription: {
          mr: "१२ अंकी आधार क्रमांक आणि आधारशी जोडलेला मोबाईल नंबर भरा, राज्य 'Maharashtra' निवडा.",
          hi: "12 अंकों का आधार नंबर दर्ज करें और राज्य चुनें।",
          en: "Enter 12-digit Aadhaar number and registered mobile number, select Maharashtra."
        },
        requiredInfo: { mr: "१२ अंकी आधार क्रमांक व कॅप्चा कोड", hi: "आधार नंबर व कैप्चा", en: "12 digit Aadhaar & Captcha" },
        requiredDocumentNames: ["आधार कार्ड"],
        whereToFindInfo: { mr: "आधार कार्डावर", hi: "आधार कार्ड पर", en: "On physical Aadhaar card" },
        exampleInput: { mr: "Aadhaar: 1234 5678 9012, State: Maharashtra", hi: "Aadhaar: 1234 5678 9012", en: "Aadhaar: 1234 5678 9012" },
        commonMistakes: { mr: "आधार नंबर चुकल्यास OTP येणार नाही.", hi: "गलत आधार न भरें।", en: "Wrong Aadhaar causes OTP failure." },
        afterCompletion: { mr: "मोबाईलवर ६ अंकी OTP येईल.", hi: "मोबाइल पर ओटीपी आएगा।", en: "6-digit OTP received on mobile." }
      },
      {
        stepNumber: 4,
        title: { mr: "OTP पडताळणी पूर्ण करा", hi: "ओटीपी सत्यापन करें", en: "Verify OTP" },
        actionDescription: {
          mr: "मोबाईलवर आलेला OTP अचूक भरा आणि Submit बटणावर क्लिक करा.",
          hi: "प्राप्त ओटीपी दर्ज कर सबमिट करें।",
          en: "Enter the OTP received on mobile and click Submit."
        },
        requiredInfo: { mr: "६ अंकी OTP", hi: "ओटीपी", en: "6 digit OTP" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "मोबाईलचे SMS इनबॉक्स", hi: "फोन एसएमएस", en: "SMS inbox on phone" },
        exampleInput: { mr: "उदा: 482910", hi: "482910", en: "e.g. 482910" },
        commonMistakes: { mr: "३ वेळा चुकीचा OTP टाकल्यास २४ तास ब्लॉक होऊ शकते.", hi: "बार-बार गलत ओटीपी न डालें।", en: "Repeated wrong OTP blocks verification." },
        afterCompletion: { mr: "तपशीलवार शेतकरी अर्ज फॉर्म उघडेल.", hi: "आवेदन फॉर्म खुल जाएगा।", en: "Main application form opens." }
      },
      {
        stepNumber: 5,
        title: { mr: "जिल्हा, तालुका, गाव निवडा व वैयक्तिक माहिती तपासा", hi: "जिला, तहसील, गांव चुनें", en: "Select District, Taluka & Village" },
        actionDescription: {
          mr: "तुमचा महसूल जिल्हा, तालुका, ब्लॉक आणि गाव ड्रॉपडाऊनमधून अचूक निवडा.",
          hi: "ड्रॉपडाउन से अपना जिला, तहसील और गांव चुनें।",
          en: "Select your District, Taluka, Block, and Village from dropdowns."
        },
        requiredInfo: { mr: "जिल्हा, तालुका, ग्रामपंचायत", hi: "जिला व तहसील", en: "District and Taluka" },
        requiredDocumentNames: ["७/१२ उतारा"],
        whereToFindInfo: { mr: "७/१२ उताऱ्याच्या वर डाव्या कोपऱ्यात", hi: "7/12 खतौनी पर", en: "Top of 7/12 extract" },
        exampleInput: { mr: "District: Pune, Taluka: Haveli, Village: Uruli Kanchan", hi: "जिला: पुणे", en: "District: Pune, Taluka: Haveli" },
        commonMistakes: { mr: "शेती ज्या गावात आहे ते गाव निवडा (रहिवासी गाव वेगळे असू शकते).", hi: "भूमि का सही गांव चुनें।", en: "Select the village where farm is located." },
        afterCompletion: { mr: "जमीन तपशील (Land Details) विभाग सुरू होईल.", hi: "भूमि विवरण खंड खुलेगा।", en: "Land details section opens." }
      },
      {
        stepNumber: 6,
        title: { mr: "जमिनीचा खाते क्रमांक व सर्व्हे/गट नंबर भरा", hi: "खाता नंबर व खसरा/गट नंबर दर्ज करें", en: "Enter Land Khata & Survey/Gat Number" },
        actionDescription: {
          mr: "७/१२ उताऱ्यावरील खाते क्रमांक (Khata No), सर्व्हे किंवा गट नंबर (Survey/Gat No) आणि एकूण क्षेत्र (हेक्टरमध्ये) प्रविष्ट करा.",
          hi: "7/12 से खाता नंबर और गट नंबर दर्ज करें।",
          en: "Enter Khata number, Survey/Gat number and land area in Hectares from 7/12."
        },
        requiredInfo: { mr: "खाते क्र., गट क्र., क्षेत्र (हेक्टर)", hi: "खाता व गट नंबर", en: "Khata No, Gat No, Area in Ha" },
        requiredDocumentNames: ["७/१२ उतारा (8-A)"],
        whereToFindInfo: { mr: "७/१२ उताऱ्यावर मध्यभागी स्पष्ट लिहिलेले असते", hi: "7/12 दस्तावेज पर", en: "Middle section of 7/12 extract" },
        exampleInput: { mr: "Khata: 412, Survey/Gat: 108/2, Area: 0.80 Ha", hi: "Gat: 108/2, Area: 0.80", en: "Khata: 412, Gat: 108/2, Area: 0.80 Ha" },
        commonMistakes: { mr: "एकर ऐवजी हेक्टरमध्ये क्षेत्र टाकणे विसरू नका (१ हेक्टर = २.४७ एकर).", hi: "हेक्टेयर में क्षेत्र भरें।", en: "Enter area in Hectares not Acres." },
        afterCompletion: { mr: "जमिनीचा तपशील टेबलमध्ये जोडला जाईल.", hi: "जमीन का विवरण जुड़ जाएगा।", en: "Land record gets added." }
      },
      {
        stepNumber: 7,
        title: { mr: "डिजिटल ७/१२ आणि आधार कागदपत्र अपलोड करा", hi: "दस्तावेज अपलोड करें", en: "Upload Land & Identity Documents" },
        actionDescription: {
          mr: "पीडीएफ स्वरूपात (PDF/JPEG कमाल २०० KB) ७/१२ उतारा व आधार प्रत अपलोड करा.",
          hi: "200 KB से कम साइज की पीडीएफ अपलोड करें।",
          en: "Upload scanned copies of 7/12 and Aadhaar (Max 200 KB, PDF/JPG)."
        },
        requiredInfo: { mr: "स्पष्ट स्कॅन केलेली फाईल", hi: "साफ स्कैन फाइल", en: "Clear scanned PDF/JPG" },
        requiredDocumentNames: ["७/१२ उतारा", "आधार कार्ड"],
        whereToFindInfo: { mr: "मोबाईल किंवा कॉम्प्युटरमधील सेव्ह फाईल", hi: "फोन मेमोरी", en: "Saved PDF on device" },
        exampleInput: { mr: "712_extract.pdf (150 KB)", hi: "712_extract.pdf", en: "712_extract.pdf" },
        commonMistakes: { mr: "धूसर किंवा न वाचता येणारा फोटो अपलोड केल्यास अर्ज फेटाळला जातो.", hi: "धुंधला फोटो न अपलोड करें।", en: "Blurry images lead to rejection." },
        afterCompletion: { mr: "अपलोड यशस्वी झाल्याचा हिरवा संदेश दिसेल.", hi: "अपलोड सफल संदेश आएगा।", en: "Upload success message appears." }
      },
      {
        stepNumber: 8,
        title: { mr: "माहिती तपासा आणि अंतिम अर्ज सबमिट करा", hi: "सत्यापित कर सबमिट करें", en: "Review & Submit Final Application" },
        actionDescription: {
          mr: "भरलेली सर्व माहिती काळजीपूर्वक तपासा आणि 'Save & Submit' बटण दाबा.",
          hi: "विवरण जांचकर फाइनल सबमिट करें।",
          en: "Carefully review all entered details and click 'Save & Submit'."
        },
        requiredInfo: { mr: "सर्व भरलेली माहिती", hi: "सभी विवरण", en: "All entered details" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "स्क्रीनवरील प्रिव्ह्यू", hi: "स्क्रीन प्रीव्यू", en: "On-screen preview" },
        exampleInput: { mr: "स्वयंघोषणा टिक करा व Submit दाबा", hi: "घोषणा स्वीकारें", en: "Check self declaration box & Submit" },
        commonMistakes: { mr: "बँक खाते क्रमांक चुकीचा असल्यास अनुदान दुसऱ्या खात्यात जाऊ शकते.", hi: "खाता नंबर अवश्य जांचें।", en: "Verify bank seeding status." },
        afterCompletion: { mr: "नोंदणी क्रमांक (Registration ID) स्क्रीनवर येईल.", hi: "पंजीकरण संख्या प्राप्त होगी।", en: "Farmer ID / Registration No is generated." }
      },
      {
        stepNumber: 9,
        title: { mr: "अर्ज क्रमांक आणि पावती सेव्ह करा", hi: "आवेदन संख्या व रसीद सहेजें", en: "Save Application No. & Acknowledgment" },
        actionDescription: {
          mr: "स्क्रीनवर दिसणारा अर्ज क्रमांक (उदा: MH1928374) लिहून ठेवा आणि पावती डाउनलोड करा.",
          hi: "आवेदन संख्या नोट कर पावती डाउनलोड करें।",
          en: "Note down the Application Registration Number (e.g., MH1928374) and download receipt."
        },
        requiredInfo: { mr: "अर्ज / रजिस्ट्रेशन क्रमांक", hi: "रजिस्ट्रेशन नंबर", en: "Registration ID" },
        requiredDocumentNames: ["डाऊनलोड केलेली पावती"],
        whereToFindInfo: { mr: "सबमिट झाल्यानंतरच्या स्क्रीनवर", hi: "सक्सेस स्क्रीन पर", en: "On the success screen" },
        exampleInput: { mr: "रजिस्ट्रेशन नंबर: MH98472910, दिनांक: 26-08-2026", hi: "MH98472910", en: "MH98472910" },
        commonMistakes: { mr: "पावती डाऊनलोड न करता विंडो बंद करू नका.", hi: "पावती सेव करना न भूलें।", en: "Do not close window without saving receipt." },
        afterCompletion: { mr: "अर्ज तालुका कृषी अधिकारी / तहसीलदारांकडे पडताळणीसाठी जाईल.", hi: "सत्यापन प्रक्रिया शुरू होगी।", en: "Application moves to scrutiny." }
      },
      {
        stepNumber: 10,
        title: { mr: "कृषीरक्षक ॲपमध्ये अर्जाची स्थिती ट्रॅक करा", hi: "आवेदन स्थिति ट्रैक करें", en: "Track Status on KrushiRakshak AI" },
        actionDescription: {
          mr: "कृषीरक्षक AI च्या 'माझे अर्ज' पर्यायामध्ये हा अर्ज क्रमांक नोंदवा आणि हप्त्यांची स्थिती वेळोवेळी पहा.",
          hi: "कृषिरक्षक ऐप में आवेदन नंबर दर्ज कर स्थिति ट्रैक करें।",
          en: "Enter your Registration ID in KrushiRakshak AI's 'Track Application' to monitor approval and installment payouts."
        },
        requiredInfo: { mr: "नोंदवलेला अर्ज क्रमांक किंवा आधार नंबर", hi: "आवेदन संख्या / आधार", en: "Registration No / Aadhaar" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "पायरी ९ मध्ये सेव्ह केलेली पावती", hi: "आवेदन रसीद", en: "Receipt from step 9" },
        exampleInput: { mr: "कृषीरक्षक ॲपमध्ये 'अर्जाची स्थिती तपासा' बटण दाबा", hi: "स्थिति जांचें पर क्लिक करें", en: "Click Track Status in app" },
        commonMistakes: { mr: "ई-केवायसी अपूर्ण राहिल्यास हप्ता थांबू शकतो, म्हणून e-KYC लगेच तपासा.", hi: "e-KYC पेंडिंग न रखें।", en: "Complete e-KYC to avoid payout hold." },
        afterCompletion: { mr: "अनुदान मंजूर झाल्यावर थेट बँक खात्यात जमा होईल.", hi: "खाते में राशि ट्रांसफर होगी।", en: "Direct credit into bank account." }
      }
    ]
  },
  {
    id: "scheme-mahadbt-drip",
    name: {
      mr: "महाडीबीटी सूक्ष्म सिंचन योजना (ठिबक व तुषार सिंचन अनुदान)",
      hi: "महाडीबीटी सूक्ष्म सिंचाई योजना (ड्रिप व स्प्रिंकलर सब्सिडी)",
      en: "MahaDBT Micro Irrigation Scheme (Drip & Sprinkler Subsidy)"
    },
    department: {
      mr: "कृषी विभाग, महाराष्ट्र शासन (MahaDBT)",
      hi: "कृषि विभाग, महाराष्ट्र शासन",
      en: "Department of Agriculture, Govt of Maharashtra"
    },
    level: "maharashtra",
    shortDescription: {
      mr: "ठिबक आणि तुषार सिंचन संच बसवण्यासाठी अल्प/अत्यल्प शेतकऱ्यांना ८०% आणि इतर शेतकऱ्यांना ७५% पर्यंत थेट अनुदान.",
      hi: "ड्रिप और स्प्रिंकलर लगाने हेतु छोटे किसानों को 80% और अन्य को 75% तक सरकारी सब्सिडी।",
      en: "Up to 80% subsidy for small & marginal farmers (75% for other farmers) on installing certified drip and sprinkler irrigation systems."
    },
    longDescription: {
      mr: "महाराष्ट्र शासनाच्या महाडीबीटी पोर्टलद्वारे राबविण्यात येणाऱ्या प्रधानमंत्री कृषी सिंचन योजना (प्रति थेंब अधिक पीक) अंतर्गत शेतकऱ्यांना ठिबक व तुषार सिंचनासाठी भरघोस अनुदान दिले जाते. यामुळे पाण्याची ५०% बचत आणि उत्पादनात ३०% वाढ होते.",
      hi: "प्रति बूंद अधिक फसल योजना के तहत महाडीबीटी पोर्टल से ड्रिप एवं स्प्रिंकलर सेट के लिए 75% से 80% तक का अनुदान उपलब्ध कराया जाता है।",
      en: "Implemented via MahaDBT, this scheme provides high capital subsidy for water-saving drip and sprinkler systems, boosting yields by 30% while saving 50% water."
    },
    whoCanApply: {
      mr: "स्वतःची शेतजमीन व निश्चित पाणी स्त्रोत (विहीर, कूपनलिका, शेततळे, कॅनॉल) असणारे सर्व शेतकरी.",
      hi: "जिनके पास अपनी जमीन और सिंचाई का पक्का साधन है।",
      en: "All farmers with cultivable land and an assured water source (well, borewell, farm pond, canal)."
    },
    eligibilityCriteria: {
      maxLandAcres: 12.5,
      farmerCategories: ["marginal", "small", "medium", "large", "women_farmer", "general"],
      applicableCrops: ["कपाशी", "ऊस", "कांदा", "फळबागा", "भाजीपाला", "सोयाबीन", "Cotton", "Sugarcane", "Onion", "Horticulture"],
      districts: ["All Districts of Maharashtra", "महाराष्ट्रातील सर्व जिल्हे"],
      irrigationRequired: true,
      otherCriteria: [
        {
          mr: "शेतकऱ्याकडे ७/१२ वर विहीर / बोअरवेल / कालवा पाणी स्त्रोत नोंद असावी किंवा पाणी संमती पत्र असावे.",
          hi: "7/12 पर जल स्रोत दर्ज होना चाहिए।",
          en: "Water source (well/borewell/canal) must be recorded on 7/12 or electricity bill."
        },
        {
          mr: "यापूर्वी गेल्या ७ वर्षात याच गटावर ठिबक अनुदानाचा लाभ घेतलेला नसावा.",
          hi: "पिछले 7 वर्षों में इस भूमि पर ड्रिप सब्सिडी न ली हो।",
          en: "Must not have availed drip subsidy on the same land parcel in the last 7 years."
        }
      ]
    },
    requiredDocuments: [
      {
        id: "doc-712-water",
        name: { mr: "७/१२ उतारा व ८-अ (पाणी स्त्रोताच्या नोंदीसह)", hi: "7/12 व 8-A", en: "7/12 & 8-A Extract with Water Source" },
        isRequired: true,
        whereToGet: { mr: "mahabhumi.gov.in किंवा तलाठी कार्यालय", hi: "महाभूमि", en: "mahabhumi.gov.in" }
      },
      {
        id: "doc-aadhaar-dbt",
        name: { mr: "आधार कार्ड व बँक पासबुक", hi: "आधार व बैंक पासबुक", en: "Aadhaar & Bank Passbook" },
        isRequired: true,
        whereToGet: { mr: "बँक शाखा", hi: "बैंक", en: "Bank Branch" }
      },
      {
        id: "doc-quotation",
        name: { mr: "नोंदणीकृत कंपनीचे दरपत्रक (Quotation)", hi: "कंपनी का कोटेशन", en: "Dealer Proforma Invoice / Quotation" },
        isRequired: true,
        whereToGet: { mr: "अधिकृत ठिबक वितरक / डीलर", hi: "अधिकृत डीलर", en: "Authorized Drip/Sprinkler Dealer" }
      },
      {
        id: "doc-cast-cert",
        name: { mr: "जातीचा दाखला (SC/ST शेतकऱ्यांसाठी अतिरिक्त अनुदानाकरिता)", hi: "जाति प्रमाण पत्र (यदि लागू हो)", en: "Caste Certificate (if SC/ST)" },
        isRequired: false,
        whereToGet: { mr: "सेतू केंद्र / तहसीलदार कार्यालय", hi: "तहसील", en: "Tehsildar Office / Setu" }
      }
    ],
    benefits: {
      mr: "अल्प व अत्यल्प भूधारक: ८०% अनुदान; इतर शेतकरी: ७५% अनुदान (जास्तीत जास्त ५ हेक्टर मर्यादेत).",
      hi: "छोटे किसान 80% व अन्य किसान 75% अनुदान।",
      en: "80% subsidy for small/marginal farmers and 75% for other farmers up to 5 Hectares."
    },
    subsidyAmountOrPercentage: "७५% ते ८०% थेट अनुदान",
    applicationDeadline: "२०२६-०९-३० (MahaDBT लॉटरीनुसार)",
    applicationStatus: "active",
    officialSourceUrl: "https://mahadbt.maharashtra.gov.in",
    officialPortalName: "MahaDBT Farmer Portal",
    verificationStatus: "verified",
    lastUpdatedDate: "2026-08-10",
    categories: ["Irrigation", "MahaDBT", "Subsidy", "Water Conservation"],
    officialHelpline: "022-49150800 / Toll Free 1800-120-8040",
    steps: [
      {
        stepNumber: 1,
        title: { mr: "महाडीबीटी शेतकरी पोर्टलवर लॉगिन करा", hi: "महाडीबीटी पोर्टल लॉगिन करें", en: "Login to MahaDBT Portal" },
        actionDescription: {
          mr: "mahadbt.maharashtra.gov.in उघडा आणि शेतकरी युजरनेम किंवा आधार OTP द्वारे लॉगिन करा.",
          hi: "mahadbt.maharashtra.gov.in पर आधार ओटीपी से लॉगिन करें।",
          en: "Open mahadbt.maharashtra.gov.in and login via Aadhaar OTP."
        },
        requiredInfo: { mr: "आधार नंबर व पासवर्ड/OTP", hi: "आधार नंबर", en: "Aadhaar number & OTP" },
        requiredDocumentNames: ["आधार कार्ड"],
        whereToFindInfo: { mr: "नोंदणीकृत फोन", hi: "फोन", en: "Registered Mobile" },
        exampleInput: { mr: "Aadhaar Based Login निवडा", hi: "Aadhaar Login चुनें", en: "Select Aadhaar Login" },
        commonMistakes: { mr: "प्रोफाइल १००% पूर्ण केल्याशिवाय अर्ज करू नका.", hi: "अपूर्ण प्रोफाइल से आवेदन न करें।", en: "Complete profile 100% before applying." },
        afterCompletion: { mr: "शेतकरी डॅशबोर्ड उघडेल.", hi: "डैशबोर्ड खुलेगा।", en: "Farmer dashboard opens." }
      },
      {
        stepNumber: 2,
        title: { mr: "'कृषी यांत्रिकीकरण व सिंचन साधने' योजना निवडा", hi: "सूक्ष्म सिंचाई योजना चुनें", en: "Select Micro Irrigation Scheme" },
        actionDescription: {
          mr: "'अर्ज करा' पर्यायामध्ये जाऊन 'सिंचन साधने व सुविधा' या घटकावर क्लिक करा.",
          hi: "'सिंचाई साधन' घटक पर क्लिक करें।",
          en: "Go to 'Apply Scheme' and select 'Irrigation Equipment & Facilities'."
        },
        requiredInfo: { mr: "घटक प्रकार: ठिबक किंवा तुषार", hi: "ड्रिप या स्प्रिंकलर", en: "Component type" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "MahaDBT स्कीम मेन्यू", hi: "स्कीम मेन्यू", en: "Scheme Menu" },
        exampleInput: { mr: "सूक्ष्म सिंचन घटक (Drip Irrigation) निवडा", hi: "Drip Irrigation चुनें", en: "Select Drip Irrigation" },
        commonMistakes: { mr: "पिकानुसार योग्य प्रकार न निवडल्यास (उदा: फळबागांना ठिबक, हरभऱ्याला तुषार) अर्ज नामंजूर होऊ शकतो.", hi: "फसल अनुसार सही घटक चुनें।", en: "Select correct irrigation suited to crop." },
        afterCompletion: { mr: "जमीन आणि पीक निवड फॉर्म उघडेल.", hi: "भूमि विवरण खुलेगा।", en: "Land & crop selection page opens." }
      },
      {
        stepNumber: 3,
        title: { mr: "जमीन गट क्रमांक व पिकाचा तपशील भरा", hi: "गट नंबर व फसल दर्ज करें", en: "Select Land Parcel & Crop" },
        actionDescription: {
          mr: "तुमच्या ७/१२ वरील ज्या गटावर ठिबक बसवायचे आहे तो गट नंबर आणि चालू पीक निवडा.",
          hi: "जिस जमीन पर ड्रिप लगाना है उसका गट नंबर चुनें।",
          en: "Select the specific 7/12 Gat No. and crop where drip will be installed."
        },
        requiredInfo: { mr: "गट क्र. व क्षेत्र (आर / हेक्टर)", hi: "गट नंबर व क्षेत्रफल", en: "Gat No and Area" },
        requiredDocumentNames: ["७/१२ उतारा"],
        whereToFindInfo: { mr: "७/१२ उतारा", hi: "7/12 खतौनी", en: "7/12 Extract" },
        exampleInput: { mr: "Gat No: 85/1, Crop: Onion (कांदा), Area: 1.00 Ha", hi: "Gat: 85/1, Area: 1.00 Ha", en: "Gat No: 85/1, Area: 1.00 Ha" },
        commonMistakes: { mr: "पाणी स्त्रोत नसलेला गट निवडल्यास अर्ज मंजूर होत नाही.", hi: "जल स्रोत वाला गट ही चुनें।", en: "Parcel must have verified water source." },
        afterCompletion: { mr: "कंपनी व डीलर कोटेशन निवड स्क्रीन येईल.", hi: "डीलर चयन स्क्रीन आएगी।", en: "Dealer selection screen opens." }
      },
      {
        stepNumber: 4,
        title: { mr: "अधिकृत कंपनी व डीलरचे कोटेशन जोडा", hi: "कंपनी कोटेशन विवरण भरें", en: "Enter Authorized Dealer Quotation" },
        actionDescription: {
          mr: "MahaDBT मान्यताप्राप्त ठिबक कंपनी (उदा: जैन इरिगेशन, नेटाफिम, फिनोलेक्स इ.) आणि स्थानिक डीलर निवडा.",
          hi: "मान्यता प्राप्त कंपनी व डीलर चुनें।",
          en: "Select authorized company (e.g. Jain, Netafim, Finolex) and local dealer."
        },
        requiredInfo: { mr: "कंपनीचे नाव व डीलरचा आयडी", hi: "डीलर आईडी", en: "Company & Dealer ID" },
        requiredDocumentNames: ["डीलर कोटेशन प्रत"],
        whereToFindInfo: { mr: "स्थानिक कृषी सेवा केंद्र / डीलर", hi: "कृषि केंद्र", en: "Local Agri Dealer" },
        exampleInput: { mr: "Company: Jain Irrigation, Dealer: Kisan Krishi Seva", hi: "Jain Irrigation", en: "Company: Jain Irrigation" },
        commonMistakes: { mr: "अमान्य किंवा नोंदणी नसलेल्या बनावट कंपनीचे नाव टाकू नका.", hi: "अनधिकृत कंपनी न चुनें।", en: "Do not select uncertified brands." },
        afterCompletion: { mr: "कागदपत्र अपलोड विभाग येईल.", hi: "डॉक्युमेंट अपलोड खंड आएगा।", en: "Document upload section opens." }
      },
      {
        stepNumber: 5,
        title: { mr: "आवश्यक कागदपत्रे अपलोड करा", hi: "दस्तावेज अपलोड करें", en: "Upload Required Documents" },
        actionDescription: {
          mr: "७/१२, ८-अ, वीज बिल / पाणी स्त्रोत पुरावा आणि डीलरचे कोटेशन स्कॅन करून अपलोड करा.",
          hi: "7/12, 8-A और कोटेशन अपलोड करें।",
          en: "Upload 7/12, 8-A, electricity bill (water proof), and dealer quotation."
        },
        requiredInfo: { mr: "पीडीएफ फाईल्स (कमाल ५०० KB)", hi: "पीडीएफ फाइलें", en: "PDF files (< 500 KB)" },
        requiredDocumentNames: ["७/१२", "८-अ", "वीज बिल", "कोटेशन"],
        whereToFindInfo: { mr: "तुमचा मोबाईल / स्कॅन फाईल्स", hi: "फोन मेमोरी", en: "Scanned files on device" },
        exampleInput: { mr: "712_water_proof.pdf, quotation.pdf", hi: "quotation.pdf", en: "quotation.pdf" },
        commonMistakes: { mr: "कागदपत्रांवर शेतकऱ्याची सही नसल्यास त्रुटी (Query) येऊ शकते.", hi: "हस्ताक्षर अनिवार्य है।", en: "Ensure documents are clear & self-attested." },
        afterCompletion: { mr: "शुल्क भरणा (₹२३.६०) स्क्रीन उघडेल.", hi: "शुल्क भुगतान स्क्रीन आएगी।", en: "Application fee payment screen opens." }
      },
      {
        stepNumber: 6,
        title: { mr: "अर्जाचे नाममात्र शुल्क (₹२३.६०) भरा", hi: "आवेदन शुल्क ₹23.60 भरें", en: "Pay Application Fee (₹23.60)" },
        actionDescription: {
          mr: "UPI / QR कोड / डेबिट कार्ड द्वारे महाडीबीटी अर्जाची फी भरा.",
          hi: "UPI या डेबिट कार्ड से शुल्क का भुगतान करें।",
          en: "Pay the nominal fee of ₹23.60 via UPI, QR Code, or Netbanking."
        },
        requiredInfo: { mr: "UPI ॲप (PhonePe, Google Pay, BHIM)", hi: "UPI ऐप", en: "UPI App / Card" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "तुमचे पेमेंट ॲप", hi: "पेमेंट ऐप", en: "Payment app" },
        exampleInput: { mr: "Google Pay द्वारे ₹२३.६० यशस्वी पेमेंट", hi: "UPI ₹23.60", en: "Pay ₹23.60 via UPI" },
        commonMistakes: { mr: "पेमेंट झाल्यावर ब्राउझर रिफ्रेश करू नका.", hi: "रिफ्रेश न करें।", en: "Do not press back/refresh during payment." },
        afterCompletion: { mr: "अर्जाची पावती व MahaDBT अर्ज क्रमांक जनरेट होईल.", hi: "आवेदन रसीद मिलेगी।", en: "MahaDBT Application ID generated." }
      },
      {
        stepNumber: 7,
        title: { mr: "लॉटरी सोडत (Lottery Selection) तपासा", hi: "लॉटरी चयन की प्रतीक्षा करें", en: "Wait for Lottery Selection" },
        actionDescription: {
          mr: "शासनाकडून दर आठवड्याला ऑनलाईन सोडत काढली जाते. निवड झाल्यावर SMS द्वारे कळवले जाते.",
          hi: "साप्ताहिक लॉटरी में नाम आने पर एसएमएस प्राप्त होगा।",
          en: "Weekly computer draws select beneficiaries; SMS alert is sent on selection."
        },
        requiredInfo: { mr: "मोबाईल SMS व MahaDBT लॉगिन", hi: "एसएमएस", en: "SMS notification" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "MahaDBT पोर्टलवर 'माझे अर्ज' स्टेटस", hi: "पोर्टल स्टेटस", en: "MahaDBT 'Applied Schemes' status" },
        exampleInput: { mr: "Status: निवड झाली (Selected in Lottery)", hi: "चयनित (Selected)", en: "Status: Selected in Lottery" },
        commonMistakes: { mr: "निवड झाल्यानंतर १० दिवसांच्या आत पूर्वसंमती कागदपत्रे सादर करणे आवश्यक आहे.", hi: "10 दिन में दस्तावेज जमा करें।", en: "Submit pre-sanction docs within 10 days." },
        afterCompletion: { mr: "पूर्वसंमती पत्र (Pre-Sanction Letter) जारी होईल.", hi: "पूर्व सहमति पत्र मिलेगा।", en: "Pre-sanction letter is issued." }
      },
      {
        stepNumber: 8,
        title: { mr: "ठिबक संच खरेदी करा आणि शेतात बसवून घ्या", hi: "ड्रिप सेट लगाएं और बिल लें", en: "Purchase & Install Drip System" },
        actionDescription: {
          mr: "पूर्वसंमती मिळाल्यावर निवडलेल्या डीलरकडून ठिबक संच खरेदी करा आणि त्याचे मूळ जीएसटी बिल (GST Invoice) घ्या.",
          hi: "डीलर से उपकरण खरीदकर पक्का जीएसटी बिल लें।",
          en: "Purchase the approved system from dealer and collect original GST bill & warranty card."
        },
        requiredInfo: { mr: "जीएसटी बिल, सिरीयल नंबर, वॉरंटी कार्ड", hi: "जीएसटी बिल", en: "GST Bill, serial numbers" },
        requiredDocumentNames: ["जीएसटी बिल", "इन्स्टॉलेशन पावती"],
        whereToFindInfo: { mr: "अधिकृत डीलर", hi: "डीलर", en: "Authorized Dealer" },
        exampleInput: { mr: "Invoice No: JIN/2026/894, Amount: ₹45,000", hi: "बिल नं: JIN/2026/894", en: "Invoice: JIN/2026/894" },
        commonMistakes: { mr: "पूर्वसंमती मिळण्यापूर्वी खरेदी केल्यास अनुदान मिळत नाही.", hi: "पूर्व सहमति से पहले न खरीदें।", en: "Never purchase before pre-sanction." },
        afterCompletion: { mr: "मोका तपासणी (Geo-tagged Physical Inspection) केली जाईल.", hi: "भौतिक सत्यापन होगा।", en: "Agricultural Assistant visits for inspection." }
      },
      {
        stepNumber: 9,
        title: { mr: "जिओ-टॅग फोटो व मोका पंचनामा पूर्ण करा", hi: "जियो-टैग फोटो व पंचनामा", en: "Geo-Tagged Inspection by Agri Officer" },
        actionDescription: {
          mr: "स्थानिक कृषी सहाय्यक शेतात येऊन बसवलेल्या ठिबक संचाचे जिओ-टॅग फोटो काढतील आणि पंचनामा पोर्टलवर अपलोड करतील.",
          hi: "कृषि सहायक खेत पर आकर फोटो अपलोड करेंगे।",
          en: "Local Agricultural Assistant visits farm, takes GPS geo-tagged photos and uploads verification."
        },
        requiredInfo: { mr: "सुरू असलेला ठिबक संच व शेतकरी उपस्थिती", hi: "चालू ड्रिप सिस्टम", en: "Operational drip system on farm" },
        requiredDocumentNames: ["मोका पंचनामा"],
        whereToFindInfo: { mr: "स्थानिक कृषी सहाय्यक अधिकारी", hi: "कृषि सहायक", en: "Local Agriculture Assistant" },
        exampleInput: { mr: "Geo-tag Verification Completed: 100% OK", hi: "सत्यापन पूर्ण", en: "Geo-tag inspection completed" },
        commonMistakes: { mr: "सिस्टम चालू स्थितीत नसल्यास किंवा पाईप अपूर्ण असल्यास मंजुरी रखडते.", hi: "सिस्टम चालू रखें।", en: "System must be fully functional." },
        afterCompletion: { mr: "अनुदान मंजुरी आदेश (Disbursement Order) निघेल.", hi: "भुगतान आदेश निकलेगा।", en: "Subsidy payment order generated." }
      },
      {
        stepNumber: 10,
        title: { mr: "अनुदान थेट बँक खात्यात जमा होईल", hi: "सब्सिडी बैंक खाते में जमा", en: "Subsidy Credited to Bank Account" },
        actionDescription: {
          mr: "मंजूर झालेले ७५% ते ८०% अनुदान थेट तुमच्या आधार संलग्न बँक खात्यात PFMS / DBT द्वारे वर्ग केले जाईल.",
          hi: "सब्सिडी राशि सीधे खाते में ट्रांसफर हो जाएगी।",
          en: "Subsidy amount (75-80%) directly credited to Aadhaar-seeded bank account via DBT."
        },
        requiredInfo: { mr: "बँक SMS व DBT ट्रॅकिंग", hi: "बैंक एसएमएस", en: "Bank credit SMS" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "बँक पासबुक / कृषीरक्षक ॲप ट्रॅकर", hi: "पासबुक", en: "Bank Passbook / KrushiRakshak Tracker" },
        exampleInput: { mr: "खात्यात ₹३३,७५० अनुदान जमा", hi: "₹33,750 क्रेडिट", en: "Credit: ₹33,750 DBT Subsidy" },
        commonMistakes: { mr: "बँकेत जाऊन NPCI मॅपिंग चालू असल्याची खात्री करा.", hi: "एनपीसीआई चालू रखें।", en: "Ensure NPCI Aadhaar seeding is active." },
        afterCompletion: { mr: "प्रक्रिया यशस्वीरीत्या पूर्ण झाली!", hi: "प्रक्रिया पूर्ण!", en: "Process successfully completed." }
      }
    ]
  },
  {
    id: "scheme-pmfby-1rupee",
    name: {
      mr: "प्रधानमंत्री १ रुपयात पीक विमा योजना (PMFBY महाराष्ट्र)",
      hi: "प्रधानमंत्री ₹1 फसल बीमा योजना (PMFBY महाराष्ट्र)",
      en: "PMFBY ₹1 Crop Insurance Scheme (Maharashtra)"
    },
    department: {
      mr: "कृषी विभाग, महाराष्ट्र शासन व विमा कंपन्या",
      hi: "कृषि विभाग, महाराष्ट्र शासन",
      en: "Dept of Agriculture, Govt of Maharashtra & Empanelled Insurance Co."
    },
    level: "maharashtra",
    shortDescription: {
      mr: "शेतकऱ्यांना केवळ ₹१ भरून खरीप व रब्बी पिकांचा सर्वसमावेशक पीक विमा (दुष्काळ, अतिवृष्टी, कीड रोगापासून संरक्षण).",
      hi: "मात्र ₹1 भरकर खरीफ व रबी फसलों का संपूर्ण बीमा (अतिवृष्टि, सूखा व कीट सुरक्षा)।",
      en: "Comprehensive crop insurance at just ₹1 token premium for Maharashtra farmers protecting against drought, excess rain, localized calamities & post-harvest losses."
    },
    longDescription: {
      mr: "महाराष्ट्र शासनाने सर्व शेतकऱ्यांसाठी पीक विम्याचा शेतकरी हिस्सा स्वतः भरण्याचा ऐतिहासिक निर्णय घेतला आहे. शेतकऱ्यांना फक्त ₹१ अर्ज शुल्क देऊन संपूर्ण पिकाला विमा संरक्षण मिळते.",
      hi: "महाराष्ट्र में किसानों के लिए प्रीमियम का पूरा भार राज्य सरकार वहन करती है, किसानों को मात्र ₹1 टोकन देना होता है।",
      en: "The State Government pays the farmer's premium share, offering 100% risk coverage against prevented sowing, localized calamities, unseasonal rain, and mid-season adversity for just ₹1."
    },
    whoCanApply: {
      mr: "खरीप किंवा रब्बी पिकांची लागवड केलेले सर्व खातेदार आणि भाडेपट्ट्याने शेती करणारे शेतकरी.",
      hi: "सभी किसान जिन्होंने खरीफ या रबी फसल लगाई है।",
      en: "All landholder farmers and tenant farmers cultivating notified crops in notified areas."
    },
    eligibilityCriteria: {
      maxLandAcres: 50,
      farmerCategories: ["marginal", "small", "medium", "large", "women_farmer", "general"],
      applicableCrops: ["सोयाबीन", "कापूस", "कांदा", "तूर", "मका", "उडीद", "मूग", "बाजरी", "गहू", "हरभरा", "Soybean", "Cotton", "Onion", "Tur", "Wheat", "Gram"],
      districts: ["All Districts of Maharashtra", "महाराष्ट्रातील सर्व जिल्हे"],
      otherCriteria: [
        {
          mr: "ई-पीक पाहणी (e-Pik Pahani) ॲपद्वारे चालू हंगामातील पिकाची नोंद ७/१२ वर असणे आवश्यक.",
          hi: "ई-पीक पाहनी पर फसल की प्रविष्टि आवश्यक है।",
          en: "Crop must be recorded via e-Pik Pahani mobile app on 7/12 extract."
        }
      ]
    },
    requiredDocuments: [
      {
        id: "doc-712-epik",
        name: { mr: "७/१२ आणि ८-अ (ई-पीक पाहणी नोंदीसह)", hi: "7/12 (ई-पीक पाहनी सहित)", en: "7/12 Extract with e-Pik Pahani Entry" },
        isRequired: true,
        whereToGet: { mr: "ई-पीक पाहणी ॲप / mahabhumi.gov.in", hi: "ई-पीक पाहनी", en: "e-Pik Pahani app" }
      },
      {
        id: "doc-aadhaar-pmfby",
        name: { mr: "आधार कार्ड", hi: "आधार कार्ड", en: "Aadhaar Card" },
        isRequired: true,
        whereToGet: { mr: "UIDAI", hi: "आधार", en: "UIDAI" }
      },
      {
        id: "doc-bank-pmfby",
        name: { mr: "बँक पासबुक प्रत (Aadhaar Seeded)", hi: "बैंक पासबुक", en: "Bank Passbook Copy" },
        isRequired: true,
        whereToGet: { mr: "बँक शाखा", hi: "बैंक", en: "Bank" }
      },
      {
        id: "doc-crop-sowing",
        name: { mr: "पीक पेरणी स्वयंघोषणा पत्र", hi: "बुवाई स्व-घोषणा पत्र", en: "Sowing Self-Declaration Certificate" },
        isRequired: true,
        whereToGet: { mr: "सीएससी केंद्र किंवा पोर्टलवरून डाऊनलोड", hi: "सीएससी केंद्र", en: "CSC Center / Portal" }
      }
    ],
    benefits: {
      mr: "नैसर्गिक आपत्ती, अतिवृष्टी, कीड रोगामुळे नुकसान झाल्यास हेक्टरी ₹३५,००० ते ₹६०,००० पर्यंत नुकसानभरपाई.",
      hi: "प्राकृतिक आपदा या नुकसान पर ₹35,000 से ₹60,000 प्रति हेक्टेयर तक क्लेम।",
      en: "Claim payout up to ₹35,000 to ₹60,000 per Hectare upon localized disasters or yield loss."
    },
    subsidyAmountOrPercentage: "केवळ ₹१ शेतकरी हप्ता (बाकी १००% शासन भरेल)",
    applicationDeadline: "हंगामानुसार (Kharif: ३१ जुलै / Rabi: १५ डिसेंबर)",
    applicationStatus: "active",
    officialSourceUrl: "https://pmfby.gov.in",
    officialPortalName: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    verificationStatus: "verified",
    lastUpdatedDate: "2026-08-01",
    categories: ["Insurance", "Risk Protection", "All Crops", "1 Rupee Scheme"],
    officialHelpline: "14447 (PMFBY Toll Free) / Crop Insurance App",
    steps: [
      {
        stepNumber: 1,
        title: { mr: "ई-पीक पाहणी ॲपवर पिकाची नोंद करा", hi: "ई-पीक पाहनी पर फसल दर्ज करें", en: "Record Crop on e-Pik Pahani App" },
        actionDescription: {
          mr: "गुगल प्ले स्टोअरवरून e-Pik Pahani व्हर्जन २ ॲप डाऊनलोड करा आणि चालू हंगामातील पिकाचा फोटो अपलोड करून नोंद करा.",
          hi: "ई-पीक पाहनी ऐप पर फसल का फोटो लेकर अपलोड करें।",
          en: "Download e-Pik Pahani app, take photo of standing crop on your farm parcel and submit."
        },
        requiredInfo: { mr: "गट क्रमांक, पिकाचे नाव, पेरणी दिनांक", hi: "गट नंबर व फसल", en: "Gat No, Crop Name, Sowing Date" },
        requiredDocumentNames: ["७/१२"],
        whereToFindInfo: { mr: "तुमचे शेत व ७/१२", hi: "खेत", en: "Farm & 7/12 extract" },
        exampleInput: { mr: "सोयाबीन (Soybean), पेरणी तारीख: 25-06-2026, क्षेत्र: 1.50 Ha", hi: "सोयाबीन, 1.50 Ha", en: "Soybean, Area: 1.50 Ha" },
        commonMistakes: { mr: "ई-पीक पाहणी न केल्यास विमा क्लेम मिळण्यात कायदेशीर अडचण येते.", hi: "ई-पीक पाहनी अवश्य करें।", en: "Without e-Pik Pahani, insurance claims face rejection." },
        afterCompletion: { mr: "७/१२ वर पिकाची नोंद २ दिवसांत दिसेल.", hi: "7/12 पर फसल दर्ज होगी।", en: "Crop entry reflects on digital 7/12." }
      },
      {
        stepNumber: 2,
        title: { mr: "PMFBY पोर्टल किंवा जवळच्या CSC केंद्रात जा", hi: "PMFBY पोर्टल या CSC जाएं", en: "Open PMFBY Portal or Visit CSC" },
        actionDescription: {
          mr: "pmfby.gov.in उघडा किंवा जवळच्या आपले सरकार सेवा / CSC केंद्रावर जा.",
          hi: "pmfby.gov.in खोलें या सीएससी केंद्र जाएं।",
          en: "Visit pmfby.gov.in or nearest Aaple Sarkar / Common Service Center."
        },
        requiredInfo: { mr: "आधार कार्ड व बँक पासबुक", hi: "आधार व बैंक", en: "Aadhaar & Bank Details" },
        requiredDocumentNames: ["आधार कार्ड", "७/१२"],
        whereToFindInfo: { mr: "कागदपत्रे", hi: "दस्तावेज", en: "Physical documents" },
        exampleInput: { mr: "Farmer Corner -> Apply as Guest Farmer", hi: "Apply as Farmer", en: "Apply as Farmer" },
        commonMistakes: { mr: "अंतिम मुदतीच्या शेवटच्या दिवशी सर्व्हर डाऊन होऊ शकतो, त्यामुळे ५ दिवस आधीच भरा.", hi: "अंतिम तिथि से पहले भरें।", en: "Apply at least 5 days before deadline." },
        afterCompletion: { mr: "विमा अर्ज फॉर्म उघडेल.", hi: "बीमा फॉर्म खुलेगा।", en: "Crop insurance form opens." }
      },
      {
        stepNumber: 3,
        title: { mr: "पिकाचा आणि क्षेत्राचा तपशील प्रविष्ट करा", hi: "फसल व जमीन का विवरण दर्ज करें", en: "Enter Crop & Area Details" },
        actionDescription: {
          mr: "जिल्हा, तालुका, महसूल मंडळ (Revenue Circle) आणि विमा करायचे पीक निवडा.",
          hi: "जिला, तहसील, राजस्व मंडल व फसल चुनें।",
          en: "Select District, Taluka, Revenue Circle, Village, and specific insured crop."
        },
        requiredInfo: { mr: "मंडळाचे नाव व विमा संरक्षित क्षेत्र", hi: "राजस्व मंडल", en: "Revenue circle & Area" },
        requiredDocumentNames: ["७/१२ उतारा"],
        whereToFindInfo: { mr: "७/१२ उताऱ्यावर", hi: "7/12 पर", en: "7/12 extract" },
        exampleInput: { mr: "Revenue Circle: Baramati Rural, Crop: Soybean, Area: 1.00 Ha", hi: "Baramati, Soybean", en: "Revenue Circle: Baramati, Crop: Soybean" },
        commonMistakes: { mr: "चुकीचे महसूल मंडळ निवडल्यास त्या मंडळातील नुकसान भरपाई मिळणार नाही.", hi: "सही राजस्व मंडल चुनें।", en: "Revenue circle must match 7/12 exactly." },
        afterCompletion: { mr: "प्रीमियम कॅल्क्युलेटर स्क्रीन येईल.", hi: "प्रीमियम स्क्रीन आएगी।", en: "Premium calculator displays." }
      },
      {
        stepNumber: 4,
        title: { mr: "₹१ टोकन शुल्क ऑनलाईन भरा", hi: "मात्र ₹1 का भुगतान करें", en: "Pay ₹1 Token Amount" },
        actionDescription: {
          mr: "शेतकरी हिश्याचा केवळ ₹१ ऑनलाईन UPI / NetBanking ने भरा. उर्वरित रक्कम शासन भरेल.",
          hi: "मात्र ₹1 ऑनलाइन भुगतान करें।",
          en: "Pay only ₹1 token fee online via UPI. The entire remaining premium is paid by Maharashtra Govt."
        },
        requiredInfo: { mr: "₹१ पेमेंट साधन", hi: "₹1 UPI", en: "₹1 UPI Payment" },
        requiredDocumentNames: [],
        whereToFindInfo: { mr: "UPI ॲप", hi: "UPI", en: "UPI App" },
        exampleInput: { mr: "Payment Amount: ₹1.00", hi: "₹1.00", en: "Amount: ₹1.00" },
        commonMistakes: { mr: "पेमेंट पावती न घेता बाहेर पडू नका.", hi: "रसीद अवश्य लें।", en: "Do not exit without saving receipt." },
        afterCompletion: { mr: "विमा पॉलिसी पावती (Insurance Policy Receipt) जनरेट होईल.", hi: "बीमा पॉलिसी रसीद मिलेगी।", en: "Insurance Policy receipt with Application No is issued." }
      },
      {
        stepNumber: 5,
        title: { mr: "पॉलिसी क्रमांक सेव्ह करा आणि नुकसान झाल्यास ७२ तासांत तक्रार करा", hi: "पॉलिसी नंबर सहेजें व 72 घंटे में सूचना दें", en: "Save Policy ID & Intimate Damage in 72h" },
        actionDescription: {
          mr: "अतिवृष्टी किंवा नैसर्गिक नुकसान झाल्यास ७२ तासांच्या आत Crop Insurance App किंवा १४४४७ वर क्लेम नोंदवा.",
          hi: "आपदा आने पर 72 घंटे के अंदर 14447 या ऐप पर शिकायत दर्ज करें।",
          en: "In case of unseasonal rain/flood/drought, register localized damage intimation within 72 hours on Crop Insurance App or call 14447."
        },
        requiredInfo: { mr: "पॉलिसी क्रमांक व नुकसानीचा फोटो", hi: "पॉलिसी नंबर", en: "Policy ID & damage photos" },
        requiredDocumentNames: ["विमा पावती"],
        whereToFindInfo: { mr: "पायरी ४ मधील पावती", hi: "बीमा रसीद", en: "Receipt from step 4" },
        exampleInput: { mr: "Policy No: PMFBY-MH-2026-981729, Helpline: 14447", hi: "PMFBY-MH-2026-981729", en: "Policy: PMFBY-MH-2026-981729" },
        commonMistakes: { mr: "७२ तासांनंतर तक्रार केल्यास स्थानिक नुकसान भरपाई नाकारली जाऊ शकते.", hi: "72 घंटे से देर न करें।", en: "Do not delay reporting beyond 72 hours." },
        afterCompletion: { mr: "पंचनाम्यानंतर भरपाई थेट बँक खात्यात येईल.", hi: "क्लेम राशि बैंक में आएगी।", en: "Claim settled directly via Aadhaar DBT." }
      }
    ]
  },
  {
    id: "scheme-kusum-solar-pump",
    name: {
      mr: "मुख्यमंत्री सौर कृषी पंप योजना / PM-KUSUM (९०% ते ९५% अनुदान)",
      hi: "मुख्यमंत्री सौर कृषि पंप योजना / पीएम-कुसुम (90%-95% सब्सिडी)",
      en: "Mukhyamantri Saur Krushi Pump Yojana / PM-KUSUM (90-95% Subsidy)"
    },
    department: {
      mr: "महाऊर्जा (MEDA) व महावितरण (MSEDCL), महाराष्ट्र शासन",
      hi: "महावितरण व ऊर्जा विभाग, महाराष्ट्र शासन",
      en: "MEDA & MSEDCL, Govt of Maharashtra & Ministry of New & Renewable Energy"
    },
    level: "maharashtra",
    shortDescription: {
      mr: "दिवसा खात्रीशीर सिंचनासाठी ३ HP, ५ HP आणि ७.५ HP सौर कृषी पंपांवर ९०% (SC/ST साठी ९५%) शासकीय अनुदान.",
      hi: "दिन में मुफ्त बिजली व सिंचाई हेतु 3HP, 5HP व 7.5HP सोलर पंप पर 90% से 95% सब्सिडी।",
      en: "90% to 95% capital subsidy for installing 3HP, 5HP, and 7.5HP Solar Agriculture Water Pumps for daylight uninterrupted irrigation."
    },
    longDescription: {
      mr: "पारंपरिक वीज जोडणी नसलेल्या किंवा प्रलंबित असलेल्या शेतकऱ्यांना दिवसा सिंचन करता यावे यासाठी सौर कृषी पंप दिले जातात. ५ वर्षांची मोफत दुरुस्ती आणि वॉरंटी कंपनीकडून दिली जाते.",
      hi: "पारंपरिक बिजली कनेक्शन न होने वाले किसानों को दिन में सिंचाई के लिए सोलर पंप 90% सब्सिडी पर दिए जाते हैं।",
      en: "Designed to provide daytime assured irrigation to off-grid farmers with zero recurring electricity bills, complete with 5-year maintenance warranty."
    },
    whoCanApply: {
      mr: "ज्या शेतकऱ्यांकडे शाश्वत पाणी स्त्रोत (विहीर/बोअरवेल) आहे आणि पारंपरिक वीज जोडणी नाही.",
      hi: "जिनके पास कुआं/बोरवेल है और पारंपरिक बिजली कनेक्शन नहीं है।",
      en: "Farmers with confirmed water source (well/borewell) having no conventional grid power connection."
    },
    eligibilityCriteria: {
      maxLandAcres: 50,
      minLandAcres: 0.5,
      farmerCategories: ["marginal", "small", "medium", "large", "women_farmer", "general"],
      applicableCrops: ["All Crops", "सर्व पिके"],
      districts: ["All Districts of Maharashtra", "महाराष्ट्रातील सर्व जिल्हे"],
      irrigationRequired: true,
      otherCriteria: [
        {
          mr: "२.५ एकरापर्यंत शेतीसाठी ३ HP, २.५ ते ५ एकरासाठी ५ HP आणि ५ एकरापेक्षा जास्त जमिनीसाठी ७.५ HP सौर पंप मंजूर होतो.",
          hi: "2.5 एकड़ तक 3HP, 5 एकड़ तक 5HP व उससे अधिक पर 7.5HP स्वीकृत होता है।",
          en: "Up to 2.5 acres: 3HP; 2.5-5 acres: 5HP; Above 5 acres: 7.5HP capacity."
        }
      ]
    },
    requiredDocuments: [
      {
        id: "doc-712-water-solar",
        name: { mr: "७/१२ आणि ८-अ उतारा (पाणी नोंदीसह)", hi: "7/12 व 8-A", en: "7/12 and 8-A Extract" },
        isRequired: true,
        whereToGet: { mr: "mahabhumi.gov.in", hi: "महाभूमि", en: "mahabhumi.gov.in" }
      },
      {
        id: "doc-noc-water",
        name: { mr: "सामाईक विहीर असल्यास इतर हिस्सेदारांचे संमतीपत्र (NOC)", hi: "साझा कुएं का सहमति पत्र", en: "Shared Well NOC / Consent Letter" },
        isRequired: false,
        whereToGet: { mr: "₹१०० च्या बाँडवर किंवा ग्रामपंचायत", hi: "ग्राम पंचायत", en: "Gram Panchayat / Notary" }
      },
      {
        id: "doc-aadhaar-solar",
        name: { mr: "आधार कार्ड व बँक पासबुक", hi: "आधार व बैंक पासबुक", en: "Aadhaar & Bank Passbook" },
        isRequired: true,
        whereToGet: { mr: "बँक", hi: "बैंक", en: "Bank" }
      }
    ],
    benefits: {
      mr: "दिवसा मोफत वीज, शून्य वीज बिल आणि ५ वर्षे मोफत दुरुस्ती वॉरंटी.",
      hi: "दिन में मुफ्त सिंचाई, शून्य बिल व 5 वर्ष मुफ्त वारंटी।",
      en: "Daylight zero-cost irrigation, no electricity bills, and 5-year comprehensive warranty."
    },
    subsidyAmountOrPercentage: "९०% ते ९५% शासकीय अनुदान (शेतकरी हिस्सा फक्त ५% ते १०%)",
    applicationDeadline: "सतत सुरू (कोटा उपलब्धतेनुसार)",
    applicationStatus: "active",
    officialSourceUrl: "https://www.mahadiscom.in/solar",
    officialPortalName: "MSEDCL Solar Ag Pump Portal / Kusuma Portal",
    verificationStatus: "verified",
    lastUpdatedDate: "2026-08-18",
    categories: ["Solar", "Irrigation", "Subsidy", "Energy"],
    officialHelpline: "1800-233-3435 / 1912",
    steps: [
      {
        stepNumber: 1,
        title: { mr: "महावितरण सौर कृषी पंप पोर्टल उघडा", hi: "महावितरण सोलर पोर्टल खोलें", en: "Open MSEDCL Solar Pump Portal" },
        actionDescription: {
          mr: "mahadiscom.in/solar पोर्टलवर जाऊन 'Apply for Solar Pump' पर्यायावर क्लिक करा.",
          hi: "mahadiscom.in/solar पर जाएं और अप्लाई करें।",
          en: "Visit mahadiscom.in/solar and click on 'Apply for Solar Pump'."
        },
        requiredInfo: { mr: "मोबाईल नंबर व आधार", hi: "मोबाइल व आधार", en: "Mobile & Aadhaar" },
        requiredDocumentNames: ["आधार कार्ड"],
        whereToFindInfo: { mr: "फोन", hi: "फोन", en: "Phone" },
        exampleInput: { mr: "New Registration निवडा", hi: "New Registration", en: "Select New Registration" },
        commonMistakes: { mr: "आधीपासून चालू वीज कनेक्शन असेल तर सौर पंपाचा अर्ज नामंजूर होऊ शकतो.", hi: "चालू मीटर कनेक्शन पर आवेदन न करें।", en: "Active grid meter connections may be disqualified." },
        afterCompletion: { mr: "ऑनलाइन अर्ज फॉर्म उघडेल.", hi: "फॉर्म खुलेगा।", en: "Online form opens." }
      },
      {
        stepNumber: 2,
        title: { mr: "जमिनीचे क्षेत्र व पंपाची क्षमता निवडा", hi: "पंप क्षमता (3HP/5HP) चुनें", en: "Select Pump Capacity (3HP/5HP/7.5HP)" },
        actionDescription: {
          mr: "तुमच्या जमिनीच्या क्षेत्रानुसार ३ HP (कमाल २.५ एकर), ५ HP (२.५ ते ५ एकर) किंवा ७.५ HP निवडा.",
          hi: "जमीन के अनुसार 3HP या 5HP चुनें।",
          en: "Select 3HP (up to 2.5 acres), 5HP (2.5-5 acres) or 7.5HP (> 5 acres)."
        },
        requiredInfo: { mr: "एकूण जमीन व विहिरीची खोली", hi: "जमीन व कुएं की गहराई", en: "Land area & well depth" },
        requiredDocumentNames: ["७/१२ उतारा"],
        whereToFindInfo: { mr: "७/१२ उतारा", hi: "7/12", en: "7/12 Extract" },
        exampleInput: { mr: "Capacity: 5 HP DC Submersible Pump", hi: "5 HP Submersible", en: "5 HP DC Submersible Pump" },
        commonMistakes: { mr: "विहिरीच्या खोलीपेक्षा चुकीचा पंप प्रकार (Surface ऐवजी Submersible) निवडू नका.", hi: "सही पंप प्रकार चुनें।", en: "Choose Submersible vs Surface correctly." },
        afterCompletion: { mr: "कागदपत्र अपलोड आणि शेतकरी हिस्सा भरणा पर्याय येईल.", hi: "दस्तावेज व पेमेंट स्क्रीन आएगी।", en: "Doc upload and beneficiary share payment page." }
      }
    ]
  },
  {
    id: "scheme-pocra-nanaji-deshmukh",
    name: {
      mr: "नानाजी देशमुख कृषी संजीवनी प्रकल्प (PoCRA - पोकरा योजना)",
      hi: "नानाजी देशमुख कृषि संजीवनी परियोजना (पोकरा योजना)",
      en: "Nanaji Deshmukh Krishi Sanjivani Prakalp (PoCRA)"
    },
    department: {
      mr: "कृषी विभाग, महाराष्ट्र शासन (जागतिक बँक अर्थसहाय्यित)",
      hi: "कृषि विभाग, महाराष्ट्र शासन (विश्व बैंक सहाय्यित)",
      en: "Department of Agriculture, Govt of Maharashtra & World Bank"
    },
    level: "maharashtra",
    shortDescription: {
      mr: "विदर्भ व मराठवाड्यातील दुष्काळी व खारपाण पट्ट्यातील शेतकऱ्यांना शेततळे, शेडनेट, तुषार सिंचन व फळबाग लागवडीसाठी ५०% ते ७५% अनुदान.",
      hi: "विदर्भ व मराठवाड़ा के चयनित गांवों में शेततले, शेडनेट, ड्रिप व फलोद्यान हेतु 75% तक अनुदान।",
      en: "Comprehensive climate-resilient agriculture subsidies (farm ponds, shade net houses, horticulture, sprinklers) in selected villages of Vidarbha and Marathwada."
    },
    longDescription: {
      mr: "हवामान बदलास तोंड देण्यासाठी मराठवाडा, विदर्भ आणि जळगाव जिल्ह्यातील निवडक ५,०००+ गावांमध्ये पोकरा प्रकल्प राबविला जातो. यामध्ये शेततळे अस्तरीकरण, पाईपलाईन, फळबाग लागवड, शेळीपालन यावर भरघोस अनुदान दिले जाते.",
      hi: "जलवायु अनुकूल कृषि के लिए विदर्भ व मराठवाड़ा के 5000+ गांवों में शेततले, पॉलीहाउस, बकरी पालन पर भारी अनुदान।",
      en: "Operating in 5,000+ drought-vulnerable villages across Marathwada, Vidarbha, and Jalgaon, providing DBT subsidies for farm ponds, plastic lining, micro-irrigation, and polyhouses."
    },
    whoCanApply: {
      mr: "पोकरा प्रकल्पात समाविष्ट असलेल्या ५,०००+ गावातील सर्व शेतकरी (अल्प/अत्यल्प व महिला शेतकऱ्यांना प्राधान्य).",
      hi: "पोकरा अधिसूचित गांवों के सभी किसान।",
      en: "All resident farmers in designated PoCRA villages (priority to small/marginal/women farmers)."
    },
    eligibilityCriteria: {
      maxLandAcres: 50,
      farmerCategories: ["marginal", "small", "women_farmer", "medium", "general"],
      applicableCrops: ["कपाशी", "सोयाबीन", "तूर", "कांदा", "डाळिंब", "मोसंबी", "Cotton", "Soybean", "Pomegranate", "Citrus"],
      districts: ["छत्रपती संभाजीनगर", "जालना", "बीड", "परभणी", "हिंगोली", "नांदेड", "लातूर", "धाराशिव", "बुलढाणा", "अकोला", "वाशीम", "अमरावती", "यवतमाळ", "वर्धा", "जळगाव"],
      otherCriteria: [
        {
          mr: "शेतकऱ्याचे गाव पोकरा प्रकल्प यादीत असणे बंधनकारक आहे.",
          hi: "गांव पोकरा सूची में होना चाहिए।",
          en: "Farmer's village must be in official PoCRA notified list."
        }
      ]
    },
    requiredDocuments: [
      {
        id: "doc-712-pocra",
        name: { mr: "७/१२ व ८-अ उतारा", hi: "7/12 व 8-A", en: "7/12 & 8-A Extract" },
        isRequired: true,
        whereToGet: { mr: "mahabhumi.gov.in", hi: "महाभूमि", en: "mahabhumi.gov.in" }
      },
      {
        id: "doc-aadhaar-pocra",
        name: { mr: "आधार कार्ड व बँक खाते", hi: "आधार व बैंक", en: "Aadhaar & Bank Details" },
        isRequired: true,
        whereToGet: { mr: "बँक", hi: "बैंक", en: "Bank" }
      }
    ],
    benefits: {
      mr: "शेततळे अस्तरीकरण (₹१ लाख पर्यंत), शेडनेट हाऊस (५०% अनुदान), फळबाग लागवड (१००% अनुदान ३ वर्षात).",
      hi: "शेततले लाइनिंग, शेडनेट और फलोद्यान पर 50-75% तक अनुदान।",
      en: "Farm pond lining (up to ₹1 Lakh), Shade net house (50% subsidy), Horticulture plantations."
    },
    subsidyAmountOrPercentage: "५०% ते ७५% थेट अनुदान (DBT)",
    applicationDeadline: "चालू वर्ष २०२६-२७",
    applicationStatus: "active",
    officialSourceUrl: "https://dbt.mahapocra.gov.in",
    officialPortalName: "PoCRA DBT Maharashtra Portal",
    verificationStatus: "verified",
    lastUpdatedDate: "2026-08-12",
    categories: ["Drought Relief", "PoCRA", "Farm Pond", "Shade Net", "Horticulture"],
    officialHelpline: "022-22830846 / VCRMC Gram Sevak",
    steps: [
      {
        stepNumber: 1,
        title: { mr: "पोकरा शेतकरी ॲप किंवा पोर्टलवर नोंदणी करा", hi: "पोकरा पोर्टल पर पंजीकरण करें", en: "Register on PoCRA App/Portal" },
        actionDescription: {
          mr: "dbt.mahapocra.gov.in वर जाऊन आधार कार्डद्वारे प्रोफाइल तयार करा.",
          hi: "dbt.mahapocra.gov.in पर आधार से पंजीकरण करें।",
          en: "Visit dbt.mahapocra.gov.in or download PoCRA Farmer mobile app to register."
        },
        requiredInfo: { mr: "आधार क्रमांक व गाव", hi: "आधार व गांव", en: "Aadhaar & Village" },
        requiredDocumentNames: ["आधार कार्ड"],
        whereToFindInfo: { mr: "आधार कार्ड", hi: "आधार", en: "Aadhaar Card" },
        exampleInput: { mr: "Aadhaar: 9812 3456 7890", hi: "Aadhaar OTP", en: "Aadhaar: 9812 3456 7890" },
        commonMistakes: { mr: "गाव पोकरा यादीत नसल्यास अर्ज करता येत नाही.", hi: "अधिसूचित गांव ही पात्र हैं।", en: "Only notified PoCRA villages are eligible." },
        afterCompletion: { mr: "घटक निवड मेन्यू दिसेल.", hi: "घटक चयन मेन्यू दिखेगा।", en: "Component selection menu displays." }
      }
    ]
  },
  {
    id: "scheme-magel-tyala-shettale",
    name: {
      mr: "मागेल त्याला शेततळे योजना (महाराष्ट्र शासन)",
      hi: "मागेल त्याला शेततळे योजना (महाराष्ट्र सरकार)",
      en: "Magel Tyala Shettale (Farm Pond Scheme Maharashtra)"
    },
    department: {
      mr: "कृषी व रोजगार हमी योजना विभाग, महाराष्ट्र शासन",
      hi: "कृषि विभाग, महाराष्ट्र शासन",
      en: "Department of Agriculture, Govt of Maharashtra"
    },
    level: "maharashtra",
    shortDescription: {
      mr: "संरक्षित सिंचनासाठी शेतात शेततळे खोदण्यासाठी ₹७५,००० पर्यंत थेट शासकीय अनुदान.",
      hi: "खेत में शेततले (तालाब) निर्माण हेतु ₹75,000 तक की सीधी आर्थिक सहायता।",
      en: "Direct financial subsidy of up to ₹75,000 for constructing individual farm ponds for rainwater harvesting and protective irrigation."
    },
    longDescription: {
      mr: "पावसाचे पाणी साठवून दुष्काळी किंवा पावसाच्या खंड काळात पिकांना जीवदान देण्यासाठी महाराष्ट्र शासनाची अत्यंत लोकप्रिय योजना. ३०x३०x३ मीटर किंवा २०x२०x३ मीटर आकाराच्या शेततळ्यासाठी थेट बँक खात्यात अनुदान मिळते.",
      hi: "वर्षा जल संचयन और सूखे के समय फसलों को जीवनदान देने हेतु ₹75,000 तक का सरकारी अनुदान।",
      en: "Enables farmers to harvest runoff water for critical lifeline irrigation during dry spells. Payout credited in phases upon geo-tagged milestone completion."
    },
    whoCanApply: {
      mr: "किमान ०.६० हेक्टर (१.५ एकर) शेतजमीन असणारे व तांत्रिकदृष्ट्या योग्य जागा असणारे शेतकरी.",
      hi: "न्यूनतम 1.5 एकड़ भूमि वाले सभी किसान।",
      en: "Farmers holding minimum 0.60 Hectare (1.5 acres) land with technically viable catchment topography."
    },
    eligibilityCriteria: {
      minLandAcres: 1.5,
      farmerCategories: ["marginal", "small", "medium", "large", "women_farmer", "general"],
      applicableCrops: ["All Crops", "सर्व पिके"],
      districts: ["All Districts of Maharashtra", "महाराष्ट्रातील सर्व जिल्हे"],
      otherCriteria: [
        {
          mr: "यापूर्वी शासनाच्या इतर योजनेतून शेततळ्याचा लाभ घेतलेला नसावा.",
          hi: "पहले शेततले का लाभ न लिया हो।",
          en: "Must not have availed farm pond subsidy under other schemes earlier."
        }
      ]
    },
    requiredDocuments: [
      {
        id: "doc-712-shettale",
        name: { mr: "७/१२ उतारा व ८-अ", hi: "7/12 व 8-A", en: "7/12 & 8-A Extract" },
        isRequired: true,
        whereToGet: { mr: "mahabhumi.gov.in", hi: "महाभूमि", en: "mahabhumi.gov.in" }
      },
      {
        id: "doc-site-consent",
        name: { mr: "जागेचे संमतीपत्र व नकाशा", hi: "साइट मैप व सहमति", en: "Site Plan & Consent" },
        isRequired: true,
        whereToGet: { mr: "तलाठी / कृषी सहाय्यक", hi: "कृषि सहायक", en: "Agriculture Assistant" }
      }
    ],
    benefits: {
      mr: "कमाल ₹७५,००० थेट अनुदान (२ टप्प्यांत जिओ-टॅग तपासणीनंतर).",
      hi: "अधिकतम ₹75,000 सीधी सब्सिडी (2 चरणों में)।",
      en: "Up to ₹75,000 directly credited in 2 milestones after geo-tagged inspection."
    },
    subsidyAmountOrPercentage: "₹७५,००० पर्यंत थेट अनुदान",
    applicationDeadline: "सतत सुरू (MahaDBT द्वारे)",
    applicationStatus: "active",
    officialSourceUrl: "https://mahadbt.maharashtra.gov.in",
    officialPortalName: "MahaDBT Portal - मृद व जलसंधारण घटक",
    verificationStatus: "verified",
    lastUpdatedDate: "2026-08-14",
    categories: ["Water Harvesting", "Farm Pond", "MahaDBT", "Drought Proofing"],
    officialHelpline: "1800-120-8040",
    steps: [
      {
        stepNumber: 1,
        title: { mr: "MahaDBT पोर्टलवर 'शेततळे' घटकासाठी अर्ज करा", hi: "MahaDBT पर शेततले हेतु आवेदन करें", en: "Apply for Farm Pond on MahaDBT" },
        actionDescription: {
          mr: "MahaDBT पोर्टलवर 'मृद व जलसंधारण' अंतर्गत शेततळे घटक निवडा व गटाचा सर्व्हे नंबर भरा.",
          hi: "MahaDBT पर शेततले विकल्प चुनकर सबमिट करें।",
          en: "Select Farm Pond under Soil & Water Conservation on MahaDBT."
        },
        requiredInfo: { mr: "गट क्रमांक व आकारमान", hi: "गट नंबर", en: "Gat No and Dimensions" },
        requiredDocumentNames: ["७/१२ उतारा"],
        whereToFindInfo: { mr: "७/१२", hi: "7/12", en: "7/12 Extract" },
        exampleInput: { mr: "आकार: 30 x 30 x 3 Meter (Inlet-Outlet सह)", hi: "30x30x3 Meter", en: "Size: 30x30x3m" },
        commonMistakes: { mr: "पाणी वाहून जाण्याची नैसर्गिक वाट अडवून शेततळे खोदू नका.", hi: "प्राकृतिक जल प्रवाह न रोकें।", en: "Do not block natural drainage courses." },
        afterCompletion: { mr: "पूर्वसंमती मिळाल्यावर खोदकाम सुरू करा.", hi: "मंजूरी बाद खुदाई करें।", en: "Start excavation after pre-sanction." }
      }
    ]
  }
];

export const INITIAL_MANDI_PRICES: MandiPrice[] = [
  {
    id: "mandi-soybean-latur",
    crop: "Soybean",
    cropMarathi: "सोयाबीन (पिवळा)",
    cropHindi: "सोयाबीन",
    commodity: { mr: "सोयाबीन (पिवळा)", hi: "सोयाबीन", en: "Soybean (Yellow)" },
    market: "लातूर APMC (Latur)",
    marketName: { mr: "लातूर APMC", hi: "लातूर मंडी", en: "Latur APMC" },
    district: "लातूर (Latur)",
    variety: "JS-335 / फुले कल्याणी",
    minPrice: 4400,
    maxPrice: 4950,
    modalPrice: 4720,
    minPricePerQuintal: 4400,
    maxPricePerQuintal: 4950,
    modalPricePerQuintal: 4720,
    arrivalQuantityQuintals: 12500,
    unit: "₹ / क्विंटल",
    trend: "up",
    date: "2026-08-31",
    lastUpdated: "आज (Live APMC)"
  },
  {
    id: "mandi-onion-lasalgaon",
    crop: "Onion",
    cropMarathi: "कांदा (लाल/उन्हाळी)",
    cropHindi: "प्याज (लाल)",
    commodity: { mr: "कांदा (लाल/उन्हाळी)", hi: "प्याज (लाल)", en: "Onion (Red/Summer)" },
    market: "लासलगाव APMC (Nashik)",
    marketName: { mr: "लासलगाव मुख्य बाजार समिती", hi: "लासलगांव मंडी", en: "Lasalgaon Main APMC" },
    district: "नाशिक (Nashik)",
    variety: "फुले समर्थ / नाशिक लाल",
    minPrice: 1800,
    maxPrice: 3100,
    modalPrice: 2450,
    minPricePerQuintal: 1800,
    maxPricePerQuintal: 3100,
    modalPricePerQuintal: 2450,
    arrivalQuantityQuintals: 34000,
    unit: "₹ / क्विंटल",
    trend: "up",
    date: "2026-08-31",
    lastUpdated: "आज (Live APMC)"
  },
  {
    id: "mandi-cotton-jalgaon",
    crop: "Cotton",
    cropMarathi: "कापूस (मध्यम लांब धागा)",
    cropHindi: "कपास",
    commodity: { mr: "कापूस (मध्यम लांब धागा)", hi: "कपास (मध्यम लंबा रेशा)", en: "Cotton (Medium Staple)" },
    market: "जळगाव APMC (Jalgaon)",
    marketName: { mr: "जळगाव APMC", hi: "जलगांव मंडी", en: "Jalgaon APMC" },
    district: "जळगाव (Jalgaon)",
    variety: "बीटी कॉटन (Bt Cotton)",
    minPrice: 6900,
    maxPrice: 7650,
    modalPrice: 7380,
    minPricePerQuintal: 6900,
    maxPricePerQuintal: 7650,
    modalPricePerQuintal: 7380,
    arrivalQuantityQuintals: 8400,
    unit: "₹ / क्विंटल",
    trend: "stable",
    date: "2026-08-31",
    lastUpdated: "आज (Live APMC)"
  },
  {
    id: "mandi-tur-akola",
    crop: "Tur (Pigeon Pea)",
    cropMarathi: "तूर (पांढरी/लाल)",
    cropHindi: "अरहर / तुअर",
    commodity: { mr: "तूर (पांढरी/लाल)", hi: "अरहर / तुअर", en: "Tur / Pigeon Pea" },
    market: "अकोला APMC (Akola)",
    marketName: { mr: "अकोला APMC", hi: "अकोला मंडी", en: "Akola APMC" },
    district: "अकोला (Akola)",
    variety: "मारुती (ICP-8863) / आशा",
    minPrice: 9100,
    maxPrice: 10400,
    modalPrice: 9850,
    minPricePerQuintal: 9100,
    maxPricePerQuintal: 10400,
    modalPricePerQuintal: 9850,
    arrivalQuantityQuintals: 5200,
    unit: "₹ / क्विंटल",
    trend: "up",
    date: "2026-08-31",
    lastUpdated: "आज (Live APMC)"
  },
  {
    id: "mandi-gram-pune",
    crop: "Gram (Chana)",
    cropMarathi: "हरभरा (चाणा विजय/दिग्विजय)",
    cropHindi: "चना",
    commodity: { mr: "हरभरा (चाणा विजय/दिग्विजय)", hi: "चना", en: "Bengal Gram / Chana" },
    market: "पुणे APMC (Gultekdi)",
    marketName: { mr: "पुणे APMC (गुलटेकडी)", hi: "पुणे मंडी", en: "Pune APMC (Gultekdi)" },
    district: "पुणे (Pune)",
    variety: "दिग्विजय / विजय",
    minPrice: 5600,
    maxPrice: 6200,
    modalPrice: 5950,
    minPricePerQuintal: 5600,
    maxPricePerQuintal: 6200,
    modalPricePerQuintal: 5950,
    arrivalQuantityQuintals: 4300,
    unit: "₹ / क्विंटल",
    trend: "stable",
    date: "2026-08-31",
    lastUpdated: "आज (Live APMC)"
  },
  {
    id: "mandi-sugarcane-kolhapur",
    crop: "Sugarcane",
    cropMarathi: "ऊस (FRP दर)",
    cropHindi: "गन्ना",
    commodity: { mr: "ऊस (FRP दर)", hi: "गन्ना", en: "Sugarcane (FRP Rate)" },
    market: "कोल्हापूर (Kolhapur Mills)",
    marketName: { mr: "कोल्हापूर साखर कारखाने", hi: "कोल्हापुर शुगर मिल", en: "Kolhapur Sugar Mills" },
    district: "कोल्हापूर (Kolhapur)",
    variety: "Co-86032 / CoM-0265",
    minPrice: 3150,
    maxPrice: 3450,
    modalPrice: 3300,
    minPricePerQuintal: 3150,
    maxPricePerQuintal: 3450,
    modalPricePerQuintal: 3300,
    arrivalQuantityQuintals: 45000,
    unit: "₹ / टन",
    trend: "stable",
    date: "2026-08-31",
    lastUpdated: "आज (Live Mills)"
  },
  {
    id: "mandi-pomegranate-solapur",
    crop: "Pomegranate",
    cropMarathi: "डाळिंब (भगवा)",
    cropHindi: "अनार (भगवा)",
    commodity: { mr: "डाळिंब (भगवा)", hi: "अनार (भगवा)", en: "Pomegranate (Bhagwa)" },
    market: "सोलापूर APMC (Solapur)",
    marketName: { mr: "सोलापूर APMC", hi: "सोलापुर मंडी", en: "Solapur APMC" },
    district: "सोलापूर (Solapur)",
    variety: "भगवा सुपर",
    minPrice: 6500,
    maxPrice: 14500,
    modalPrice: 10200,
    minPricePerQuintal: 6500,
    maxPricePerQuintal: 14500,
    modalPricePerQuintal: 10200,
    arrivalQuantityQuintals: 3100,
    unit: "₹ / क्विंटल",
    trend: "up",
    date: "2026-08-31",
    lastUpdated: "आज (Live APMC)"
  },
  {
    id: "mandi-wheat-sambhajinagar",
    crop: "Wheat",
    cropMarathi: "गहू (लोकवन/शरबती)",
    cropHindi: "गेहूं",
    commodity: { mr: "गहू (लोकवन/शरबती)", hi: "गेहूं", en: "Wheat (Lokwan/Sharbati)" },
    market: "छत्रपती संभाजीनगर APMC",
    marketName: { mr: "छत्रपती संभाजीनगर APMC", hi: "संभाजीनगर मंडी", en: "Chhatrapati Sambhajinagar APMC" },
    district: "छत्रपती संभाजीनगर",
    variety: "लोकवन / समाधान",
    minPrice: 2600,
    maxPrice: 3200,
    modalPrice: 2880,
    minPricePerQuintal: 2600,
    maxPricePerQuintal: 3200,
    modalPricePerQuintal: 2880,
    arrivalQuantityQuintals: 7600,
    unit: "₹ / क्विंटल",
    trend: "stable",
    date: "2026-08-31",
    lastUpdated: "आज (Live APMC)"
  }
];

export const INITIAL_WEATHER: WeatherData = {
  district: "पुणे / Maharashtra",
  state: "महाराष्ट्र",
  temperature: 28,
  condition: "अंशतः ढगाळ व अनुकूल (Partly Cloudy)",
  conditionIcon: "cloud-sun",
  humidity: 68,
  rainfallProbability: 25,
  windSpeedKm: 14,
  forecast: [
    { day: "आज", temp: 28, condition: "ढगाळ", rainChance: 25 },
    { day: "उद्या", temp: 29, condition: "हलका पाऊस", rainChance: 40 },
    { day: "गुरुवार", temp: 27, condition: "मध्यम पाऊस", rainChance: 60 },
    { day: "शुक्रवार", temp: 30, condition: "उघडीप", rainChance: 15 },
    { day: "शनिवार", temp: 31, condition: "निरभ्र", rainChance: 10 }
  ],
  agriculturalAdvisory: {
    mr: "पुढील २ दिवसांत हलक्या पावसाची शक्यता असल्याने कांदा व भाजीपाल्यावर बुरशीनाशक (उदा: मॅन्कोझेब २.५ ग्रॅम/लिटर) प्रतिबंधात्मक फवारणी करावी. काढणी केलेला शेतीमाल सुरक्षित जागी झाकून ठेवावा.",
    hi: "अगले 2 दिनों में हल्की वर्षा की संभावना है। प्याज एवं सब्जियों पर फफूंदनाशक का छिड़काव करें। कटी हुई फसल को सुरक्षित स्थान पर रखें।",
    en: "Light rain expected over the next 48 hours. Carry out preventive fungicide spraying on onion & vegetable crops. Keep harvested produce sheltered."
  }
};

export const INITIAL_EQUIPMENT: Equipment[] = [
  {
    id: "eq-tractor-mahindra",
    name: {
      mr: "ट्रॅक्टर भाडेतत्वावर (महिंद्रा ५७५ DI / ४५ HP)",
      hi: "ट्रैक्टर किराये पर (महिंद्रा 575 DI / 45 HP)",
      en: "Tractor Rental (Mahindra 575 DI / 45 HP)"
    },
    category: "tractor",
    description: {
      mr: "नांगरणी, मशागत व शेतीच्या पूर्वतयारीसाठी शक्तिशाली ट्रॅक्टर.",
      hi: "जुताई, खेती और खेत की तैयारी के लिए शक्तिशाली ट्रैक्टर।",
      en: "Powerful tractors for ploughing, cultivation and farm preparation."
    },
    ownerName: "सचिन पाटील (Sachin Patil)",
    ownerPhone: "+91 98221 45678",
    district: "पुणे (Pune)",
    village: "उरुळी कांचन (Uruli Kanchan)",
    availableVillages: ["उरुळी कांचन", "लोणी काळभोर", "हडपसर", "थेऊर"],
    ratePerHour: 750,
    ratePerDay: 4500,
    includesDriver: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=800&auto=format&fit=crop&q=80",
    specifications: "45 HP Heavy Engine, 8 Forward + 2 Reverse Gears, High Fuel Efficiency, MB Plough & Cultivator attachment"
  },
  {
    id: "eq-drone-spray",
    name: {
      mr: "ड्रोन फवारणी (अत्याधुनिक कृषी ड्रोन)",
      hi: "ड्रोन छिड़काव (आधुनिक कृषि ड्रोन)",
      en: "Drone Spraying (Precision Agri Spray Drone)"
    },
    category: "drone_spray",
    description: {
      mr: "कृषी ड्रोनच्या साहाय्याने जलद व प्रभावी पिकांवर फवारणी.",
      hi: "कृषि ड्रोन के माध्यम से तेजी से और प्रभावी फसल छिड़काव।",
      en: "Fast and efficient crop spraying using agricultural drones."
    },
    ownerName: "कृषीरक्षक फार्मटेक (KrushiTech)",
    ownerPhone: "+91 94033 11223",
    district: "नाशिक (Nashik)",
    village: "निफाड (Niphad)",
    availableVillages: ["निफाड", "पिंपळगाव", "दिंडोरी", "चांदवड"],
    ratePerHour: 500,
    ratePerDay: 3500,
    includesDriver: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&auto=format&fit=crop&q=80",
    specifications: "10-Liter Smart Tank, GPS Automated Flight, 10 min/acre spray, 90% water saving, uniform droplet misting"
  },
  {
    id: "eq-farm-machinery",
    name: {
      mr: "शेती यंत्रसामग्री (पॉवर विडर व आंतरमशागत यंत्र)",
      hi: "कृषि मशीनरी (पावर वीडर एवं इंटर-कल्टीवेटर)",
      en: "Farm Machinery (Multi-Crop Power Weeder & Cultivator)"
    },
    category: "machinery",
    description: {
      mr: "शेतीची कामे जलद व सुलभ करण्यासाठी आधुनिक यंत्रसामग्री.",
      hi: "खेती के कामों को तेज और आसान बनाने के लिए आधुनिक मशीनें।",
      en: "Modern machines for faster and easier farm operations."
    },
    ownerName: "ज्ञानेश्वर शिंदे (Dnyaneshwar Shinde)",
    ownerPhone: "+91 98500 67890",
    district: "अहमदनगर (Ahilyanagar)",
    village: "राहुरी (Rahuri)",
    availableVillages: ["राहुरी", "श्रीरामपूर", "कोपरगाव", "नेवासा"],
    ratePerHour: 400,
    ratePerDay: 2400,
    includesDriver: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1589876735520-a681c2f9d6c3?w=800&auto=format&fit=crop&q=80",
    specifications: "7 HP Petrol/Diesel Power Weeder with De-weeding blades, Ridge Maker, and Furrow attachments"
  },
  {
    id: "eq-harvester-combine",
    name: {
      mr: "काढणी यंत्र (मल्टी-क्रॉप कम्बाईन हार्वेस्टर)",
      hi: "कटाई मशीन (मल्टी-क्रॉप कंबाइन हार्वेस्टर)",
      en: "Harvesting Machines (Multi-Crop Combine Harvester)"
    },
    category: "harvester",
    description: {
      mr: "विविध पिकांच्या जलद काढणीसाठी कार्यक्षम यंत्रसामग्री.",
      hi: "विभिन्न फसलों की कुशल व तेज़ कटाई के लिए उपयोगी उपकरण।",
      en: "Efficient harvesting equipment for different crops."
    },
    ownerName: "बाळासाहेब जाधव (Balasaheb Jadhav)",
    ownerPhone: "+91 97654 89012",
    district: "लातूर (Latur)",
    village: "औसा (Ausa)",
    availableVillages: ["औसा", "निलंगा", "रेणापूर", "लातूर ग्रामीण"],
    ratePerHour: 1800,
    ratePerDay: 12000,
    includesDriver: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format&fit=crop&q=80",
    specifications: "14-Feet Cutter Bar, Grain Cleaning Screen, Straw Chaff Collector, 1 acre per 40 minutes output"
  },
  {
    id: "eq-rotavator-cultivator",
    name: {
      mr: "रोटाव्हेटर व कल्टीव्हेटर (शक्तिमान ६ फूट हेवी ड्युटी)",
      hi: "रोटावेटर एवं कल्टीवेटर (शक्तिमान 6 फीट)",
      en: "Rotavator & Cultivator (Shaktiman 6-Ft Heavy Duty)"
    },
    category: "rotavator",
    description: {
      mr: "तुमची जमीन जलद आणि कार्यक्षमतेने पेरणीयोग्य तयार करा.",
      hi: "अपनी मिट्टी को तेजी से और कुशलता से तैयार करें।",
      en: "Prepare your soil quickly and efficiently."
    },
    ownerName: "रमेश शिंदे (Ramesh Shinde)",
    ownerPhone: "+91 98812 33445",
    district: "सोलापूर (Solapur)",
    village: "पंढरपूर (Pandharpur)",
    availableVillages: ["पंढरपूर", "मोहोळ", "माढा", "सांगोला"],
    ratePerHour: 450,
    ratePerDay: 2800,
    includesDriver: false,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=800&auto=format&fit=crop&q=80",
    specifications: "6-Feet working width, 48 Boron Steel L-Type Blades, Multi-speed Gearbox, fits 40-55 HP tractors"
  },
  {
    id: "eq-power-sprayer",
    name: {
      mr: "स्प्रेअर भाडेतत्वावर (HTP हाय-प्रेशर पॉवर फवारणी यंत्र)",
      hi: "स्प्रेयर किराये पर (एचटीपी हाई प्रेशर पावर स्प्रेयर)",
      en: "Sprayer Rental (HTP Heavy Duty Power Sprayer)"
    },
    category: "sprayer",
    description: {
      mr: "पीक संरक्षणासाठी कार्यक्षम व वेगवान फवारणी उपकरणे.",
      hi: "फसल सुरक्षा के लिए कुशल और तेज छिड़काव उपकरण।",
      en: "Efficient spraying equipment for crop protection."
    },
    ownerName: "आनंदराव गायकवाड (Anandrao Gaikwad)",
    ownerPhone: "+91 98230 44556",
    district: "सातारा (Satara)",
    village: "कराड (Karad)",
    availableVillages: ["कराड", "पाटण", "कोरेगाव", "फलटण"],
    ratePerHour: 350,
    ratePerDay: 1800,
    includesDriver: true,
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=800&auto=format&fit=crop&q=80",
    specifications: "Triplex Plunger HTP Pump, 500-Meter High Pressure Hose, 2 Spray Guns, 500-Liter Tank with Agitator"
  }
];

export const INITIAL_PRODUCTS: BuyProduct[] = [
  // 1. DRIP IRRIGATION
  {
    id: "prod-drip-kit-complete",
    title: {
      mr: "संपूर्ण ठिबक सिंचन किट (१ एकर / १६ मिमी ISI ड्रिप संच)",
      hi: "कम्पलीट ड्रिप सिंचाई किट (1 एकड़ / 16mm ISI सेट)",
      en: "Complete Drip Irrigation Kit (1 Acre / 16mm Inline Kit)"
    },
    category: "drip_irrigation",
    brand: "जैन इरिगेशन (Jain Drip Certified)",
    price: 4850,
    originalPrice: 6200,
    unit: "१ एकर संपूर्ण संच",
    imageUrl: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "१६ मिमी ड्रिप पाईप, इनलाईन ड्रिपर्स, स्क्रीन फिल्टर, व्हेंचुरी इंजेक्टर, फिटिंग व्हॉल्व्ह व कनेक्टर्ससह संपूर्ण संच.",
      hi: "16mm ड्रिप पाइप, ड्रिपर्स, फिल्टर, वेंचुरी और वाल्व युक्त 1 एकड़ का पूर्ण सेट।",
      en: "All-in-one drip irrigation kit with 16mm lateral pipes, inline emitters, screen filter and venturi."
    }
  },
  {
    id: "prod-drip-lateral-pipe",
    title: {
      mr: "१६ मिमी यूव्ही प्रोटेक्टेड ड्रिप लॅटरल पाईप (४०० मीटर बंडल)",
      hi: "16mm यूवी प्रोटेक्टेड ड्रिप लेटरल पाइप (400 मीटर)",
      en: "16mm UV Protected Inline Drip Lateral Pipe (400m Bundle)"
    },
    category: "drip_irrigation",
    brand: "नेटाफिम (Netafim ISI)",
    price: 1890,
    originalPrice: 2400,
    unit: "४०० मीटर रोल",
    imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "अतिनील किरणांना (UV) प्रतिरोधक, ४० सेंमी अंतरावर २ लिटर/तास डिस्चार्ज देणारे टिकाऊ ड्रिप पाईप.",
      hi: "धूप प्रतिरोधी, 40 सेमी दूरी पर समान पानी देने वाला प्रीमियम ड्रिप पाइप।",
      en: "Durable UV-stabilized 16mm lateral pipe with clog-resistant emitters spaced at 40cm."
    }
  },

  // 2. SPRINKLER / TUSHAR SINCHAN
  {
    id: "prod-sprinkler-kit",
    title: {
      mr: "तुषार सिंचन पाईप व नोझल सेट (३० नग क्विक-कनेक्ट संच)",
      hi: "स्प्रिंकलर पाइप व नोजल सेट (30 नग सेट)",
      en: "Quick-Connect Sprinkler Pipe & Rotary Nozzle Kit (30 Pcs)"
    },
    category: "sprinkler",
    brand: "फिनोलेक्स ॲग्रो (Finolex)",
    price: 5400,
    originalPrice: 6800,
    unit: "३० पाईप + नोझल संच",
    imageUrl: "https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "गहू, हरभरा व सोयाबीनसाठी एकसमान पाऊस पाडणारे रोटेटिंग तुषार सिंचन पाईप व ब्रास नोझल.",
      hi: "गेहूं, चना और दलहन के लिए समान रूप से छिड़काव करने वाला स्प्रिंकलर सेट।",
      en: "Heavy duty HDPE quick-latch sprinkler pipes with rotating impact brass sprinkler heads."
    }
  },
  {
    id: "prod-sprinkler-heads-brass",
    title: {
      mr: "हेव्ही ड्युटी ब्रास रोटरी स्प्रिंकलर नोझल्स (५ नग पॅक)",
      hi: "हेवी ड्यूटी ब्रास रोटरी स्प्रिंकलर नोजल (5 का पैक)",
      en: "Heavy-Duty Brass Rotary Sprinkler Heads (Pack of 5)"
    },
    category: "sprinkler",
    brand: "कृषीरक्षक ॲग्रोटेक",
    price: 1250,
    originalPrice: 1650,
    unit: "५ नग पॅक",
    imageUrl: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.7,
    govtCertified: true,
    description: {
      mr: "गंजमुक्त पितळी बनावट, ३६० अंश फिरणारे व १२ ते १४ मीटर त्रिज्येचे पाणी फेकणारे नोझल्स.",
      hi: "360 डिग्री घूमने वाला पीतल का मजबूत स्प्रिंकलर हेड। 12-14 मीटर रेडियस।",
      en: "Corrosion-resistant 3/4 inch male thread full-circle brass impact sprinkler heads."
    }
  },

  // 3. FARM TOOLS
  {
    id: "prod-tool-weeder-hoe",
    title: {
      mr: "स्टेनलेस स्टील शेती हात अवजारे किट (खुरपे, कुदळ व पावड्या संच)",
      hi: "कृषि हैंड टूल्स किट (खुरपी, कुदाल व फावड़ा)",
      en: "Ergonomic Agricultural Hand Tools Kit (Weeder, Hoe & Shovel)"
    },
    category: "farm_tools",
    brand: "टाटा ॲग्रिको (Tata Agrico)",
    price: 580,
    originalPrice: 750,
    unit: "४ अवजारे संच",
    imageUrl: "https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "उच्च प्रतीचे कार्बन स्टील खुरपे, टिकाऊ कुदळ, लाकडी मुठीसह विडर व मजबूत फावडा संच.",
      hi: "मजबूत और धारदार कृषि हैंड टूल सेट, खरपतवार निकालने और खुदाई के लिए उत्तम।",
      en: "High-grade forged steel weeder, handheld hoe, trench spade and cultivator toolset."
    }
  },
  {
    id: "prod-tool-pruning-sickle",
    title: {
      mr: "हाय-कार्बन स्टील छाटणी कात्री व विळा कॉम्बो (Pruning Shears & Sickle)",
      hi: "प्रूनिंग कटर व दरांती कॉम्बो (दांतेदार विळा)",
      en: "High-Carbon Steel Pruning Secateur & Serrated Sickle Combo"
    },
    category: "farm_tools",
    brand: "किसान शक्ती (Kisan Shakti)",
    price: 420,
    originalPrice: 550,
    unit: "२ नग कॉम्बो",
    imageUrl: "https://images.unsplash.com/photo-1599685315640-9ce16c70bfa3?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "द्राक्ष, डाळिंब छाटणीसाठी अतिशय धारदार प्रूनर आणि भात/धान्य कापणीसाठी दातेरी विळा.",
      hi: "फलदार पौधों की कटाई-छंटाई और फसल कटाई हेतु उपयोगी सेट।",
      en: "Razor sharp Japanese SK-5 steel bypass pruner combined with ergonomic crop sickle."
    }
  },

  // 4. SPRAYING EQUIPMENT
  {
    id: "prod-spray-battery-knapsack",
    title: {
      mr: "१६ लिटर ड्युएल मोटर बॅटरी फवारणी पंप (16L Battery Knapsack Sprayer)",
      hi: "16 लीटर डबल मोटर बैटरी स्प्रेयर पंप",
      en: "16-Liter Dual Motor 12V Battery Knapsack Sprayer"
    },
    category: "spraying_equipment",
    brand: "नेपच्यून ॲग्रो (Neptune Farming)",
    price: 2150,
    originalPrice: 2800,
    unit: "१६ लिटर संच",
    imageUrl: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "१२V १२AH शक्तिशाली बॅटरी, एका चार्जिंगमध्ये २५ पंप फवारणी, ४ वेगवेगळ्या ब्रास नोझलसह.",
      hi: "एक बार चार्ज करने पर 25 से 30 पंप छिड़काव, 4 ब्रास नोजल व रेगुलेटर सहित।",
      en: "Rechargeable 12V 12Ah battery sprayer delivering high pressure continuous spray for 6 hours."
    }
  },
  {
    id: "prod-spray-gun-nozzle",
    title: {
      mr: "टेलिस्कोपिक ब्रास स्प्रे गन व मल्टी-नोझल सेट (Brass Spray Lance)",
      hi: "टेलीस्कोपिक ब्रास स्प्रे गन व नोजल सेट",
      en: "Telescopic Stainless & Brass Spray Lance with Multi-Nozzle Set"
    },
    category: "spraying_equipment",
    brand: "कृषीरक्षक ॲग्रो",
    price: 480,
    originalPrice: 650,
    unit: "१ सेट",
    imageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.7,
    govtCertified: true,
    description: {
      mr: "३ फूट ते ६ फूट लांब होणारा दांडा, फळबागांच्या उंच फांद्यांवर औषध फवारण्यासाठी सर्वोत्तम.",
      hi: "3 से 6 फीट तक लंबा होने वाला स्प्रे रॉड, ऊंचे पौधों व पेड़ों के लिए उपयुक्त।",
      en: "Extendable brass spray wand with mist, cone, and jet stream interchangeable nozzles."
    }
  },

  // 5. IRRIGATION EQUIPMENT
  {
    id: "prod-irrig-pump-monoblock",
    title: {
      mr: "५ HP हाय-फ्लो कृषी मोनोब्लॉक वॉटर पंप (5 HP Water Pump Set)",
      hi: "5 HP हाई फ्लो कृषि मोनोब्लॉक वाटर पंप",
      en: "5 HP High-Discharge Agricultural Monoblock Water Pump"
    },
    category: "irrigation_equipment",
    brand: "किर्लोस्कर ॲग्रो (Kirloskar ISI)",
    price: 11500,
    originalPrice: 14200,
    unit: "१ नग पंप संच",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "१००% तांब्याची वाइंडिंग (Copper), १०० फूट हेड, विहिरीतून व नदीवरून सिंचनासाठी भरवशाचा पंप.",
      hi: "100% कॉपर वाइंडिंग, अधिक पानी फेंकने वाला और बिजली की बचत करने वाला मोटर पंप।",
      en: "Energy-efficient 5HP 3-phase pump designed for borewells, open wells, and farm ponds."
    }
  },
  {
    id: "prod-irrig-hdpe-pipe",
    title: {
      mr: "२.५ इंच हेव्ही ड्युटी डिलिव्हरी पाईप (१०० मीटर रोल)",
      hi: "2.5 इंच हेवी ड्यूटी डिलीवरी पाइप (100 मीटर)",
      en: "2.5-Inch Heavy Duty Agricultural Flexible Delivery Pipe (100m)"
    },
    category: "irrigation_equipment",
    brand: "सुप्रीम पाईप्स (Supreme)",
    price: 2350,
    originalPrice: 2950,
    unit: "१०० मीटर बंडल",
    imageUrl: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "५ बार प्रेशर झेलणारा, न फाटणारा आणि शेतात सहज हलवता येणारा लवचिक पाण्याचा पाईप.",
      hi: "उच्च दबाव सहने वाला मजबूत और टिकाऊ कृषि डिलीवरी पाइप।",
      en: "Burst-proof, weather-resistant flexible agricultural delivery pipe bundle."
    }
  },

  // 6. SEEDS
  {
    id: "prod-onion-seed-prashant",
    title: {
      mr: "प्रशांत लाल कांदा बियाणे (Phule Samarth / Prashant Red)",
      hi: "प्रशांत लाल प्याज बीज (फुले समर्थ)",
      en: "Certified High Yield Red Onion Seeds (500g)"
    },
    category: "seeds",
    brand: "महात्मा फुले कृषी विद्यापीठ (MPKV)",
    price: 650,
    originalPrice: 800,
    unit: "५०० ग्रॅम पॅक",
    imageUrl: "https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "चांगला लाल रंग, उत्तम साठवणूक क्षमता आणि एकरी १५० ते १८० क्विंटल भरघोस उत्पादन देणारे प्रमाणित बियाणे.",
      hi: "उत्कृष्ट भंडारण क्षमता एवं अधिक पैदावार वाला प्रमाणित प्याज बीज।",
      en: "Certified seeds with excellent bulb shape, pungency and long storage shelf life."
    }
  },
  {
    id: "prod-seed-soybean-js335",
    title: {
      mr: "प्रमाणित सोयाबीन बियाणे JS-३३५ (Mahabeej ३० किलो बॅग)",
      hi: "प्रमाणित सोयाबीन बीज JS-335 (महाबीज 30 किलो)",
      en: "Certified Soybean Seed JS-335 (Mahabeej 30 Kg Bag)"
    },
    category: "seeds",
    brand: "महाराष्ट्र राज्य बियाणे महामंडळ (महाबीज)",
    price: 2850,
    originalPrice: 3400,
    unit: "३० किलो बॅग",
    imageUrl: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "९५% पेक्षा जास्त उगवण क्षमता, शेंगा न फुटणारा व रोगप्रतिकारक वाण. एकरी १२ ते १५ क्विंटल उत्पादन.",
      hi: "95% से अधिक अंकुरण दर, कीट प्रतिरोधी और अधिक उपज देने वाला प्रमाणित सोयाबीन बीज।",
      en: "Certified high germination rate soybean seeds with pod shattering resistance."
    }
  },
  {
    id: "prod-seed-vegetable-combo",
    title: {
      mr: "हायब्रीड भाजीपाला बियाणे कॉम्बो (टोमॅटो, वांगी, मिरची, भेंडी संच)",
      hi: "हाइब्रिड सब्जी बीज कॉम्बो पैक (टमाटर, बैंगन, मिर्च, भिंडी)",
      en: "F1 Hybrid Commercial Vegetable Seeds Combo Pack"
    },
    category: "seeds",
    brand: "नामधारी सीड्स (Namdhari)",
    price: 320,
    originalPrice: 450,
    unit: "४ पाकिटे कॉम्बो",
    imageUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6ef23a41?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "उत्कृष्ट उत्पादन देणारे F1 संकरित भाजीपाला बियाणे. विषाणू व चुरडा-मुरडा रोगास प्रतिकारक.",
      hi: "रोगरोधी व बंपर उत्पादन देने वाले संकरित सब्जी बीज।",
      en: "High-yield commercial hybrid vegetable seed packet assortment."
    }
  },

  // 7. FERTILIZER & CROP NUTRITION
  {
    id: "prod-npk-consortia",
    title: {
      mr: "NPK जैविक खत जिवाणू संवर्धक (Bio-NPK Consortia Liquid)",
      hi: "एनपीके बायो फर्टिलाइजर लिक्विड",
      en: "Liquid NPK Bio-Fertilizer Consortia (1 Liter)"
    },
    category: "fertilizer",
    brand: "महाबीज (Mahabeej Certified)",
    price: 260,
    originalPrice: 320,
    unit: "१ लिटर बाटली",
    imageUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "हवेतील नत्र स्थिर करणारे आणि जमिनीतील स्फुरद व पालाश विरघळवणारे उपयुक्त जिवाणू. रासायनिक खतांचा खर्च २५% कमी करतो.",
      hi: "नाइट्रोजन, फास्फोरस व पोटाश उपलब्ध कराने वाले लाभकारी बैक्टीरिया।",
      en: "Fixes atmospheric nitrogen & solubilizes fixed phosphorus and potash in soil."
    }
  },
  {
    id: "prod-wsf-191919",
    title: {
      mr: "१००% पाण्यात विरघळणारे खत १९:१९:१९ (Water Soluble Grade 1)",
      hi: "100% घुलनशील खाद 19:19:19 (1 किलो)",
      en: "100% Water Soluble Fertilizer 19:19:19 (Grade 1 - 1 Kg)"
    },
    category: "fertilizer",
    brand: "इफको (IFFCO Official)",
    price: 195,
    originalPrice: 260,
    unit: "१ किलो पॅक",
    imageUrl: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "पिकांच्या सुरुवातीच्या व शाकीय वाढीसाठी ठिबक व फवारणीद्वारे द्यावयाचे सर्वोत्कृष्ट संतुलित खत.",
      hi: "फसल के शुरुआती विकास और पत्तों की हरियाली के लिए संतुलित घुलनशील खाद।",
      en: "Balanced foliar and fertigation nutrient formula enhancing root and shoot vigor."
    }
  },
  {
    id: "prod-micronutrient-tonic",
    title: {
      mr: "सेंद्रिय सी-वीड व ह्युमिक ॲसिड मायक्रोन्यूट्रिएंट टॉनिक (५०० मिली)",
      hi: "ऑर्गेनिक सी-वीड व ह्यूमिक एसिड टॉनिक (500 ml)",
      en: "Organic Seaweed & Humic Acid Bio-Stimulant Tonic (500ml)"
    },
    category: "fertilizer",
    brand: "कृषीरक्षक बायो",
    price: 380,
    originalPrice: 490,
    unit: "५०० मिली बाटली",
    imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "फुले व फळे गळ रोखणे, पांढरी मुळे वाढवणे आणि पिकांची रोगप्रतिकारशक्ती वाढवण्यासाठी नैसर्गिक टॉनिक.",
      hi: "फूल-फल झड़ने से रोकने और सफेद जड़ों के विकास के लिए जैविक टॉनिक।",
      en: "Natural seaweed bio-stimulant rich in amino acids, cytokines and plant growth hormones."
    }
  },

  // 8. CROP PROTECTION
  {
    id: "prod-bio-trichoderma",
    title: {
      mr: "ट्रायकोडर्मा व्हिरीडी (Trichoderma Viride) जैविक बुरशीनाशक",
      hi: "ट्राइकोडर्मा विरिडी जैव कवकनाशी",
      en: "Trichoderma Viride Bio-Fungicide (1 Kg)"
    },
    category: "crop_protection",
    brand: "महा-ॲग्रो (Maha-Agro)",
    price: 180,
    originalPrice: 240,
    unit: "१ किलो पॅक",
    imageUrl: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "मुळकुज, खोडकुज, मर रोगावर १००% नैसर्गिक व सुरक्षित जैविक नियंत्रण. बियाणे प्रक्रिया व आळवणीसाठी सर्वोत्तम.",
      hi: "जड़ गलन और उकठा रोग के लिए जैविक रोकथाम। बीज उपचार हेतु उपयुक्त।",
      en: "100% natural bio-fungicide protecting roots from damping off, wilt and root rot."
    }
  },
  {
    id: "prod-neem-oil",
    title: {
      mr: "शुद्ध निंबोळी तेल १०,००० PPM (Cold-Pressed Neem Oil)",
      hi: "नीम तेल 10000 PPM",
      en: "Cold Pressed Neem Oil 10,000 PPM (1 Liter)"
    },
    category: "crop_protection",
    brand: "कृषीरक्षक ऑरगॅनिक",
    price: 340,
    originalPrice: 450,
    unit: "१ लिटर बाटली",
    imageUrl: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.9,
    govtCertified: true,
    description: {
      mr: "मावा, तुडतुडे, पांढरी माशी आणि अळीवर उत्कृष्ट प्रतिबंधात्मक कीटकनाशक. मित्रकिटकांना कोणतीही हानी नाही.",
      hi: "सफेद मक्खी, माहू और रस चूसक कीटों के लिए प्राकृतिक कीटनाशक।",
      en: "Natural broad-spectrum organic insect repellent, safe for beneficial insects."
    }
  },
  {
    id: "prod-sticky-traps",
    title: {
      mr: "पिवळे व निळे चिकट सापळे (Pack of 25 Sticky Traps)",
      hi: "पीले व नीले चिपचिपे कीट जाल (25 का पैक)",
      en: "Yellow & Blue Sticky Pest Traps with Lures (Pack of 25)"
    },
    category: "crop_protection",
    brand: "ॲग्रो-गार्ड (AgroGuard)",
    price: 290,
    originalPrice: 390,
    unit: "२५ नग पॅक",
    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=600&auto=format&fit=crop&q=80",
    inStock: true,
    rating: 4.8,
    govtCertified: true,
    description: {
      mr: "पांढरी माशी, थ्रिप्स, मावा व तुडतुडे नियंत्रणासाठी पर्यावरणपूरक व बिनविषारी चिकट सापळे.",
      hi: "रस चूसने वाले कीटों और सफेद मक्खी के बिना दवा नियंत्रण हेतु जैविक ट्रैप।",
      en: "Non-toxic, weatherproof sticky traps effectively trapping thrips, whiteflies, and aphids."
    }
  }
];

export const INITIAL_SOIL_LABS: SoilLab[] = [
  {
    id: "lab-pune-mpkv",
    name: "शासकीय विभागीय माती परीक्षण प्रयोगशाळा (Agri Dept Lab)",
    district: "पुणे (Pune)",
    address: "कृषी महाविद्यालय आवार, शिवाजीनगर, पुणे - ४११००५",
    contactNumber: "020-25537033",
    govtRecognized: true,
    testFee: 150,
    turnaroundDays: 4
  },
  {
    id: "lab-nashik-kvk",
    name: "कृषी विज्ञान केंद्र (KVK) माती व पाणी तपासणी केंद्र",
    district: "नाशिक (Nashik)",
    address: "यशवंतराव चव्हाण महाराष्ट्र मुक्त विद्यापीठ परिसर, गंगापूर रोड, नाशिक",
    contactNumber: "0253-2231714",
    govtRecognized: true,
    testFee: 120,
    turnaroundDays: 3
  },
  {
    id: "lab-aurangabad-vnmkv",
    name: "मराठवाडा कृषी विद्यापीठ माती आरोग्य प्रयोगशाळा",
    district: "छत्रपती संभाजीनगर (Aurangabad)",
    address: "जालना रोड, सेव्हन हिल्स जवळ, छत्रपती संभाजीनगर",
    contactNumber: "0240-2334512",
    govtRecognized: true,
    testFee: 150,
    turnaroundDays: 5
  },
  {
    id: "lab-latur-dist",
    name: "जिल्हा परिषद कृषी माती परीक्षण केंद्र",
    district: "लातूर (Latur)",
    address: "जुने जिल्हाधिकारी कार्यालय परिसर, लातूर",
    contactNumber: "02382-243110",
    govtRecognized: true,
    testFee: 100,
    turnaroundDays: 4
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif-1",
    title: {
      mr: "नमो शेतकरी महासन्मान निधी: पुढील हप्ता जमा होणार!",
      hi: "नमो शेतकारी निधि: अगली किस्त जारी होने वाली है!",
      en: "Namo Shetkari Payout Alert: Next installment soon!"
    },
    message: {
      mr: "राज्य शासनाचा ₹२,००० चा हप्ता लवकरच पात्र शेतकऱ्यांच्या बँक खात्यात वर्ग केला जाईल. आपले आधार ई-केवायसी तपासा.",
      hi: "राज्य सरकार की ₹2,000 की किस्त जल्द खातों में भेजी जाएगी। e-KYC चेक करें।",
      en: "State installment of ₹2,000 will be credited shortly. Verify your Aadhaar e-KYC status."
    },
    type: "scheme_deadline",
    linkTab: "schemes",
    date: "आज, सकाळी १०:३०"
  },
  {
    id: "notif-2",
    title: {
      mr: "हवामान इशारा: हलक्या पावसाची शक्यता",
      hi: "मौसम चेतावनी: हल्की बारिश की संभावना",
      en: "Weather Alert: Rain expected in next 48h"
    },
    message: {
      mr: "विदर्भ व पश्चिम महाराष्ट्रात विजांच्या कडकडाटासह हलका पाऊस संभवतो. फवारणी नियोजनात खबरदारी घ्या.",
      hi: "अगले 48 घंटों में हल्की बारिश की संभावना। छिड़काव में सावधानी बरतें।",
      en: "Scattered showers likely. Adjust pesticide spray schedules accordingly."
    },
    type: "weather_warning",
    linkTab: "home",
    date: "काल"
  },
  {
    id: "notif-3",
    title: {
      mr: "कांदा व सोयाबीन APMC बाजारभाव वधारले",
      hi: "प्याज व सोयाबीन के भाव में तेजी",
      en: "Soybean & Onion APMC rates increased"
    },
    message: {
      mr: "लासलगाव बाजारात कांद्याला ₹२,४५० तर लातूर बाजारात सोयाबीनला ₹४,९५० पर्यंत उच्चांकी दर मिळाला.",
      hi: "लासलगांव में प्याज ₹2,450 व लातूर में सोयाबीन ₹4,950 प्रति क्विंटल पहुंचा।",
      en: "Peak modal prices recorded at Lasalgaon & Latur APMC mandis."
    },
    type: "market_price",
    linkTab: "marketplace",
    date: "२ दिवसांपूर्वी"
  }
];
