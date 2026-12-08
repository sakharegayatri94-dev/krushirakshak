export interface AgriProductRecord {
  productId: string;
  productName: {
    mr: string;
    hi: string;
    en: string;
  };
  brand: string;
  manufacturer: string;
  category: 'chemical_fertilizer' | 'water_soluble_fertilizer' | 'organic_fertilizer' | 'insecticide' | 'fungicide' | 'bio_pesticide' | 'micronutrient' | 'growth_regulator';
  npkOrActiveIngredient: string;
  chemicalFormulaOrGrade?: string;
  suitableCrops: string[];
  purpose: {
    mr: string;
    hi: string;
    en: string;
  };
  howItWorks: {
    mr: string;
    hi: string;
    en: string;
  };
  mainBenefits: {
    mr: string[];
    hi: string[];
    en: string[];
  };
  possibleLimitations: {
    mr: string[];
    hi: string[];
    en: string[];
  };
  generalUsageInfo: {
    mr: string;
    hi: string;
    en: string;
  };
  recommendedDosage: {
    mr: string;
    hi: string;
    en: string;
  };
  applicationMethod: {
    mr: string;
    hi: string;
    en: string;
  };
  safetyPrecautions: {
    mr: string[];
    hi: string[];
    en: string[];
  };
  storageInstructions: {
    mr: string;
    hi: string;
    en: string;
  };
  incompatibleMixings: {
    mr: string[];
    hi: string[];
    en: string[];
  };
  verificationStatus: 'verified' | 'unverified';
  source: string;
  lastUpdated: string;
}

export const VERIFIED_AGRI_PRODUCTS: AgriProductRecord[] = [
  {
    productId: 'prod-urea-46',
    productName: {
      mr: 'युरिया ४६% नायट्रोजन (Urea 46% N)',
      hi: 'यूरिया 46% नाइट्रोजन (Urea 46% N)',
      en: 'Urea (46% Nitrogen Prilled Fertilizer)'
    },
    brand: 'इफको / आरसीएफ (IFFCO / RCF / KRIBHCO)',
    manufacturer: 'Rashtriya Chemicals and Fertilizers Ltd. / IFFCO',
    category: 'chemical_fertilizer',
    npkOrActiveIngredient: 'Nitrogen (N) 46.0% Total',
    chemicalFormulaOrGrade: 'CO(NH2)2 - Grade 46-0-0',
    suitableCrops: ['कांदा (Onion)', 'ऊस (Sugarcane)', 'सोयाबीन (Soybean)', 'गहू (Wheat)', 'भात (Paddy)', 'कापूस (Cotton)', 'मका (Maize)'],
    purpose: {
      mr: 'पिकाच्या सुरुवातीच्या शाकीय वाढीसाठी, फुटवे फुटण्यासाठी आणि पानांमध्ये हरितद्रव्य (Chlorophyll) तयार होण्यासाठी मुख्य नत्र खत.',
      hi: 'फसल की वानस्पतिक वृद्धि, कल्ले फूटने और पत्तियों में हरापन (क्लोरोफिल) बढ़ाने के लिए प्रमुख नाइट्रोजन उर्वरक।',
      en: 'Primary nitrogen source for vegetative vigor, tillering, and active chlorophyll synthesis.'
    },
    howItWorks: {
      mr: 'जमिनीत टाकल्यानंतर युरियेज एन्झाइमद्वारे अमोनियम आणि नंतर नायट्रेट स्वरूपात रूपांतरित होऊन मुळांद्वारे शोषले जाते.',
      hi: 'मिट्टी में यूरेज एंजाइम द्वारा अमोनियम और फिर नाइट्रेट में बदलकर जड़ों द्वारा अवशोषित होता है।',
      en: 'Hydrolyzed in soil into ammoniacal and nitrate forms, readily absorbed by root systems.'
    },
    mainBenefits: {
      mr: ['पिकांची जलद व जोमदार वाढ होते', 'पाने गडद हिरवीगार होतात', 'फुटव्यांची संख्या वाढते', 'उत्पादनात लक्षणीय वाढ'],
      hi: ['फसलों की तीव्र वानस्पतिक वृद्धि', 'पत्तियां गहरी हरी होती हैं', 'कल्लों की संख्या में वृद्धि'],
      en: ['Accelerates fast vegetative shoot growth', 'Improves leaf chlorophyll content', 'Increases tillering and leafy biomass']
    },
    possibleLimitations: {
      mr: ['अतिवापरामुळे पीक लोळण्याची (Lodging) भीती असते', 'रसशोषक किडींचा व बुरशीचा प्रादुर्भाव वाढतो', 'उघड्यावर टाकल्यास नत्र हवेत उडून जाते'],
      hi: ['अधिक प्रयोग से फसल गिरने का डर रहता है', 'कीट व फफूंद का प्रकोप बढ़ता है'],
      en: ['Excess application causes plant lodging and succulent tissue susceptible to sucking pests', 'Volatilization loss if applied on dry surface']
    },
    generalUsageInfo: {
      mr: 'नेहमी जमिनीत ओल असताना आणि मातीआड (split dose) करून द्यावे. फवारणीसाठी केवळ २% (२० ग्रॅम/लिटर) विद्राव्य ग्रेड वापरावी.',
      hi: 'हमेशा मिट्टी में नमी होने पर और टुकड़ों में (Split doses) दें। छिड़काव हेतु केवल 2% घोल प्रयोग करें।',
      en: 'Apply in split doses during active growth in moist soil. For foliar spray, limit to maximum 1.5-2% concentration.'
    },
    recommendedDosage: {
      mr: 'बेसल डोस व टॉप ड्रेसिंग: ५० ते १०० किलो प्रति एकर (पिकानुसार टप्प्याटप्प्याने). फवारणी: १५ लिटर पंपासाठी १५० ते २०० ग्रॅम.',
      hi: 'मिट्टी में: 50-100 किग्रा प्रति एकड़ (फसल अनुसार)। छिड़काव: 150-200 ग्राम प्रति 15 लीटर पंप।',
      en: 'Basal/Top dress: 50-100 kg/acre depending on crop schedule. Foliar: 150-200 g per 15L sprayer.'
    },
    applicationMethod: {
      mr: 'जमिनीत रिंग पद्धतीने किंवा चाढ्याने पेरून देणे; पाणी देण्यापूर्वी मातीआड करणे.',
      hi: 'जड़ों के पास मिट्टी में मिलाकर तुरंत हल्की सिंचाई करें।',
      en: 'Soil incorporation near root zone followed by irrigation; band placement.'
    },
    safetyPrecautions: {
      mr: ['कोरड्या जागेत पोती ठेवावीत', 'पावसात किंवा कडक उन्हात उघड्यावर फेकू नये', 'हाताला जखम असल्यास हातमोजे वापरावेत'],
      hi: ['सूखे स्थान पर रखें', 'हवादार कमरे में भंडारित करें', 'हाथों में दस्ताने पहनें'],
      en: ['Store in dry moisture-proof location', 'Wear protective gloves during broadcast']
    },
    storageInstructions: {
      mr: 'थेट जमिनीवर न ठेवता लाकडी फळीवर (Pallet) ठेवावे; आर्द्रतेपासून दूर ठेवावे.',
      hi: 'सीलन रहित सूखे गोदाम में लकड़ी के तख्तों पर रखें।',
      en: 'Keep on raised wooden pallets in a cool dry ventilated warehouse.'
    },
    incompatibleMixings: {
      mr: ['कधीही कळीचा चुना किंवा अल्कलाईन पदार्थांसोबत एकत्र करू नये (अमोनिया वायू तयार होऊन नत्र नष्ट होते)', 'कॅल्शियम नायट्रेटसोबत एकत्र साठवू नये (खत ओलसर होऊन गोळे बनतात)'],
      hi: ['चूने या क्षारीय पदार्थों के साथ न मिलाएं', 'कैल्शियम नाइट्रेट के साथ खुला न छोड़ें'],
      en: ['Do not mix with unslaked lime or alkaline materials', 'Avoid pre-mixing with Calcium Nitrate in bulk']
    },
    verificationStatus: 'verified',
    source: 'Fertilizer Control Order (FCO) Govt of India & RCF Technical Manual',
    lastUpdated: '2026-08-15'
  },
  {
    productId: 'prod-dap-1846',
    productName: {
      mr: 'डीएपी १८:४६:० (Di-Ammonium Phosphate)',
      hi: 'डीएपी 18:46:0 (DAP Di-Ammonium Phosphate)',
      en: 'DAP 18:46:0 (Di-Ammonium Phosphate)'
    },
    brand: 'इफको / महाधन / कोरोमंडेल (IFFCO / Mahadhan / Coromandel)',
    manufacturer: 'Indian Farmers Fertiliser Cooperative (IFFCO) / Deepak Fertilisers',
    category: 'chemical_fertilizer',
    npkOrActiveIngredient: 'Nitrogen (N) 18.0%, Phosphorus (P2O5) 46.0%',
    chemicalFormulaOrGrade: '(NH4)2HPO4 - Grade 18-46-0',
    suitableCrops: ['कांदा', 'सोयाबीन', 'हरभरा (Gram)', 'गहू', 'कापूस', 'मका', 'ऊस', 'टोमॅटो'],
    purpose: {
      mr: 'मुळांचा मजबूत विकास, फांद्यांची निर्मिती, लवकर फुलोरा येणे आणि दाणे भरण्यासाठी आवश्यक स्फुरदयुक्त खत.',
      hi: 'जड़ों के मजबूत विकास, पौधों के जमाव, फूल और दाने भरने के लिए मुख्य फास्फेटिक उर्वरक।',
      en: 'Root architecture development, early vegetative establishment, flowering, and seed development.'
    },
    howItWorks: {
      mr: 'पाण्यात विरघळून स्फुरद (Phosphate ions) मुळांच्या सानिध्यात स्थिर राहून सुरुवातीच्या काळात मुळांना ऊर्जा (ATP) पुरवतो.',
      hi: 'फास्फेट आयन जड़ों के पास स्थिर होकर पौधे को प्रारंभिक ऊर्जा प्रदान करते हैं।',
      en: 'Releases water-soluble phosphate and ammoniacal nitrogen directly adjacent to developing seedlings.'
    },
    mainBenefits: {
      mr: ['मुळांचे जाळे खोलवर पसरते', 'रोप सशक्त होते व प्रतिकूल हवामानास दाद देते', 'पिकाची रोगप्रतिकारशक्ती वाढते'],
      hi: ['जड़ों का जाल तेजी से फैलता है', 'पौधे मजबूत बनते हैं', 'रोग प्रतिरोधक क्षमता बढ़ती है'],
      en: ['Stimulates vigorous root system', 'Enhances early crop establishment and stress tolerance']
    },
    possibleLimitations: {
      mr: ['जमिनीत जास्त फिरत नसल्यामुळे मुळांच्या जवळ न दिल्यास खत वाया जाते', 'फवारणीसाठी वापरू नये'],
      hi: ['जड़ों के पास गहराई में देना जरूरी है', 'छिड़काव के लिए उपयुक्त नहीं है'],
      en: ['Immobile in soil; must be placed in root zone. Not suitable for foliar spraying']
    },
    generalUsageInfo: {
      mr: 'पेरणीच्या वेळी किंवा लागवडीच्या वेळी बेसल डोस म्हणून बियाण्याखाली ५ सेमी अंतरावर द्यावे.',
      hi: 'बुवाई/रोपाई के समय बीज के 5 सेमी नीचे बेसल डोज के रूप में दें।',
      en: 'Apply as basal application at sowing time placed 5 cm below seed depth.'
    },
    recommendedDosage: {
      mr: '५० किलो प्रति एकर (लागवडीच्या वेळी).',
      hi: '50 किग्रा प्रति एकड़ (बुवाई के समय)।',
      en: '50 kg per acre as basal soil application.'
    },
    applicationMethod: {
      mr: 'चाढ्याने किंवा नांगराच्या तासात मुळांच्या जवळ पेरून देणे.',
      hi: 'सीड ड्रिल या हल के पीछे गहराई में डालें।',
      en: 'Drilling or deep placement in soil furrow.'
    },
    safetyPrecautions: {
      mr: ['कोरड्या जागेत साठवावे', 'धुळीपासून डोळ्यांचे संरक्षण करावे'],
      hi: ['सूखे स्थान पर रखें', 'आंखों को धूल से बचाएं'],
      en: ['Store in dry conditions', 'Avoid inhalation of dust during handling']
    },
    storageInstructions: {
      mr: 'दमट हवेपासून दूर सिमेंटच्या कोरड्या गोदामात ठेवावे.',
      hi: 'सूखे व हवादार कमरे में रखें।',
      en: 'Store indoors away from humidity.'
    },
    incompatibleMixings: {
      mr: ['झिंक सल्फेट (Zinc Sulphate) सोबत कधीही एकत्र मिसळू नये! (अद्राव्य झिंक फॉस्फेट तयार होऊन दोन्ही खते निकामी होतात)'],
      hi: ['जिंक सल्फेट के साथ कभी न मिलाएं! (दोनों तत्व अघुलनशील हो जाते हैं)'],
      en: ['NEVER mix with Zinc Sulphate directly (forms insoluble Zinc Phosphate, rendering both nutrients unavailable)']
    },
    verificationStatus: 'verified',
    source: 'Fertilizer Control Order (FCO) & ICAR Agronomy Guidelines',
    lastUpdated: '2026-08-15'
  },
  {
    productId: 'prod-wsf-191919',
    productName: {
      mr: 'एनपीके १९:१९:१९ १००% विद्राव्य खत (NPK 19:19:19 100% Water Soluble)',
      hi: 'एनपीके 19:19:19 शत-प्रतिशत घुलनशील उर्वरक (NPK 19:19:19 WSF)',
      en: 'NPK 19:19:19 100% Water Soluble Foliar & Drip Fertilizer'
    },
    brand: 'महाधन / इफको / कोरोमंडेल (Mahadhan / IFFCO / Coromandel)',
    manufacturer: 'Deepak Fertilisers and Petrochemicals Corp Ltd / IFFCO',
    category: 'water_soluble_fertilizer',
    npkOrActiveIngredient: 'Total Nitrogen 19%, Total Phosphate 19%, Water Soluble Potash 19%',
    chemicalFormulaOrGrade: 'Grade 19:19:19 (Balanced Starter Grade)',
    suitableCrops: ['कांदा', 'टोमॅटो', 'मिरची', 'वांगी', 'द्राक्षे', 'डाळिंब', 'सोयाबीन', 'कपाशी', 'ऊस'],
    purpose: {
      mr: 'लागवडीनंतर पिकाच्या सुरुवातीच्या १५ ते ४० दिवसांत सर्वांगीण संतुलित वाढीसाठी (पाने, मुळे व खोड).',
      hi: 'फसल के शुरुआती 15-40 दिनों में सर्वांगीण संतुलित विकास (पत्ते, तना और जड़ें) के लिए।',
      en: 'Balanced vegetative starter nutrition supporting simultaneous root, foliage, and stem development.'
    },
    howItWorks: {
      mr: 'पाण्यात १००% विरघळल्यामुळे ठिबक किंवा फवारणीद्वारे पानांमधील पेशींमध्ये थेट जलद शोषले जाते.',
      hi: 'पानी में 100% घुलनशील होने से ड्रिप या छिड़काव द्वारा पौधों को तुरंत उपलब्ध होता है।',
      en: 'Complete water solubility facilitates rapid cuticular penetration and cellular uptake via foliar or fertigation.'
    },
    mainBenefits: {
      mr: ['संतुलित वाढ होते', 'पिकाचा पिवळेपणा दूर होतो', 'ठिबक ड्रिपर्स चोक होत नाहीत'],
      hi: ['संतुलित विकास होता है', 'पीलापन दूर होता है', 'ड्रिप नोजल चोक नहीं होते'],
      en: ['Ensures balanced initial shoot-to-root ratio', 'Rapidly cures generalized nutrient chlorosis', 'Zero residue dripping']
    },
    possibleLimitations: {
      mr: ['फळ धारणेच्या अंतिम टप्प्यात जास्त दिल्यास शाकीय वाढ जास्त होते'],
      hi: ['फूल व फल के अंतिम समय अधिक देने से पत्ते ज्यादा बढ़ते हैं'],
      en: ['Excess application during fruiting stage may prolong vegetative growth excessively']
    },
    generalUsageInfo: {
      mr: 'फवारणी: ५ ग्रॅम प्रति लिटर पाणी (१५ लिटर पंपासाठी ७५ ग्रॅम). ठिबक सिंचन: २ ते ३ किलो प्रति एकर दर आठवड्याला.',
      hi: 'छिड़काव: 5 ग्राम प्रति लीटर (75 ग्राम प्रति 15 लीटर पंप)। ड्रिप: 2-3 किग्रा प्रति एकड़।',
      en: 'Foliar spray: 5 g/L water (75 g per 15L sprayer). Fertigation/Drip: 2-3 kg/acre weekly.'
    },
    recommendedDosage: {
      mr: 'फवारणी: ७५ ते १०० ग्रॅम प्रति १५ लिटर पंप. ठिबक: २.५ ते ५ किलो प्रति एकर.',
      hi: 'छिड़काव: 75-100 ग्राम प्रति 15L पंप। ड्रिप: 2.5-5 किग्रा/एकड़।',
      en: 'Foliar: 75-100 g per 15-liter pump. Drip: 2.5-5.0 kg per acre.'
    },
    applicationMethod: {
      mr: 'सकाळी किंवा संध्याकाळी पानांच्या दोन्ही बाजूंवर फवारणी करावी किंवा ठिबक खत टाकीतून सोडावे.',
      hi: 'सुबह या शाम पत्तियों पर स्प्रे करें या ड्रिप फर्टिगेशन से दें।',
      en: 'Foliar spray during cool hours or fertigation through venturi injector.'
    },
    safetyPrecautions: {
      mr: ['कडक उन्हात फवारणी करू नये (पाने करपू शकतात)', 'स्वच्छ पाण्यात विरघळवावे'],
      hi: ['कड़क धूप में छिड़काव न करें', 'साफ पानी में घोलें'],
      en: ['Do not spray under scorching midday sun to prevent leaf scorching', 'Dissolve in clean water']
    },
    storageInstructions: {
      mr: 'हवाबंद पिशवीत ठेवावे; ओलावा लागू देऊ नये कारण खत हवेतील ओलावा शोषून घेते.',
      hi: 'हवाबंद बैग में रखें, नमी से बचाएं।',
      en: 'Store in airtight sealed bags in a dry place.'
    },
    incompatibleMixings: {
      mr: ['कॅल्शियम नायट्रेटसोबत (Calcium Nitrate) एकत्र करू नये (फॉस्फेट गाळ बसतो). दोन्ही खतांमध्ये ३ दिवसांचे अंतर ठेवावे.'],
      hi: ['कैल्शियम नाइट्रेट के साथ न मिलाएं (अवक्षेप बन जाता है)।'],
      en: ['Do not mix with Calcium Nitrate in the same tank (forms insoluble Calcium Phosphate precipitate).']
    },
    verificationStatus: 'verified',
    source: 'ICAR-Water Soluble Fertilizer Guidelines & Mahadhan Technical Bulletin',
    lastUpdated: '2026-08-15'
  },
  {
    productId: 'prod-coragen-185',
    productName: {
      mr: 'कोराजन / क्लोराँट्रानिलीप्रोल १८.५% SC (Coragen Chlorantraniliprole)',
      hi: 'कोराजन / क्लोरेंट्रानिलिप्रोल 18.5% SC (Coragen)',
      en: 'Coragen (Chlorantraniliprole 18.5% SC Insecticide)'
    },
    brand: 'FMC इंडिया (FMC India)',
    manufacturer: 'FMC India Pvt. Ltd. (Rynaxypyr Active)',
    category: 'insecticide',
    npkOrActiveIngredient: 'Chlorantraniliprole 18.5% w/w SC',
    chemicalFormulaOrGrade: 'Anthranilic Diamide Insecticide',
    suitableCrops: ['कांदा (Onion Thrips & Caterpillars)', 'सोयाबीन (Spodoptera / Semilooper)', 'ऊस (खोडकिडा व शेंडाकिडा)', 'मका (लष्करी अळी / Fall Armyworm)', 'कपाशी (बोंडअळी)', 'टोमॅटो (फळपोखरणारी अळी)'],
    purpose: {
      mr: 'सर्व प्रकारच्या अळ्या, खोडकिडा, लष्करी अळी व बोंडअळीचे दीर्घकाळ (२१ दिवस) प्रभावी नियंत्रण.',
      hi: 'सभी प्रकार की इल्लियां, तना छेदक, फॉल आर्मीवर्म और फल छेदक का 21 दिनों तक प्रभावी नियंत्रण।',
      en: 'Broad-spectrum anthranilic diamide for sustained control of lepidopteran borers and caterpillars.'
    },
    howItWorks: {
      mr: 'किडींच्या रायानोडाइन रिसेप्टर्सवर कार्य करून स्नायू पक्षाघात करतो; अळी खाणे त्वरित थांबवून नष्ट होते.',
      hi: 'कीटों के रिसेप्टर्स को सक्रिय कर मांसपेशियों में पक्षाघात करता है; इल्ली तुरंत खाना बंद कर देती है।',
      en: 'Activates ryanodine receptors causing muscle contraction paralysis; stops larval feeding within hours.'
    },
    mainBenefits: {
      mr: ['एकदा फवारणी केल्यावर १५ ते २१ दिवस संरक्षण', 'पावसाने धुतले जात नाही (Rainfast in 2 hours)', 'मित्रकिडींवर (मधमाशा, लेडीबर्ड) कमी हानिकारक'],
      hi: ['15-21 दिन तक लंबा असर', '2 घंटे में वर्षा प्रतिरोधी', 'मित्र कीटों के लिए सुरक्षित'],
      en: ['Long-lasting protection (15-21 days)', 'Rainfast within 2 hours', 'Favorable safety profile for beneficial insects']
    },
    possibleLimitations: {
      mr: ['रसशोषक किडींवर (उदा. मावा/तुडतुडे) कार्य करत नाही; केवळ अळ्यांवर कार्य करते'],
      hi: ['रस चूसक कीटों (माहू/थ्रिप्स) पर काम नहीं करता; केवल इल्लियों पर प्रभावी'],
      en: ['Targeted specifically at lepidopteran caterpillars; does not control sap-sucking insects like aphids']
    },
    generalUsageInfo: {
      mr: 'अळीचा प्रादुर्भाव सुरुवातीच्या अवस्थेत (ईंडी किंवा लहान अळी) असताना फवारल्यास सर्वोत्तम निकाल मिळतो.',
      hi: 'इल्लियों की प्रारंभिक अवस्था में छिड़काव करने पर सर्वोत्तम परिणाम मिलते हैं।',
      en: 'Apply at egg-hatching or early instar larval emergence for maximum efficacy.'
    },
    recommendedDosage: {
      mr: 'फवारणी: ६० मिली प्रति एकर (१५ लिटर पंपासाठी ६ मिली + स्टिकर). उसासाठी ड्रेंचिंग: १५० मिली प्रति एकर.',
      hi: 'छिड़काव: 60 मिली प्रति एकड़ (6 मिली प्रति 15 लीटर पंप)। गन्ने में ड्रेंचिंग: 150 मिली/एकड़।',
      en: 'Foliar spray: 60 ml per acre (6 ml per 15L knapsack sprayer). Sugarcane drench: 150 ml/acre.'
    },
    applicationMethod: {
      mr: 'हाय-व्हॉल्यूम पंपाने पिकावर संपूर्ण कव्हरेज देऊन फवारणी करावी.',
      hi: 'पूरी फसल को अच्छी तरह भिगोते हुए स्प्रे करें।',
      en: 'Foliar knapsack spray ensuring uniform coverage across upper and lower canopy.'
    },
    safetyPrecautions: {
      mr: ['फवारणी करताना मास्क, चष्मा व हातमोजे वापरा', 'फवारणीनंतर २४ तास शेतात प्रवेश करू नये', 'रिकामी बाटली जमिनीत नष्ट करावी'],
      hi: ['मास्क व दस्ताने जरूर पहनें', 'छिड़काव के बाद 24 घंटे खेत में न जाएं'],
      en: ['Always wear standard PPE (respiratory mask, gloves, goggles)', 'Re-entry interval: 24 hours']
    },
    storageInstructions: {
      mr: 'मुलांच्या व खाद्यान्नाच्या संपर्कापासून दूर मूळ पॅकिंगमध्ये कुलूपबंद ठेवावे.',
      hi: 'बच्चों की पहुंच से दूर बंद अलमारी में रखें।',
      en: 'Store strictly in original container away from food, animal feeds, and children.'
    },
    incompatibleMixings: {
      mr: ['जास्त अल्कलाईन बोर्डो मिश्रण (Bordeaux mixture) सोबत एकत्र मिसळू नये.'],
      hi: ['बोर्डो मिश्रण जैसे अत्यधिक क्षारीय घोल के साथ न मिलाएं।'],
      en: ['Avoid mixing with strongly alkaline sprays or Bordeaux mixtures.']
    },
    verificationStatus: 'verified',
    source: 'Central Insecticides Board & Registration Committee (CIBRC) Govt of India',
    lastUpdated: '2026-08-15'
  },
  {
    productId: 'prod-mancozeb-75',
    productName: {
      mr: 'मॅन्कोझेब ७५% WP बुरशीनाशक (Mancozeb 75% WP - Dithane M-45 / Indofil)',
      hi: 'मैंकोजेब 75% WP कवकनाशी (Mancozeb 75% WP - Dithane M-45)',
      en: 'Mancozeb 75% WP Broad-Spectrum Contact Fungicide (Dithane M-45)'
    },
    brand: 'इंडोफिल / बायर / टाटा (Indofil M-45 / Bayer / Rallis Tata)',
    manufacturer: 'Indofil Industries Ltd / UPL',
    category: 'fungicide',
    npkOrActiveIngredient: 'Mancozeb 75% w/w WP (Zinc & Manganese Ethylenebisdithiocarbamate)',
    chemicalFormulaOrGrade: 'Dithiocarbamate Fungicide (Multisite Contact)',
    suitableCrops: ['कांदा (जांभळा करपा - Purple Blotch)', 'सोयाबीन (तांबेरा व करपा)', 'टोमॅटो (अगेती व पिछेती करपा - Early/Late Blight)', 'बटाटा', 'द्राक्षे (डाऊनी मिल्ड्यू)', 'मिरची'],
    purpose: {
      mr: 'पानावरील करपा, डाग, भुरी, तांबेरा व डाऊनी मिल्ड्यू यांसारख्या बुरशीजन्य रोगांचे प्रतिबंधात्मक नियंत्रण.',
      hi: 'पत्तियों पर धब्बे, झुलसा, रतुआ और डाउनी मिल्ड्यू फफूंद जनित रोगों की रोकथाम हेतु।',
      en: 'Preventive contact control against fungal blights, purple blotch, downy mildew, and leaf spots.'
    },
    howItWorks: {
      mr: 'पानावर सुरक्षा कवच तयार करतो आणि बुरशीच्या बिजाणूंची उगवण व एन्झाइम प्रक्रिया रोखतो (Multi-site action).',
      hi: 'पत्तियों पर सुरक्षा परत बनाकर फफूंद के बीजाणुओं को अंकुरित होने से रोकता है।',
      en: 'Forms protective chemical film disrupting multiple biochemical pathways in fungal spore germination.'
    },
    mainBenefits: {
      mr: ['बुरशीमध्ये प्रतिकारक्षमता (Resistance) निर्माण होत नाही', 'पिकाला जस्त (Zinc) व मँगनीज पोषण मिळते', 'किफायतशीर व विश्वासू'],
      hi: ['फफूंद में प्रतिरोधक क्षमता विकसित नहीं होती', 'जिंक व मैंगनीज पोषण भी मिलता है'],
      en: ['Multi-site contact activity prevents fungal resistance', 'Provides secondary micronutrients (Zinc & Manganese)']
    },
    possibleLimitations: {
      mr: ['रोग जास्त पसरल्यानंतर आंतरप्रवाही (Systemic) बुरशीनाशकाची (उदा. टेब्युकोनॅझोल/अझॉक्सीस्ट्रॉबिन) जोड द्यावी लागते'],
      hi: ['रोग बहुत फैलने के बाद अंतःप्रवाही दवा के साथ मिलाकर देना चाहिए'],
      en: ['Protective contact action only; does not cure internal fungal mycelium without systemic partner']
    },
    generalUsageInfo: {
      mr: 'रोग दिसण्यापूर्वी किंवा सुरुवातीची लक्षणे दिसताच चांगल्या स्टिकरसह फवारणी करावी.',
      hi: 'रोग के प्रारंभिक लक्षण दिखते ही स्टीकर के साथ मिलाकर छिड़काव करें।',
      en: 'Apply preventively or at first sight of symptoms mixed with an agricultural sticker/spreader.'
    },
    recommendedDosage: {
      mr: 'फवारणी: ३० ते ३५ ग्रॅम प्रति १५ लिटर पंप (२ ते २.५ ग्रॅम प्रति लिटर पाणी).',
      hi: 'छिड़काव: 30-35 ग्राम प्रति 15 लीटर पंप (2-2.5 ग्राम प्रति लीटर)।',
      en: 'Foliar spray: 30-35 g per 15-liter knapsack sprayer (2.0-2.5 g/L).'
    },
    applicationMethod: {
      mr: 'पानांच्या वरील व खालील दोन्ही बाजू ओल्या होतील अशा रीतीने फवारावे.',
      hi: 'पत्तियों के ऊपर व नीचे दोनों तरफ समान रूप से स्प्रे करें।',
      en: 'Thorough foliar spray wetting both upper and lower leaf lamina.'
    },
    safetyPrecautions: {
      mr: ['फवारणी करताना तोंडावर मास्क घाला', 'डोळ्यांचा संपर्क टाळा'],
      hi: ['मास्क पहनकर स्प्रे करें', 'आंखों के संपर्क से बचाएं'],
      en: ['Wear face mask and protective eye goggles during mixing and application']
    },
    storageInstructions: {
      mr: 'पॅकेट उघडे राहिल्यास ओलाव्यामुळे खडे होतात, हवाबंद डब्यात ठेवावे.',
      hi: 'नमी से बचाकर सूखे डिब्बे में रखें।',
      en: 'Keep in dry sealed containers to avoid lumping.'
    },
    incompatibleMixings: {
      mr: ['कधीही कळीचा चुना किंवा अति आम्ल पदार्थांसोबत मिसळू नये.'],
      hi: ['चूने या अम्लीय घोल के साथ न मिलाएं।'],
      en: ['Do not mix with lime sulfur or highly alkaline compounds.']
    },
    verificationStatus: 'verified',
    source: 'CIBRC Registered List of Fungicides & MPKV Rahuri Spray Schedule',
    lastUpdated: '2026-08-15'
  },
  {
    productId: 'prod-neem-oil-10000',
    productName: {
      mr: 'निंबोळी अर्क / निंबोळी तेल १०००० PPM (Neem Oil 10000 PPM Azadirachtin)',
      hi: 'नीम तेल 10000 PPM (Neem Oil 10000 PPM Azadirachtin)',
      en: 'Neem Oil 10,000 PPM (Azadirachtin 1% EC Bio-Insecticide)'
    },
    brand: 'इकोनीम / निमार्क / महाधन (Econeem / Nimbecidine)',
    manufacturer: 'EID Parry / T.Stanes / Multiplex',
    category: 'bio_pesticide',
    npkOrActiveIngredient: 'Azadirachtin 1.0% EC (10,000 PPM)',
    chemicalFormulaOrGrade: 'Natural Botanical Bio-Pesticide',
    suitableCrops: ['सर्व पिके: कांदा, सोयाबीन, भाजीपाला, फळबागा, डाळिंब, कपाशी'],
    purpose: {
      mr: 'सेंद्रिय व जैविक पद्धतीने रसशोषक किडी (थ्रिप्स, मावा, पांढरी माशी) व लहान अळ्यांचे नियंत्रण.',
      hi: 'जैविक पद्धति से रस चूसक कीटों (थ्रिप्स, माहू, सफेद मक्खी) और शुरुआती इल्लियों की रोकथाम।',
      en: 'Organic repellent, anti-feedant, and insect growth regulator for sucking pests and lepidoptera.'
    },
    howItWorks: {
      mr: 'अझाडिराक्टिनमुळे किडींना खाण्यास अटकाव होतो (Anti-feedant), त्यांची अंडी वांझ होतात व जीवनचक्र थांबते.',
      hi: 'कीटों को भूख हड़ताल पर लाता है, अंडों से बच्चे निकलने से रोकता है और जीवन चक्र बाधित करता है।',
      en: 'Anti-feedant, oviposition deterrent, and insect growth regulator disrupt molting cycles.'
    },
    mainBenefits: {
      mr: ['१००% सेंद्रिय व बिनविषारी', 'मित्रकीटक (मधमाश्या, लेडीबर्ड) सुरक्षित राहतात', 'पिकावर कसलेही रासायनिक अवशेष (Zero Residue) राहत नाहीत'],
      hi: ['100% जैविक व विषमुक्त', 'मित्र कीट सुरक्षित रहते हैं', 'फसल पर कोई हानिकारक अवशेष नहीं'],
      en: ['Certified organic with zero toxic chemical residue', 'Safe for pollinating honeybees and predators']
    },
    possibleLimitations: {
      mr: ['मोठ्या किडींवर झटपट नॉकडाऊन रिझल्ट मिळत नाही; प्रतिबंधात्मक फवारणी आवश्यक'],
      hi: ['बड़ी इल्लियों पर तुरंत असर नहीं होता; प्रारंभिक अवस्था में उपयोगी'],
      en: ['Slow acting compared to synthetic chemistry; requires preventive repeated sprays']
    },
    generalUsageInfo: {
      mr: 'रासायनिक औषधांसोबत किंवा स्वतंत्रपणे दर १५ दिवसांनी प्रतिबंधात्मक फवारणी करावी.',
      hi: 'हर 10-15 दिन में नियमित सुरक्षा हेतु स्प्रे करें।',
      en: 'Spray preventively every 10-15 days or tank-mix with compatible regular chemistries.'
    },
    recommendedDosage: {
      mr: 'फवारणी: २० ते ३० मिली प्रति १५ लिटर पंप (१.५ ते २ मिली प्रति लिटर पाणी).',
      hi: 'छिड़काव: 20-30 मिली प्रति 15 लीटर पंप।',
      en: 'Foliar spray: 20-30 ml per 15-liter knapsack sprayer.'
    },
    applicationMethod: {
      mr: 'सकाळी लवकर किंवा संध्याकाळी सूर्य मावळतीला फवारावे.',
      hi: 'सुबह या शाम के समय पौधों पर पूरा छिड़काव करें।',
      en: 'Foliar application during dawn or dusk.'
    },
    safetyPrecautions: {
      mr: ['नैसर्गिक असले तरी डोळ्यांत जाणार नाही याची काळजी घ्यावी'],
      hi: ['आंखों में जाने से बचाएं'],
      en: ['Avoid contact with eyes']
    },
    storageInstructions: {
      mr: 'थंड सावलीच्या ठिकाणी ठेवावे; थेट सूर्यप्रकाशापासून दूर ठेवावे.',
      hi: 'सीधी धूप से बचाकर ठंडी जगह रखें।',
      en: 'Store away from direct solar UV radiation in cool shade.'
    },
    incompatibleMixings: {
      mr: ['जास्त अल्कलाईन औषधांसोबत मिसळू नये.'],
      hi: ['तेज क्षारीय रसायनों के साथ न मिलाएं।'],
      en: ['Do not mix with strongly alkaline copper or sulfur solutions.']
    },
    verificationStatus: 'verified',
    source: 'National Institute of Plant Health Management (NIPHM) & CIBRC',
    lastUpdated: '2026-08-15'
  }
];

export function findVerifiedAgriProduct(queryText: string): AgriProductRecord | null {
  const cleanQuery = queryText.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  if (!cleanQuery || cleanQuery.length < 2) return null;

  for (const prod of VERIFIED_AGRI_PRODUCTS) {
    const pId = prod.productId.toLowerCase().replace(/[^a-z0-9]/g, '');
    const pNameMr = prod.productName.mr.toLowerCase().replace(/[^a-z0-9]/g, '');
    const pNameEn = prod.productName.en.toLowerCase().replace(/[^a-z0-9]/g, '');
    const pBrand = prod.brand.toLowerCase().replace(/[^a-z0-9]/g, '');
    const pActive = prod.npkOrActiveIngredient.toLowerCase().replace(/[^a-z0-9]/g, '');

    if (
      pNameEn.includes(cleanQuery) ||
      cleanQuery.includes(pNameEn) ||
      pNameMr.includes(cleanQuery) ||
      pActive.includes(cleanQuery) ||
      cleanQuery.includes(pActive) ||
      pBrand.includes(cleanQuery)
    ) {
      return prod;
    }

    // Specific product keyword matching
    if (cleanQuery.includes('191919') && prod.productId.includes('191919')) return prod;
    if (cleanQuery.includes('urea') && prod.productId.includes('urea')) return prod;
    if (cleanQuery.includes('dap') && prod.productId.includes('dap')) return prod;
    if ((cleanQuery.includes('coragen') || cleanQuery.includes('chloran')) && prod.productId.includes('coragen')) return prod;
    if ((cleanQuery.includes('mancozeb') || cleanQuery.includes('dithane') || cleanQuery.includes('m45')) && prod.productId.includes('mancozeb')) return prod;
    if ((cleanQuery.includes('neem') || cleanQuery.includes('azadirachtin')) && prod.productId.includes('neem')) return prod;
  }

  return null;
}
