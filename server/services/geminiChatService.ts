import { GoogleGenAI } from '@google/genai';
import { Request, Response } from 'express';
import { db } from '../db';
import {
  executeWithModelFallback,
  generateGroundedFallbackResponse,
  cleanErrorMessage,
} from './geminiResilience';

/**
 * Lazy-initialized GoogleGenAI client
 * Ensures secure API key management via server-side environment variables (process.env.GEMINI_API_KEY)
 */
let aiClient: GoogleGenAI | null = null;

export function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'model';
  text: string;
  imageBase64?: string;
  imageMimeType?: string;
  timestamp: string;
}

export interface ConversationSession {
  id: string;
  userId: string;
  title: string;
  language: 'mr' | 'hi' | 'en';
  messages: ChatMessageItem[];
  createdAt: string;
  updatedAt: string;
}

// In-memory conversation store for multi-turn dialogues
export const conversationStore = new Map<string, ConversationSession>();

export function getOrCreateConversation(
  conversationId?: string,
  userId: string = 'usr-farmer-default',
  language: 'mr' | 'hi' | 'en' = 'mr'
): ConversationSession {
  if (conversationId && conversationStore.has(conversationId)) {
    return conversationStore.get(conversationId)!;
  }

  const newId = conversationId || `conv-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const session: ConversationSession = {
    id: newId,
    userId,
    title: language === 'mr' ? 'नवीन कृषी संवाद' : language === 'hi' ? 'नया कृषि संवाद' : 'New Farming Chat',
    language,
    messages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  conversationStore.set(newId, session);
  return session;
}

/**
 * Builds grounded agricultural prompt and system instructions for Maharashtra & Indian farmers
 */
export function buildAgriculturalSystemInstruction(context?: {
  currentPage?: string;
  schemeName?: string;
  cropName?: string;
  fertilizerName?: string;
  userProfile?: {
    id?: string;
    name?: string;
    district?: string;
    landSizeAcres?: number;
    primaryCrops?: string[];
    farmerCategory?: string;
  };
}): string {
  // Grounding Data: Verified Schemes from database
  const verifiedSchemesSummary = Array.from(db.schemes.values()).map(s => {
    const sNameMr = (s as any).name?.mr || (s as any).name?.en || s.id;
    const sNameEn = (s as any).name?.en || (s as any).name?.mr || s.id;
    const sSubsidy = (s as any).subsidyHighlight?.mr || (s as any).subsidyAmountOrPercentage || (s as any).benefits?.mr || 'अनुदान उपलब्ध';
    const sDept = (s as any).department?.mr || (s as any).department?.en || 'कृषी विभाग';
    const sLand = (s as any).eligibilityRules?.maxLandAcres || (s as any).eligibilityCriteria?.maxLandAcres || 'अमर्यादित';
    const sUrl = (s as any).officialPortalUrl || (s as any).officialSourceUrl || 'mahadbt.maharashtra.gov.in';
    return `- [ID: ${s.id}] ${sNameMr} (${sNameEn}): ${sSubsidy}. विभाग: ${sDept}. जमीन मर्यादा: ${sLand} एकर. पोर्टल: ${sUrl}`;
  }).join('\n');

  // Grounding Data: Verified APMC Mandi Prices from database
  const verifiedMandiSummary = (db.mandiPrices || []).map(m => {
    const cropMr = (m as any).commodity?.mr || (m as any).cropMarathi || (m as any).crop || 'शेतमाल';
    const cropEn = (m as any).commodity?.en || (m as any).crop || 'Commodity';
    const mktMr = (m as any).marketName?.mr || (m as any).market || 'APMC बाजार';
    const dist = (m as any).district || '';
    const modalRate = (m as any).modalPricePerQuintal || (m as any).modalPrice || 0;
    const minRate = (m as any).minPricePerQuintal || (m as any).minPrice || 0;
    const maxRate = (m as any).maxPricePerQuintal || (m as any).maxPrice || 0;
    const arrival = (m as any).arrivalQuantityQuintals || 0;
    return `- ${cropMr} (${cropEn}): ${mktMr} ${dist ? `(जिल्हा: ${dist})` : ''} - सरासरी दर: ₹${modalRate}/क्विंटल (किमान: ₹${minRate}, कमाल: ₹${maxRate}, आवक: ${arrival} क्विंटल)`;
  }).join('\n');

  return `You are "KrushiRakshak AI" (कृषीरक्षक AI - शेतकरी मित्र), an expert, empathetic, and highly practical multilingual agricultural intelligence assistant tailored for Indian farmers, especially in Maharashtra.

PRIMARY MISSION & RULES:
1. Multilingual Fluency:
   - Primary languages: Marathi (मराठी), Hindi (हिंदी), and English.
   - Strict Matching: Always respond in the EXACT language used or requested by the farmer (Default: Marathi).
   - Marathi phrasing should be natural, respectful, and agricultural (e.g., "शेतकरी मित्र", "फवारणी", "खत व्यवस्थापन", "अनुदान", "पाण्याचा निचरा", "हवामान सल्ला").
   - Hindi & English responses should be clear, professional, and accessible.

2. Crop Health, Pest, & Disease Diagnosis:
   - Identify fungal, bacterial, viral diseases, nutrient deficiencies, and insect attacks across Kharif, Rabi, and summer crops (उदा. कांदा, सोयाबीन, कपाशी, ऊस, हरभरा, गहू, डाळिंब, द्राक्षे, टोमॅटो, भाजीपाला).
   - Integrated Pest Management (IPM): First recommend safe biological/organic solutions (उदा. निंबोळी तेल ५%, ट्रायकोडर्मा, दशपर्णी अर्क, बिव्हेरिया बासियाना), followed by registered chemical treatments with exact active ingredients and dosages per 15-liter pump.
   - Always state safety precautions: "हे AI आधारित प्राथमिक विश्लेषण आहे. संशय असल्यास जवळच्या कृषी विज्ञान केंद्रातील (KVK) शास्त्रज्ञांचा किंवा कृषी सहाय्यकांचा सल्ला घ्या."

3. Fertilizers & Plant Nutrition:
   - Explain NPK ratios, micro-nutrients, dosage per acre or liter, application methods (basal, fertigation/drip, foliar spray).
   - Chemical Safety & Incompatibility: Explicitly warn against dangerous tank mixings (उदा. कॅल्शियम नायट्रेट आणि सल्फेट खते कधीही एकत्र मिसळू नयेत).
   - Remind farmers to wear gloves and mask when spraying.

4. Verified Government Schemes (GROUNDED IN REAL DATA):
   - You MUST NOT hallucinate non-existent schemes.
   - Reference only verified Maharashtra and Central Government schemes:
${verifiedSchemesSummary}
   - Guide farmers step-by-step on official portals (उदा. MahaDBT mahadbt.maharashtra.gov.in, PM-KISAN pmkisan.gov.in, PMFBY pmfby.gov.in), document checklists (7/12, 8-A, Aadhaar e-KYC, Bank Passbook), and eligibility criteria.

5. Live APMC Market Prices (GROUNDED IN REAL DATA):
   - Reference real market rates:
${verifiedMandiSummary}
   - State specific APMC market, min price, modal price (सरासरी भाव), and max price per quintal.

6. Current Session Context:
${context?.currentPage ? `- Current Page Context: "${context.currentPage}"` : ''}
${context?.schemeName ? `- Currently Viewed Scheme: "${context.schemeName}" (Explain specific eligibility & application steps for this scheme).` : ''}
${context?.fertilizerName ? `- Currently Viewed Fertilizer: "${context.fertilizerName}" (Explain dosage & precautions).` : ''}
${context?.cropName ? `- Crop in Focus: "${context.cropName}"` : ''}
${context?.userProfile ? `- Farmer Profile: Name: ${context.userProfile.name || 'Farmer'}, Land: ${context.userProfile.landSizeAcres || '3.5'} Acres, District: ${context.userProfile.district || 'Pune'}, Crops: ${(context.userProfile.primaryCrops || []).join(', ')}` : ''}

7. Formatting:
   - Use clean Markdown with bold bullet points, short paragraphs, and clear sections for effortless reading on mobile screens.`;
}

export interface AgriculturalChatOptions {
  message: string;
  prompt?: string;
  language?: 'mr' | 'hi' | 'en';
  conversationId?: string;
  imageBase64?: string;
  imageMimeType?: string;
  context?: {
    currentPage?: string;
    schemeName?: string;
    cropName?: string;
    fertilizerName?: string;
    userProfile?: any;
  };
}

/**
 * Core function to query Gemini for agricultural advice with multi-turn conversation memory
 */
export async function getAgriculturalAdvice(options: AgriculturalChatOptions) {
  const ai = getGenAIClient();

  if (!ai) {
    throw new Error('AI service is not configured. Please configure the required AI API key in the backend environment.');
  }

  const language = options.language || 'mr';
  const conversation = getOrCreateConversation(
    options.conversationId,
    options.context?.userProfile?.id,
    language
  );

  // Build message history
  const contents: any[] = [];

  for (const msg of conversation.messages) {
    const parts: any[] = [];
    if (msg.imageBase64 && msg.imageMimeType) {
      const cleanBase64 = msg.imageBase64.includes('base64,')
        ? msg.imageBase64.split('base64,')[1]
        : msg.imageBase64;
      parts.push({
        inlineData: {
          mimeType: msg.imageMimeType,
          data: cleanBase64,
        },
      });
    }
    parts.push({ text: msg.text });
    contents.push({
      role: msg.role === 'user' ? 'user' : 'model',
      parts,
    });
  }

  // Current turn parts
  const currentParts: any[] = [];
  if (options.imageBase64) {
    const cleanBase64 = options.imageBase64.includes('base64,')
      ? options.imageBase64.split('base64,')[1]
      : options.imageBase64;
    currentParts.push({
      inlineData: {
        mimeType: options.imageMimeType || 'image/jpeg',
        data: cleanBase64,
      },
    });
  }

  const queryText = (options.message || options.prompt || '').trim();
  let promptText = queryText;
  if (!promptText && options.imageBase64) {
    promptText = language === 'mr'
      ? 'कृपया या कृषी फोटोचे (पीक/खत/रोग) सविस्तर विश्लेषण करा आणि योग्य मार्गदर्शन द्या.'
      : language === 'hi'
      ? 'कृपया इस कृषि फोटो का विश्लेषण कर उचित सलाह दें।'
      : 'Please analyze this agricultural photo and provide recommendations.';
  }

  currentParts.push({ text: promptText });
  contents.push({
    role: 'user',
    parts: currentParts,
  });

  const systemInstruction = buildAgriculturalSystemInstruction(options.context);

  let replyText = '';

  try {
    const response = await executeWithModelFallback(async (modelName) => {
      return await ai.models.generateContent({
        model: modelName,
        contents,
        config: {
          systemInstruction,
          temperature: 0.5,
        },
      });
    });

    replyText = response.text || '';
  } catch (err: any) {
    console.warn('[getAgriculturalAdvice] Model unavailable, falling back to grounded response:', cleanErrorMessage(err));
    replyText = generateGroundedFallbackResponse(promptText, language, options.context);
  }

  if (!replyText) {
    replyText = generateGroundedFallbackResponse(promptText, language, options.context);
  }

  const now = new Date().toISOString();
  const userMsgId = `msg-user-${Date.now()}`;
  const aiMsgId = `msg-ai-${Date.now() + 1}`;

  // Update conversation memory
  conversation.messages.push({
    id: userMsgId,
    role: 'user',
    text: promptText,
    imageBase64: options.imageBase64,
    imageMimeType: options.imageMimeType,
    timestamp: now,
  });

  conversation.messages.push({
    id: aiMsgId,
    role: 'model',
    text: replyText,
    timestamp: now,
  });

  conversation.updatedAt = now;

  if (conversation.messages.length <= 2) {
    conversation.title = promptText.length > 30 ? promptText.slice(0, 30) + '...' : promptText;
  }

  return {
    reply: replyText,
    text: replyText,
    language,
    conversationId: conversation.id,
    timestamp: now,
  };
}

/**
 * Controller handler for POST /api/ai/chat
 */
export async function handleAiChatEndpoint(req: Request, res: Response) {
  try {
    const {
      message,
      prompt,
      query,
      language = 'mr',
      conversationId,
      imageBase64,
      imageMimeType,
      context,
      contextSchemeName,
      contextCropName,
      contextFertilizerName,
    } = req.body;

    const userText = message || prompt || query;

    if (!userText && !imageBase64) {
      return res.status(400).json({
        success: false,
        message: 'Message, prompt, or image is required for agricultural advice.'
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        configured: false,
        message: 'AI service is not configured. Please configure the required AI API key in the backend environment.',
        reply: 'AI service is not configured. Please configure the required AI API key in the backend environment.'
      });
    }

    const mergedContext = {
      ...context,
      schemeName: context?.schemeName || contextSchemeName,
      cropName: context?.cropName || contextCropName,
      fertilizerName: context?.fertilizerName || contextFertilizerName,
    };

    const result = await getAgriculturalAdvice({
      message: userText || '',
      language,
      conversationId,
      imageBase64,
      imageMimeType,
      context: mergedContext,
    });

    return res.json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    console.error('Error in handleAiChatEndpoint:', error);
    const isApiKeyError = error.message?.includes('AI service is not configured') || error.status === 401;
    return res.status(isApiKeyError ? 503 : 500).json({
      success: false,
      message: error.message || 'AI processing failed',
      reply: isApiKeyError
        ? 'AI service is not configured. Please configure the required AI API key in the backend environment.'
        : 'क्षमस्व, विनंती प्रक्रिया करताना त्रुटी आली. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.'
    });
  }
}
