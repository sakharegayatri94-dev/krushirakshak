import { AgricultureExpert, ConsultationRequest, ExpertReview } from '../types';

export const INITIAL_EXPERTS: AgricultureExpert[] = [
  {
    id: 'exp-1',
    name: 'डॉ. आनंद बबन सावंत (Dr. Anand Sawant)',
    title: {
      mr: 'वरिष्ठ पीक संरक्षण तज्ज्ञ व कीटकशास्त्रज्ञ',
      hi: 'वरिष्ठ पौध संरक्षण विशेषज्ञ एवं कीट विज्ञानी',
      en: 'Senior Crop Protection & Entomology Specialist'
    },
    specializations: ['crop_protection', 'plant_pathology', 'horticulture'],
    district: 'पुणे (Pune)',
    taluka: 'बारामती (Baramati)',
    state: 'महाराष्ट्र (Maharashtra)',
    languages: ['mr', 'hi', 'en'],
    experienceYears: 18,
    qualification: {
      mr: 'M.Sc. (Agri), Ph.D. (कीटकशास्त्र, MPKV राहुरी)',
      hi: 'एम.एससी (कृषि), पीएच.डी (कीट विज्ञान, एमपीकेवी राहुरी)',
      en: 'M.Sc. (Agri), Ph.D. (Entomology, MPKV Rahuri)'
    },
    institutionOrKVK: {
      mr: 'कृषी विज्ञान केंद्र (KVK), बारामती / MPKV राहुरी संलग्न',
      hi: 'कृषि विज्ञान केंद्र (KVK), बारामती / MPKV राहुरी संबद्ध',
      en: 'Krishi Vigyan Kendra (KVK), Baramati / Affiliated with MPKV Rahuri'
    },
    rating: 4.9,
    totalReviews: 142,
    totalConsultations: 620,
    verifiedGovtOrKVK: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    phone: '+91 98220 12345',
    email: 'dr.anand.sawant@kvkbaramati.org',
    availableFor: ['text', 'voice', 'field_visit'],
    availabilityStatus: 'available',
    bio: {
      mr: 'कांदा, द्राक्षे, डाळिंब व भाजीपाला पिकांवरील किडी व बुरशीजन्य रोगांचे अचूक निदान आणि एकात्मिक कीड व्यवस्थापन (IPM) मधील १८ वर्षांचा अनुभव.',
      hi: 'प्याज, अंगूर, अनार और सब्जियों में कीट व रोग प्रबंधन और एकीकृत कीट नियंत्रण (IPM) में 18 वर्षों का अनुभव।',
      en: '18+ years of expertise in Integrated Pest Management (IPM), fungal blight control, and organic pesticide formulation for Onion, Grapes, and Pomegranate.'
    },
    consultationFee: 0,
    badges: ['शासकीय मान्यताप्राप्त KVK', 'कांदा तज्ज्ञ', 'त्वरित प्रतिसाद']
  },
  {
    id: 'exp-2',
    name: 'प्रा. सौ. सुवर्णा गजानन पाटील (Prof. Suvarna Patil)',
    title: {
      mr: 'मृदशास्त्र व सूक्ष्म अन्नद्रव्य तज्ज्ञ',
      hi: 'मृदा विज्ञान एवं सूक्ष्म पोषक तत्व विशेषज्ञ',
      en: 'Soil Scientist & Micro-Nutrient Management Specialist'
    },
    specializations: ['soil_nutrition', 'organic_farming', 'irrigation_fertigation'],
    district: 'नाशिक (Nashik)',
    taluka: 'निफाड (Niphad)',
    state: 'महाराष्ट्र (Maharashtra)',
    languages: ['mr', 'hi', 'en'],
    experienceYears: 14,
    qualification: {
      mr: 'M.Sc. (मृद विज्ञान व कृषी रसायनशास्त्र)',
      hi: 'एम.एससी (मृदा विज्ञान एवं कृषि रसायनशास्त्र)',
      en: 'M.Sc. (Soil Science & Agricultural Chemistry)'
    },
    institutionOrKVK: {
      mr: 'महाराष्ट्र राज्य कृषी विभाग व शासकीय माती परीक्षण प्रयोगशाळा, नाशिक',
      hi: 'महाराष्ट्र राज्य कृषि विभाग एवं मृदा परीक्षण प्रयोगशाला, नासिक',
      en: 'Maharashtra State Agriculture Dept & Govt Soil Testing Lab, Nashik'
    },
    rating: 4.8,
    totalReviews: 98,
    totalConsultations: 430,
    verifiedGovtOrKVK: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    phone: '+91 94231 98765',
    email: 'suvarna.patil@agri.maharashtra.gov.in',
    availableFor: ['text', 'voice'],
    availabilityStatus: 'available',
    bio: {
      mr: 'माती परीक्षण अहवालानुसार रासायनिक खतांचा योग्य वापर, चुनखडीयुक्त जमिनीची सुधारणा आणि ठिबकद्वारे विद्राव्य खतांचे (Fertigation) अचूक नियोजन.',
      hi: 'मृदा जांच रिपोर्ट के आधार पर संतुलित उर्वरक प्रबंधन और ड्रिप फर्टिगेशन में विशेषज्ञ।',
      en: 'Expert in soil health cards, saline/calcareous soil reclamation, fertigation scheduling, and bio-fertilizer inoculants.'
    },
    consultationFee: 0,
    badges: ['माती परीक्षण अधिकारी', 'खत बचत मार्गदर्शक']
  },
  {
    id: 'exp-3',
    name: 'डॉ. विजय संभाजी मोरे (Dr. Vijay S. More)',
    title: {
      mr: 'फलोत्पादन व डाळिंब/द्राक्ष रोग शास्त्रज्ञ',
      hi: 'बागवानी एवं अनार/अंगूर रोग विशेषज्ञ',
      en: 'Horticulture & Fruit Crops Disease Specialist'
    },
    specializations: ['horticulture', 'plant_pathology', 'crop_protection'],
    district: 'सोलापूर (Solapur)',
    taluka: 'पंढरपूर (Pandharpur)',
    state: 'महाराष्ट्र (Maharashtra)',
    languages: ['mr', 'hi', 'en'],
    experienceYears: 16,
    qualification: {
      mr: 'Ph.D. (फलोत्पादन, ICAR संलग्न)',
      hi: 'पीएच.डी (बागवानी, आईसीएआर संबद्ध)',
      en: 'Ph.D. (Horticulture, ICAR Affiliated)'
    },
    institutionOrKVK: {
      mr: 'राष्ट्रीय डाळिंब संशोधन केंद्र (ICAR-NRCP), सोलापूर / KVK सोलापूर',
      hi: 'राष्ट्रीय अनार अनुसंधान केंद्र (ICAR-NRCP), सोलापुर',
      en: 'ICAR-National Research Centre on Pomegranate (NRCP), Solapur'
    },
    rating: 4.95,
    totalReviews: 180,
    totalConsultations: 810,
    verifiedGovtOrKVK: true,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    phone: '+91 98901 45678',
    email: 'dr.vijay.more@icar.gov.in',
    availableFor: ['text', 'voice', 'field_visit'],
    availabilityStatus: 'available',
    bio: {
      mr: 'डाळिंबावरील तेलकट डाग (Bacterial Blight), पिनहोल बोरर, मर रोग आणि द्राक्षांवरील डाऊनी मिल्ड्यूवरील आधुनिक व सेंद्रिय नियंत्रण पद्धतीचे प्रणेते.',
      hi: 'अनार में तेलीय धब्बा रोग (बैक्टीरियल ब्लाइट) और अंगूर में डाउनी मिल्ड्यू नियंत्रण के राष्ट्रीय स्तर के विशेषज्ञ।',
      en: 'Specialist in Pomegranate Bacterial Blight management, canopy management, export quality pruning, and grape fungal management.'
    },
    consultationFee: 0,
    badges: ['ICAR राष्ट्रीय संशोधक', 'डाळिंब/द्राक्ष मास्टर', 'सर्वोच्च मानांकन ⭐']
  },
  {
    id: 'exp-4',
    name: 'इंजि. विलास मारुतीराव गायकवाड (Eng. Vilas Gaikwad)',
    title: {
      mr: 'ऊस पीक व आधुनिक सिंचन सल्लागार',
      hi: 'गन्ना फसल एवं आधुनिक सिंचाई सलाहकार',
      en: 'Sugarcane Crop & Modern Irrigation Advisor'
    },
    specializations: ['sugarcane_cash_crops', 'irrigation_fertigation', 'agri_machinery'],
    district: 'कोल्हापूर (Kolhapur)',
    taluka: 'करवीर (Karveer)',
    state: 'महाराष्ट्र (Maharashtra)',
    languages: ['mr', 'hi', 'en'],
    experienceYears: 20,
    qualification: {
      mr: 'B.Tech (Agri Engg), Vasantdada Sugar Institute (VSI) प्रशिक्षित',
      hi: 'बी.टेक (कृषि अभियांत्रिकी), वसंतदादा शुगर इंस्टीट्यूट (VSI) प्रशिक्षित',
      en: 'B.Tech (Agri Engg), Vasantdada Sugar Institute (VSI) Certified'
    },
    institutionOrKVK: {
      mr: 'वसंतदादा शुगर इन्स्टिट्यूट (VSI) व सह्याद्री ॲग्रो फाऊंडेशन',
      hi: 'वसंतदादा शुगर इंस्टीट्यूट (VSI) संबद्ध',
      en: 'Vasantdada Sugar Institute (VSI) & Sahyadri Agri Extension'
    },
    rating: 4.85,
    totalReviews: 115,
    totalConsultations: 520,
    verifiedGovtOrKVK: true,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    phone: '+91 97654 32109',
    email: 'vilas.gaikwad@vsi.edu',
    availableFor: ['text', 'voice', 'field_visit'],
    availabilityStatus: 'busy',
    bio: {
      mr: 'एकर १०० टन ऊस उत्पादन तंत्रज्ञान, हुमणी कीड नियंत्रण, ठिबकद्वारे खत व्यवस्थापन आणि आंतरपीक पद्धतीमध्ये शेतकऱ्यांचे मार्गदर्शक.',
      hi: 'गन्ने की उच्च पैदावार (100 टन प्रति एकड़), सफेद लट नियंत्रण और ड्रिप फर्टिगेशन में 20 साल का अनुभव।',
      en: '20+ years guiding farmers on 100-ton sugarcane yield protocols, White Grub (Humani) biological control, and subsurface drip irrigation.'
    },
    consultationFee: 0,
    badges: ['VSI ऊस तज्ज्ञ', '१०० टन ऊस तंत्रज्ञान']
  },
  {
    id: 'exp-5',
    name: 'डॉ. प्रज्ञा सुरेश देशमुख (Dr. Pragya S. Deshmukh)',
    title: {
      mr: 'कपाशी, सोयाबीन व कडधान्य रोग तज्ज्ञ',
      hi: 'कपास, सोयाबीन एवं दलहन रोग विशेषज्ञ',
      en: 'Cotton, Soybean & Pulses Agronomist'
    },
    specializations: ['crop_protection', 'plant_pathology', 'organic_farming'],
    district: 'अमरावती (Amravati)',
    taluka: 'अचलपूर (Achalpur)',
    state: 'महाराष्ट्र (Maharashtra)',
    languages: ['mr', 'hi', 'en'],
    experienceYears: 12,
    qualification: {
      mr: 'Ph.D. (कृषी विद्या, डॉ. PDKV अकोला)',
      hi: 'पीएच.डी (सस्य विज्ञान, डॉ. पीडीकेवी अकोला)',
      en: 'Ph.D. (Agronomy, Dr. PDKV Akola)'
    },
    institutionOrKVK: {
      mr: 'डॉ. पंजाबराव देशमुख कृषी विद्यापीठ (PDKV) विस्तार केंद्र',
      hi: 'डॉ. पंजाबराव देशमुख कृषि विद्यापीठ (PDKV) विस्तार केंद्र',
      en: 'Dr. Panjabrao Deshmukh Krishi Vidyapeeth (PDKV) Extension Centre'
    },
    rating: 4.75,
    totalReviews: 85,
    totalConsultations: 390,
    verifiedGovtOrKVK: true,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    phone: '+91 93700 65432',
    email: 'dr.pragya@pdkv.ac.in',
    availableFor: ['text', 'voice'],
    availabilityStatus: 'available',
    bio: {
      mr: 'विदर्भातील कपाशीवरील गुलाबी बोंडअळी, सोयाबीनवरील पिवळा मोझॅक व चक्री भुंगा, तसेच तुरीवरील मर रोगावर अचूक उपाययोजना.',
      hi: 'कपास में गुलाबी सुंडी, सोयाबीन में पीला मोज़ेक और गर्डल बीटल नियंत्रण में विशेषज्ञ।',
      en: 'Expertise in Vidarbha dryland farming, Pink Bollworm management in cotton, Yellow Mosaic control in Soybean, and Tur Wilt management.'
    },
    consultationFee: 0,
    badges: ['PDKV कृषी शास्त्रज्ञ', 'कपाशी/सोयाबीन मित्र']
  },
  {
    id: 'exp-6',
    name: 'श्री. गणेश तुकाराम शिंदे (Ganesh T. Shinde)',
    title: {
      mr: 'सेंद्रिय शेती व जैविक निविष्ठा मार्गदर्शक',
      hi: 'जैविक खेती एवं बायो-इनपुट विशेषज्ञ',
      en: 'Organic Farming & Bio-Inputs Master Trainer'
    },
    specializations: ['organic_farming', 'soil_nutrition', 'greenhouse_polyhouse'],
    district: 'अहमदनगर (Ahmednagar)',
    taluka: 'राहुरी (Rahuri)',
    state: 'महाराष्ट्र (Maharashtra)',
    languages: ['mr', 'hi', 'en'],
    experienceYears: 15,
    qualification: {
      mr: 'M.Sc. (सेंद्रिय कृषी), NPOP राष्ट्रीय प्रमाणित परीक्षक',
      hi: 'एम.एससी (जैविक कृषि), राष्ट्रीय जैविक प्रमाणक',
      en: 'M.Sc. (Organic Agriculture), NPOP Certified Auditor'
    },
    institutionOrKVK: {
      mr: 'महात्मा फुले कृषी विद्यापीठ (MPKV) सेंद्रिय कृषी संशोधन प्रकल्प',
      hi: 'महात्मा फुले कृषि विद्यापीठ (MPKV) जैविक अनुसंधान',
      en: 'Mahatma Phule Krishi Vidyapeeth (MPKV) Organic Research Project'
    },
    rating: 4.88,
    totalReviews: 104,
    totalConsultations: 470,
    verifiedGovtOrKVK: true,
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
    phone: '+91 99211 88776',
    email: 'ganesh.shinde@mpkv.org.in',
    availableFor: ['text', 'voice'],
    availabilityStatus: 'available',
    bio: {
      mr: 'जीवामृत, दशपर्णी अर्क, निंबोळी अर्क तयार करणे, सेंद्रिय प्रमाणीकरण (NPOP/PGS-India) आणि शून्य-बजेट नैसर्गिक शेती पद्धतीचे तज्ज्ञ.',
      hi: 'जीवामृत, दशपर्णी अर्क, जैविक खाद निर्माण और एनपीओपी जैविक प्रमाणन में मार्गदर्शक।',
      en: 'Specialist in organic certification protocols (PGS-India & NPOP), on-farm bio-formulations, and residue-free export farming.'
    },
    consultationFee: 0,
    badges: ['सेंद्रिय शेती तज्ज्ञ', 'शून्य विषमुक्त शेती']
  }
];

export const INITIAL_CONSULTATIONS: ConsultationRequest[] = [
  {
    id: 'cons-101',
    farmerId: 'usr-farmer-default',
    farmerName: 'ज्ञानेश्वर तुकाराम पाटील (Dnyaneshwar Patil)',
    farmerPhone: '+91 98234 56789',
    farmerDistrict: 'पुणे (Pune)',
    farmerVillage: 'उरुळी कांचन (Uruli Kanchan)',
    expertId: 'exp-1',
    expertName: 'डॉ. आनंद बबन सावंत (Dr. Anand Sawant)',
    cropName: 'कांदा (Onion)',
    subject: 'कांद्याच्या पातीवर जांभळे चट्टे आणि टोके पिवळी पडणे (Purple Blotch / Karpa)',
    issueCategory: 'पीक संरक्षण (Crop Protection)',
    initialQuery: 'नमस्कार डॉक्टर साहेब, माझ्या १.५ एकर रांगडा कांद्याच्या पानांवर जांभळे-तपकिरी रंगाचे चट्टे पडले आहेत आणि शेंडे जळाल्यासारखे वाळत आहेत. ढगाळ वातावरणामुळे हा प्रादुर्भाव वेगाने पसरतोय. काय फवारणी करावी?',
    initialImageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d691a4a58?w=500&auto=format&fit=crop&q=80',
    urgency: 'urgent',
    language: 'mr',
    status: 'resolved',
    createdAt: '2026-08-25T09:30:00.000Z',
    updatedAt: '2026-08-25T11:15:00.000Z',
    messages: [
      {
        id: 'msg-1',
        senderId: 'usr-farmer-default',
        senderName: 'ज्ञानेश्वर पाटील (शेतकरी)',
        senderRole: 'farmer',
        text: 'नमस्कार डॉक्टर साहेब, माझ्या कांद्यावर जांभळा करपा आला आहे. पानांची टोके वाळत आहेत. मी फोटो जोडला आहे. कृपया त्वरित फवारणी सुचवा.',
        imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d691a4a58?w=500&auto=format&fit=crop&q=80',
        timestamp: '2026-08-25T09:30:00.000Z'
      },
      {
        id: 'msg-2',
        senderId: 'exp-1',
        senderName: 'डॉ. आनंद सावंत (कृषी शास्त्रज्ञ)',
        senderRole: 'expert',
        text: 'नमस्कार ज्ञानेश्वरजी, फोटोवरून स्पष्ट दिसते की हा **जांभळा करपा (Purple Blotch - Alternaria porri)** आणि सोबत थ्रिप्स (फुलकिडे) चा दुहेरी प्रादुर्भाव आहे. पुढील २४ तासांत स्वच्छ सूर्यप्रकाशात खालील अधिकृत औषधोपचार करा.',
        prescription: {
          diagnosis: {
            mr: 'कांदा जांभळा करपा (Purple Blotch) आणि फुलकिडे (Thrips) प्रादुर्भाव',
            hi: 'प्याज में बैंगनी धब्बा (Purple Blotch) एवं थ्रिप्स का प्रकोप',
            en: 'Onion Purple Blotch (Alternaria porri) & Thrips Infestation'
          },
          recommendedSpraysOrInputs: [
            'कॅब्रिओ टॉप (Pyraclostrobin + Metiram) - २ ग्रॅम प्रति लिटर पाणी किंवा नॅटिव्हो (Tebuconazole + Trifloxystrobin) - ०.७ ग्रॅम/लिटर',
            'फुलकिड्यांसाठी: कराटे (Lambda Cyhalothrin 5% EC) - १ मिली प्रति लिटर पाणी',
            'स्टिकर / स्प्रेडर (Silicon Spreader) - ०.५ मिली प्रति लिटर (कांद्याच्या मेणासारख्या पानांवर औषध टिकण्यासाठी अनिवार्य)'
          ],
          dosageInstructions: {
            mr: '१५ लिटरच्या पंपासाठी: ३० ग्रॅम कॅब्रिओ टॉप + १५ मिली कराटे + ७.५ मिली स्टिकर एकत्र मिसळून सकाळी किंवा संध्याकाळी दाट फवारणी करावी.',
            hi: '15 लीटर पंप के लिए: 30 ग्राम कैब्रियो टॉप + 15 मिली कराटे + 7.5 मिली स्टिकर मिलाकर छिड़काव करें।',
            en: 'Per 15L spray tank: 30g Cabrio Top + 15ml Karate + 7.5ml Silicon Spreader. Spray during clear morning/evening hours.'
          },
          precautions: {
            mr: 'फवारणीच्या आधी जमिनीमध्ये हलका ओलावा असावा. रासायनिक औषध फवारताना तोंडाला मास्क वापरा. ८ दिवसांनी पुन्हा एकदा स्थिती तपासावी.',
            hi: 'दवा छिड़कते समय मास्क लगाएं। जमीन में नमी बनाए रखें। 8 दिन बाद पुनः स्थिति जांचें।',
            en: 'Ensure adequate soil moisture. Wear protective mask. Re-inspect plot after 8 days.'
          },
          followUpDays: 7
        },
        timestamp: '2026-08-25T10:15:00.000Z'
      },
      {
        id: 'msg-3',
        senderId: 'usr-farmer-default',
        senderName: 'ज्ञानेश्वर पाटील (शेतकरी)',
        senderRole: 'farmer',
        text: 'धन्यवाद डॉक्टर साहेब! मी आजच कॅब्रिओ टॉप आणि स्टिकर आणून संध्याकाळी फवारणी घेतो. खूप मोलाचा आणि वेळेवर सल्ला दिला.',
        timestamp: '2026-08-25T11:00:00.000Z'
      },
      {
        id: 'msg-4',
        senderId: 'exp-1',
        senderName: 'डॉ. आनंद सावंत (कृषी शास्त्रज्ञ)',
        senderRole: 'expert',
        text: 'उत्तम! फवारणीनंतर ४ दिवसांनी नवा कोंब कसा निघतोय ते नक्की सांगा. काही अडचण आल्यास पुन्हा इथेच मेसेज करा. शुभ शेती!',
        timestamp: '2026-08-25T11:15:00.000Z'
      }
    ],
    rating: {
      score: 5,
      feedback: 'डॉक्टरांनी अवघ्या ४५ मिनिटांत अचूक औषध व प्रमाणासह प्रिस्क्रिप्शन दिले. कांद्याचा करपा पूर्ण नियंत्रणात आला!',
      tags: ['अचूक उपाय', 'जलद उत्तर', 'सोप्या भाषेत समजावले', 'पिकाचे नुकसान वाचले'],
      ratedAt: '2026-08-25T14:20:00.000Z'
    }
  },
  {
    id: 'cons-102',
    farmerId: 'usr-farmer-default',
    farmerName: 'ज्ञानेश्वर तुकाराम पाटील',
    farmerPhone: '+91 98234 56789',
    farmerDistrict: 'पुणे (Pune)',
    expertId: 'exp-2',
    expertName: 'प्रा. सौ. सुवर्णा गजानन पाटील (Prof. Suvarna Patil)',
    cropName: 'सोयाबीन (Soybean)',
    subject: 'पाने पिवळी पडणे व सूक्ष्म अन्नद्रव्य कमतरता (Iron & Zinc Deficiency)',
    issueCategory: 'मृद व खत व्यवस्थापन (Soil & Nutrition)',
    initialQuery: 'मॅडम, सोयाबीन पेरणीला ३५ दिवस झाले आहेत, पण वरची नवीन पाने पिवळी पडत असून शिरा मात्र हिरव्या दिसत आहेत. खत कोणते द्यावे?',
    urgency: 'high',
    language: 'mr',
    status: 'in_progress',
    createdAt: '2026-08-26T03:10:00.000Z',
    updatedAt: '2026-08-26T04:20:00.000Z',
    messages: [
      {
        id: 'msg-201',
        senderId: 'usr-farmer-default',
        senderName: 'ज्ञानेश्वर पाटील',
        senderRole: 'farmer',
        text: 'मॅडम, सोयाबीनची नवीन पाने पिवळी पडत आहेत. चुनखडीयुक्त जमीन आहे. उपाय सांगा.',
        timestamp: '2026-08-26T03:10:00.000Z'
      },
      {
        id: 'msg-202',
        senderId: 'exp-2',
        senderName: 'प्रा. सुवर्णा पाटील (मृद शास्त्रज्ञ)',
        senderRole: 'expert',
        text: 'ज्ञानेश्वरजी, चुनखडीयुक्त जमिनीत लोह (Iron - Fe) आणि झिंक (Zinc) मुळांद्वारे शोषले जात नाही. याला **केवडा किंवा फेरस क्लोरोसिस** म्हणतात. जमिनीतून खत देण्याऐवजी पानांवरून फवारणी (Foliar Spray) करा.',
        prescription: {
          diagnosis: {
            mr: 'सोयाबीन मधील लोह (Iron) व झिंक कमतरता (Iron Chlorosis)',
            hi: 'सोयाबीन में आयरन व जिंक की कमी (आयरन क्लोरोसिस)',
            en: 'Iron (Fe) and Zinc deficiency in calcareous soil'
          },
          recommendedSpraysOrInputs: [
            'चिलेटेड फेरस (Chelated Iron - Fe EDTA 12%) - १.५ ग्रॅम प्रति लिटर पाणी',
            'चिलेटेड झिंक (Chelated Zinc - Zn EDTA 12%) - १ ग्रॅम प्रति लिटर पाणी',
            '१९:१९:१९ विद्राव्य खत - ५ ग्रॅम प्रति लिटर पाणी'
          ],
          dosageInstructions: {
            mr: '१५ लिटर पंपात २५ ग्रॅम चिलेटेड फेरस + १५ ग्रॅम चिलेटेड झिंक + ७५ ग्रॅम १९:१९:१९ मिसळून फवारावे.',
            hi: '15 लीटर पंप में 25g चिलेटेड आयरन + 15g चिलेटेड जिंक + 75g 19:19:19 मिलाकर छिड़कें।',
            en: '15L tank: 25g Fe-EDTA + 15g Zn-EDTA + 75g 19:19:19 NPK.'
          },
          precautions: {
            mr: 'दुपारच्या कडक उन्हात फवारू नका. सकाळी ९ वाजेपूर्वी किंवा संध्याकाळी ४ नंतर फवारावे.',
            hi: 'सुबह 9 बजे से पहले या शाम 4 बजे के बाद छिड़काव करें।',
            en: 'Apply during cool morning or evening hours for maximum leaf absorption.'
          },
          followUpDays: 5
        },
        timestamp: '2026-08-26T04:20:00.000Z'
      }
    ]
  }
];

export const INITIAL_REVIEWS: ExpertReview[] = [
  {
    id: 'rev-1',
    expertId: 'exp-1',
    farmerName: 'ज्ञानेश्वर पाटील',
    farmerDistrict: 'पुणे',
    rating: 5,
    comment: 'कांद्यावरील करपा आणि थ्रिप्ससाठी सरांनी सुचवलेली फवारणी खूपच गुणकारी ठरली. एकाच फवारणीत ८०% फरक पडला.',
    tags: ['अचूक उपाय', 'जलद प्रतिसाद', 'पिकाचे नुकसान वाचले'],
    date: '2026-08-25'
  },
  {
    id: 'rev-2',
    expertId: 'exp-1',
    farmerName: 'संजय तुकाराम जगताप',
    farmerDistrict: 'नाशिक',
    rating: 5,
    comment: 'द्राक्षांवरील डाऊनी मिल्ड्यूसाठी अतिशय शास्त्रीय व कमी खर्चात उपाय सांगितला. KVK चे तज्ज्ञ शेतकऱ्यांसाठी देवदूत आहेत.',
    tags: ['कमी खर्चात उपाय', 'सोप्या भाषेत समजावले'],
    date: '2026-08-22'
  },
  {
    id: 'rev-3',
    expertId: 'exp-3',
    farmerName: 'रमेश मारुती शिंदे',
    farmerDistrict: 'सोलापूर',
    rating: 5,
    comment: 'डाळिंबावरील तेल्या रोगाचे योग्य नियंत्रण आणि छाटणी तंत्र डॉक्टर साहेबांनी फोनवरूनही अतिशय बारकाईने समजावून सांगितले.',
    tags: ['डाळिंब तज्ज्ञ', 'अतिशय नम्र बोलणे', 'अचूक औषध'],
    date: '2026-08-20'
  },
  {
    id: 'rev-4',
    expertId: 'exp-4',
    farmerName: 'प्रकाश बाबुराव मोहिते',
    farmerDistrict: 'कोल्हापूर',
    rating: 5,
    comment: 'हुमणी कीड नियंत्रणासाठी जैविक मेटारायझियम कसे वापरावे हे सरांनी समजावले. रासायनिक विषारी औषधांचा खर्च वाचला.',
    tags: ['सेंद्रिय उपाय', 'खर्च बचत', 'ऊस मार्गदर्शक'],
    date: '2026-08-18'
  },
  {
    id: 'rev-5',
    expertId: 'exp-2',
    farmerName: 'बाळासाहेब जाधव',
    farmerDistrict: 'अहमदनगर',
    rating: 5,
    comment: 'माती परीक्षण अहवाल वाचून त्यांनी दिलेले खताचे शेड्युल पाळल्यामुळे उत्पादन २५% वाढले आणि खताचा खर्च कमी झाला.',
    tags: ['माती तज्ज्ञ', 'खत बचत'],
    date: '2026-08-15'
  }
];
