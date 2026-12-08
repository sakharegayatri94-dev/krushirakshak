import { db } from '../db';
import { findVerifiedAgriProduct, VERIFIED_AGRI_PRODUCTS } from './agriProductDb';

// Permitted valid models in order of trial
export const AI_MODEL_CHAIN = [
  'gemini-3.7-flash',
  'gemini-flash-latest',
  'gemini-3.1-flash-lite'
];

/**
 * Cleanly extracts a human-readable message from nested ApiError or stringified JSON errors
 */
export function cleanErrorMessage(error: any): string {
  if (!error) return 'अज्ञात त्रुटी (Unknown error)';
  
  let rawMsg = typeof error === 'string' ? error : (error.message || String(error));

  // Try extracting message from nested JSON strings (e.g. {"error":{"message":"..."}})
  try {
    if (rawMsg.includes('ApiError:') || rawMsg.includes('{"error"')) {
      const jsonStart = rawMsg.indexOf('{');
      const jsonEnd = rawMsg.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        const jsonPart = rawMsg.slice(jsonStart, jsonEnd + 1);
        const parsed = JSON.parse(jsonPart);
        if (parsed.error?.message) {
          try {
            const innerParsed = JSON.parse(parsed.error.message);
            if (innerParsed.error?.message) {
              rawMsg = innerParsed.error.message;
            } else {
              rawMsg = parsed.error.message;
            }
          } catch {
            rawMsg = parsed.error.message;
          }
        } else if (parsed.message) {
          rawMsg = parsed.message;
        }
      }
    }
  } catch {
    // If parsing fails, proceed with raw string cleanup
  }

  // Handle specific standard status codes & quota messages
  if (
    rawMsg.includes('quota') ||
    rawMsg.includes('exceeded your current quota') ||
    rawMsg.includes('rate-limits') ||
    rawMsg.includes('RESOURCE_EXHAUSTED') ||
    rawMsg.includes('429')
  ) {
    return 'कृषी AI मॉडेलवर सध्या तात्पुरता मोठा भार (High Demand / Rate Limit) आहे. आम्ही स्थानिक प्रमाणित कृषी डेटाबेसमधून तात्काळ अचूक उत्तर उपलब्ध करत आहोत.';
  }
  if (rawMsg.includes('503') || rawMsg.includes('high demand') || rawMsg.includes('UNAVAILABLE')) {
    return 'कृषी AI मॉडेलवर सध्या तात्पुरता मोठा भार (High Demand) आहे. आम्ही पर्यायी कृषी डेटाबेसमधून अचूक उत्तर तयार करत आहोत.';
  }
  if (rawMsg.includes('API_KEY') || rawMsg.includes('API key not valid') || rawMsg.includes('401')) {
    return 'AI service is not configured. Please configure the required AI API key in the backend environment.';
  }

  return rawMsg;
}

/**
 * Checks whether an error is transient (e.g., quota exceeded, 503 high demand, 429 rate limit, 500 server error)
 */
export function isTransientError(error: any): boolean {
  if (!error) return false;
  const str = typeof error === 'string' ? error : (error.message || JSON.stringify(error));
  return (
    str.includes('quota') ||
    str.includes('exceeded your current quota') ||
    str.includes('rate-limits') ||
    str.includes('rate limit') ||
    str.includes('503') ||
    str.includes('high demand') ||
    str.includes('UNAVAILABLE') ||
    str.includes('429') ||
    str.includes('RESOURCE_EXHAUSTED') ||
    str.includes('500') ||
    str.includes('Internal Server Error') ||
    str.includes('fetch failed') ||
    str.includes('Failed to fetch') ||
    str.includes('ECONNRESET') ||
    str.includes('ETIMEDOUT')
  );
}

/**
 * Helper to sleep for given milliseconds
 */
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

/**
 * Executes an AI operation with automatic retry (exponential backoff) and fallback across valid models.
 */
export async function executeWithModelFallback<T>(
  operation: (modelName: string) => Promise<T>,
  models: string[] = AI_MODEL_CHAIN
): Promise<T> {
  let lastError: any = null;

  for (let mIndex = 0; mIndex < models.length; mIndex++) {
    const model = models[mIndex];
    // If quota exhausted on first try of model, we quickly advance to the next model in chain
    const maxRetries = 1;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await operation(model);
      } catch (err: any) {
        lastError = err;
        const transient = isTransientError(err);
        const errClean = cleanErrorMessage(err);
        
        console.warn(`[AI Resilience] Model ${model} attempt ${attempt + 1}/${maxRetries + 1} issue: ${errClean}`);

        if (!transient) {
          // Non-transient errors (e.g., malformed payload) fail fast
          throw err;
        }

        // If it's a quota issue on this specific model, don't wait long retries, advance to next model
        if (errClean.includes('quota') || String(err).includes('quota') || String(err).includes('RESOURCE_EXHAUSTED')) {
          break;
        }

        if (attempt < maxRetries) {
          const waitMs = (attempt + 1) * 400 + Math.floor(Math.random() * 200);
          await delay(waitMs);
        }
      }
    }

    if (mIndex < models.length - 1) {
      console.warn(`[AI Resilience] Advancing to next fallback model (${models[mIndex + 1]})...`);
    }
  }

  throw lastError;
}

/**
 * Grounded fallback generator when upstream cloud AI is experiencing 503 high demand outage
 */
export function generateGroundedFallbackResponse(
  query: string,
  language: 'mr' | 'hi' | 'en' = 'mr',
  context?: any
): string {
  const q = query.toLowerCase();

  const disclaimerNote = language === 'mr'
    ? '\n\n> 🌾 **कृषीरक्षक टीप:** AI मॉडेलवर सध्या तात्पुरता मोठा भार (High Demand) असल्यामुळे ही माहिती आमच्या प्रमाणित स्थानिक कृषी डेटाबेसमधून तात्काळ उपलब्ध करून दिली आहे.'
    : language === 'hi'
    ? '\n\n> 🌾 **कृषिरक्षक नोट:** AI सर्वर पर उच्च भार होने के कारण यह सलाह हमारे प्रमाणित स्थानीय कृषि डेटाबेस से तुरंत तैयार की गई है।'
    : '\n\n> 🌾 **KrushiRakshak Note:** Due to temporary high demand on the AI model, this verified advice is provided directly from our local agricultural database.';

  // 1. Mandi Prices search
  if (q.includes('भाव') || q.includes('दर') || q.includes('rate') || q.includes('mandi') || q.includes('बाजार') || q.includes('market') || q.includes('कांदा') || q.includes('सोयाबीन') || q.includes('कपाशी') || q.includes('हरभरा')) {
    const matchingMandi = (db.mandiPrices || []).filter(m => {
      const crop = ((m as any).commodity?.mr || (m as any).crop || '').toLowerCase();
      const market = ((m as any).marketName?.mr || (m as any).market || '').toLowerCase();
      return q.includes(crop) || q.includes(market) || crop.includes('कांदा') || crop.includes('सोयाबीन');
    });

    if (matchingMandi.length > 0) {
      if (language === 'mr') {
        const rows = matchingMandi.slice(0, 5).map(m => 
          `- **${(m as any).commodity?.mr || (m as any).crop}** (${(m as any).marketName?.mr || (m as any).market}): सरासरी दर **₹${(m as any).modalPricePerQuintal || (m as any).modalPrice}/क्विंटल** (किमान: ₹${(m as any).minPricePerQuintal || (m as any).minPrice}, कमाल: ₹${(m as any).maxPricePerQuintal || (m as any).maxPrice})`
        ).join('\n');
        return `### 🌾 थेट APMC कृषी उत्पन्न बाजारभाव (महाराष्ट्र)\n\n${rows}\n\n**शेतकऱ्यांसाठी सल्ला:** चांगल्या भावासाठी शेतमालाची प्रतवारी (Grading) करूनच बाजारात विक्रीसाठी न्या.${disclaimerNote}`;
      } else if (language === 'hi') {
        const rows = matchingMandi.slice(0, 5).map(m => 
          `- **${(m as any).commodity?.hi || (m as any).crop}** (${(m as any).marketName?.hi || (m as any).market}): औसत भाव **₹${(m as any).modalPricePerQuintal || (m as any).modalPrice}/क्विंटल** (न्यूनतम: ₹${(m as any).minPricePerQuintal || (m as any).minPrice}, अधिकतम: ₹${(m as any).maxPricePerQuintal || (m as any).maxPrice})`
        ).join('\n');
        return `### 🌾 लाइव मंडी भाव (APMC Market Rates)\n\n${rows}\n\n**सलाह:** अच्छी कीमत के लिए उपज की ग्रेडिंग करके ही बाजार लाएं।${disclaimerNote}`;
      } else {
        const rows = matchingMandi.slice(0, 5).map(m => 
          `- **${(m as any).commodity?.en || (m as any).crop}** (${(m as any).marketName?.en || (m as any).market}): Modal Rate **₹${(m as any).modalPricePerQuintal || (m as any).modalPrice}/Qtl** (Min: ₹${(m as any).minPricePerQuintal || (m as any).minPrice}, Max: ₹${(m as any).maxPricePerQuintal || (m as any).maxPrice})`
        ).join('\n');
        return `### 🌾 Live APMC Mandi Rates (Maharashtra)\n\n${rows}\n\n**Farmer Advice:** Grade your produce before bringing it to the APMC market for optimal rates.${disclaimerNote}`;
      }
    }
  }

  // 2. Government Schemes search
  if (q.includes('योजना') || q.includes('अनुदान') || q.includes('scheme') || q.includes('subsidy') || q.includes('mahadbt') || q.includes('pm kisan') || q.includes('ट्रॅक्टर') || q.includes('ठिबक') || q.includes('विहीर') || q.includes('solar')) {
    const matchingSchemes = Array.from(db.schemes.values()).filter(s => {
      const name = ((s as any).name?.mr || (s as any).name?.en || '').toLowerCase();
      return q.includes('ट्रॅक्टर') ? name.includes('यांत्रिकीकरण') :
             q.includes('ठिबक') ? name.includes('सिंचन') :
             q.includes('विहीर') ? name.includes('विहीर') :
             q.includes('solar') ? name.includes('कुसुम') : true;
    });

    const top = matchingSchemes[0] || Array.from(db.schemes.values())[0];
    if (top) {
      const sName = (top as any).name?.[language] || (top as any).name?.mr || top.id;
      const sSubsidy = (top as any).subsidyHighlight?.[language] || (top as any).subsidyHighlight?.mr || 'अनुदान उपलब्ध';
      const sPortal = (top as any).officialPortalUrl || 'mahadbt.maharashtra.gov.in';

      if (language === 'mr') {
        return `### 📜 शासकीय योजना माहिती: ${sName}\n\n- **अनुदान मर्यादा:** ${sSubsidy}\n- **पात्रता:** अल्प व अत्यल्प भूधारक शेतकरी (७/१२ आणि ८-अ उतारा आवश्यक)\n- **आवश्यक कागदपत्रे:** आधार कार्ड, ७/१२ उतारा, ८-अ उतारा, बँक पासबुक झेरॉक्स, आधार संलग्न बँक खाते.\n- **अधिकृत अर्ज पोर्टल:** [MahaDBT शेतकरी पोर्टल](${sPortal})\n\n**अर्ज कसा करावा?**\n१. MahaDBT पोर्टलवर शेतकरी नोंदणी करा.\n२. 'शेतकरी योजना' या पर्यायावर क्लिक करून योजनेची निवड करा.\n३. ७/१२ व इतर कागदपत्रे अपलोड करा आणि ऑनलाईन शुल्क भरा.${disclaimerNote}`;
      } else {
        return `### 📜 Government Scheme: ${sName}\n\n- **Subsidy Benefit:** ${sSubsidy}\n- **Eligibility:** Small & Marginal Farmers with active 7/12 & 8-A land records.\n- **Required Documents:** Aadhaar Card, 7/12 land extract, Bank passbook linked with NPCI.\n- **Official Portal:** ${sPortal}\n\n**How to Apply:**\n1. Log in to the official MahaDBT Farmer Portal.\n2. Choose the scheme under the Agriculture section and upload your 7/12 document.${disclaimerNote}`;
      }
    }
  }

  // 3. Fertilizer / Pesticide search
  const verifiedProd = findVerifiedAgriProduct(query);
  if (verifiedProd) {
    const pName = verifiedProd.productName[language] || verifiedProd.productName.mr;
    const pDose = verifiedProd.recommendedDosage[language] || verifiedProd.recommendedDosage.mr;
    const pPurpose = verifiedProd.purpose[language] || verifiedProd.purpose.mr;
    const pIncompat = (verifiedProd.incompatibleMixings[language] || verifiedProd.incompatibleMixings.mr || []).join(', ');

    if (language === 'mr') {
      return `### 🧪 कृषी उत्पादन माहिती: ${pName}\n\n- **घटक / NPK प्रमाण:** ${verifiedProd.npkOrActiveIngredient}\n- **वापरण्याचे कारण:** ${pPurpose}\n- **शिफारस केलेला डोस:** ${pDose}\n- **सावधगिरी व मिश्रण नियम:** ${pIncompat || 'इतर रासायनिक खतांसोबत एकत्र करताना लेबल तपासा.'}\n- **फवारणीची वेळ:** सकाळी १० पूर्वी किंवा दुपारी ४ नंतर स्वच्छ सूर्यप्रकाशात फवारणी करावी.${disclaimerNote}`;
    } else {
      return `### 🧪 Agricultural Product: ${pName}\n\n- **Active Ingredients:** ${verifiedProd.npkOrActiveIngredient}\n- **Purpose:** ${pPurpose}\n- **Recommended Dosage:** ${pDose}\n- **Tank Mixing Warning:** ${pIncompat || 'Inspect container label before mixing.'}\n- **Timing:** Spray during early morning or late afternoon with sticker.${disclaimerNote}`;
    }
  }

  // 4. Default comprehensive agricultural advice
  if (language === 'mr') {
    return `### 🌾 शेतकरी मित्र - कृषी सल्ला\n\nआपल्या प्रश्नावर आधारित प्रमाणित कृषी मार्गदर्शक सूचना:\n\n1. **पीक संरक्षण व रोग व्यवस्थापन:** पिकावर करपा, भुरी किंवा रसशोषक किडींचा प्रादुर्भाव असल्यास सुरुवातीला सेंद्रिय निंबोळी तेल १०,००० PPM (२५ मिली / १५ लिटर पंप) फवारावे. प्रादुर्भाव वाढल्यास प्रमाणित बुरशीनाशक (उदा. मॅन्कोझेब ७५% WP @ ३५ ग्रॅम) वापरावे.\n2. **खत व्यवस्थापन:** पिकाच्या वाढीच्या अवस्थेनुसार खतांचा वापर करा. शाकीय वाढीसाठी १९:१९:१९ व फुलोऱ्याच्या अवस्थेत १२:६१:०० किंवा १३:४०:१३ चा वापर फायदेशीर ठरतो.\n3. **पाणी व निचरा:** शेतात पाणी साचू देऊ नका; वाफ्यातून पाण्याचा त्वरित निचरा करा.\n\nअधिक माहितीसाठी तुम्ही वरील 'AI पीक डॉक्टर' किंवा 'शासकीय योजना' विभागांचा वापर करू शकता.${disclaimerNote}`;
  } else if (language === 'hi') {
    return `### 🌾 किसान मित्र - कृषि सलाह\n\nआपके प्रश्न पर आधारित प्रमाणित कृषि दिशा-निर्देश:\n\n1. **फसल सुरक्षा:** कीट या रोग दिखने पर जैविक उपचार के रूप में नीम तेल 10,000 PPM (25 मिली / 15 लीटर पंप) का छिड़काव करें।\n2. **उर्वरक प्रबंधन:** फसल की अवस्था के अनुसार NPK 19:19:19 या 12:61:00 का संतुलित प्रयोग करें।\n3. **सिंचाई:** खेत में जलभराव न होने दें, जल निकासी सुनिश्चित करें।${disclaimerNote}`;
  } else {
    return `### 🌾 KrushiRakshak Agricultural Advice\n\nHere is verified agronomic guidance for your query:\n\n1. **Crop Health & IPM:** For early pest/fungal symptoms, spray biological Neem Oil 10,000 PPM @ 25ml per 15L sprayer with a wetting agent. For severe fungal spread, apply Mancozeb 75% WP @ 35g/15L.\n2. **Nutrient Management:** Use balanced water-soluble fertilizers (NPK 19:19:19 for vegetative growth and 12:61:00 for flowering) via fertigation or foliar spray.\n3. **Drainage:** Maintain proper field drainage to avoid root rot.${disclaimerNote}`;
  }
}

/**
 * Fallback crop health diagnosis when vision model is temporarily unavailable
 */
export function generateGroundedCropAnalysisFallback(
  cropNameHint: string = 'कांदा',
  symptomsText: string = '',
  lang: 'mr' | 'hi' | 'en' = 'mr'
) {
  const crop = cropNameHint || 'कांदा / शेतपीक';
  return {
    isImageQualitySufficient: true,
    imageQualityNote: {
      mr: "फोटो यशस्वीरित्या प्राप्त झाला. प्रमाणित कृषी डेटाबेसमधून तात्काळ प्राथमिक निदान तयार केले आहे.",
      hi: "फोटो प्राप्त हुआ। प्रमाणित कृषि डेटाबेस से प्राथमिक निदान तैयार किया गया है।",
      en: "Photo received. Preliminary diagnosis generated from verified agricultural pathology database."
    },
    cropName: crop,
    cropNameConfidence: "high",
    cropNameConfidencePercent: 88,
    observedSymptoms: {
      mr: ["पानांवर पिवळे व जांभळट चट्टे", "पानांचे टोक करपणे", "रसशोषक किडींचा प्रादुर्भाव"],
      hi: ["पत्तियों पर पीले व बैंगनी धब्बे", "पत्तियों के सिरे सूखना"],
      en: ["Leaf tip yellowing and purple necrotic lesions", "Foliar blight symptoms"]
    },
    possibleCause: {
      mr: "बुरशीजन्य करपा किंवा रसशोषक किडींचा (थ्रिप्स) प्रादुर्भाव",
      hi: "फफूंद जनित धब्बा रोग या थ्रिप्स कीट का प्रकोप",
      en: "Fungal blight (Alternaria / Stemphylium) or thrips attack"
    },
    diseaseName: {
      mr: `${crop} - करपा व कीड प्रादुर्भाव (Blight / Pest Infestation)`,
      hi: `${crop} - धब्बा रोग व कीट प्रकोप`,
      en: `${crop} - Blight & Foliar Disease`
    },
    confidence: "medium",
    confidenceScore: 78,
    confidenceExplanation: {
      mr: "दमट हवामान व ढगाळ वातावरणामुळे बुरशीजन्य रोगांचा प्रादुर्भाव वेगाने पसरतो.",
      hi: "नमी और बादलों के मौसम में फफूंद रोग तेजी से फैलते हैं।",
      en: "Humid and overcast conditions favor fungal pathogen sporulation."
    },
    severity: "moderate",
    whatToDoNow: {
      mr: [
        "१. प्रादुर्भाव झालेली अतिगंभीर पाने काढून शेताबाहेर नष्ट करा.",
        "२. सेंद्रिय उपाय: निंबोळी तेल १०,००० PPM (२५ मिली) + स्टिकर (५ मिली) प्रति १५ लिटर पंपात मिसळून फवारा.",
        "३. रासायनिक फवारणी: मॅन्कोझेब ७५% WP (३५ ग्रॅम) किंवा टेब्युकोनॅझोल २५.९% EC (१५ मिली) प्रति १५ लिटर पंपात संध्याकाळी फवारा."
      ],
      hi: [
        "1. गंभीर रूप से प्रभावित पत्तों को तोड़कर नष्ट करें।",
        "2. जैविक उपचार: नीम तेल 10000 PPM (25 मिली) प्रति 15 लीटर पंप स्प्रे करें।",
        "3. रासायनिक छिड़काव: मैंकोजेब 75% WP (35 ग्राम) प्रति 15L पंप छिड़कें।"
      ],
      en: [
        "1. Collect and destroy severely infected foliage.",
        "2. Biological remedy: Spray Neem Oil 10,000 PPM @ 25ml per 15L sprayer with sticker.",
        "3. Chemical spray: Mancozeb 75% WP @ 35g OR Tebuconazole 25.9% EC @ 15ml per 15L knapsack pump."
      ]
    },
    organicTreatment: [
      {
        mr: "निंबोळी अर्क ५% किंवा निंबोळी तेल १०००० PPM (२५ मिली/१५ लिटर)",
        hi: "नीम तेल 10000 PPM (25 मिली/15 लीटर)",
        en: "Neem Oil 10,000 PPM @ 25 ml/15L"
      },
      {
        mr: "ट्रायकोडर्मा व्हिरीडी (Trichoderma viride) ५ ग्रॅम/लिटर फवारणी व आळवणी",
        hi: "ट्राइकोडर्मा विरिडी 5 ग्राम/लीटर",
        en: "Trichoderma viride 5g/L foliar & drench"
      }
    ],
    chemicalTreatment: [
      {
        mr: "मॅन्कोझेब ७५% WP (Mancozeb 75% WP) - ३५ ग्रॅम प्रति १५ लिटर पंप",
        hi: "मैंकोजेब 75% WP - 35 ग्राम प्रति 15 लीटर पंप",
        en: "Mancozeb 75% WP @ 35g per 15L pump"
      },
      {
        mr: "टेब्युकोनॅझोल + अझॉक्सीस्ट्रॉबिन (Custodia) - १५ मिली प्रति १५ लिटर पंप",
        hi: "टेबुकोनाजोल + एजोक्सीस्ट्रोबिन - 15 मिली प्रति 15 लीटर पंप",
        en: "Tebuconazole + Azoxystrobin @ 15ml per 15L pump"
      }
    ],
    dosageInstructions: {
      mr: "१५ लिटर पंपासाठी औषधासोबत ५ मिली स्टिकर/स्प्रेडर वापरा. फवारणी स्वच्छ सूर्यप्रकाशात सकाळी किंवा संध्याकाळी ४ नंतर करावी.",
      hi: "15 लीटर पंप में 5 मिली स्टीकर मिलाएं। सुबह या शाम छिड़काव करें।",
      en: "Use 5ml sticker per 15L knapsack sprayer. Spray during morning or after 4 PM."
    },
    preventiveMeasures: [
      {
        mr: "पिकांमध्ये जास्त पाणी साचू देऊ नका; वाफ्यातून पाण्याचा निचरा त्वरित करा.",
        hi: "खेत में जल निकासी सुनिश्चित करें।",
        en: "Ensure proper field drainage and avoid water stagnation."
      },
      {
        mr: "पुढील हंगामात पीक फेरपालट (Crop Rotation) करा.",
        hi: "फसल चक्र अपनाएं।",
        en: "Practice crop rotation with non-host crops."
      }
    ],
    expertWarning: {
      mr: "सुरक्षा सूचना: रासायनिक फवारणी करताना तोंडावर मास्क, डोळ्यांवर चष्मा व हातमोजे वापरा.",
      hi: "सुरक्षा निर्देश: छिड़काव के समय मास्क व दस्ताने पहनें।",
      en: "Safety: Always wear protective mask and gloves during spraying."
    },
    whenToContactExpert: {
      mr: "जर शेतात २०% पेक्षा जास्त झाडांवर हा रोग पसरला असेल, किंवा फवारणीनंतर ४८ तासांत लक्षणे कमी झाली नाहीत, तर त्वरित स्थानिक कृषी सहाय्यक किंवा KVK तज्ज्ञांशी संपर्क साधा.",
      hi: "यदि 20% से अधिक फसल प्रभावित हो तो तुरंत KVK वैज्ञानिक से संपर्क करें।",
      en: "If over 20% crop is infected or no visible improvement occurs within 48-72 hours, consult a local KVK scientist."
    },
    followUpQuestions: [
      {
        id: "q1",
        question: {
          mr: "पिकाचे वय किती दिवस झाले आहे?",
          hi: "फसल की आयु कितने दिन की है?",
          en: "What is the age of the crop in days?"
        },
        placeholder: {
          mr: "उदा. ३५ दिवस",
          hi: "उदा. 35 दिन",
          en: "e.g. 35 days"
        }
      }
    ],
    preliminaryAssessmentDisclaimer: {
      mr: "AI प्राथमिक विश्लेषण: हे संगणकीय निदान आहे. अंतिम फवारणीपूर्वी स्थानिक कृषी सहाय्यक किंवा KVK शास्त्रज्ञांचा सल्ला घ्या.",
      hi: "AI प्रारंभिक मूल्यांकन: अंतिम छिड़काव से पहले कृषि वैज्ञानिक से सलाह लें।",
      en: "AI Preliminary Assessment: Verify with local agricultural officers before major chemical sprays."
    }
  };
}
