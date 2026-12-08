import { Router, Request, Response } from 'express';
import {
  askKrushiAI,
  askKrushiAIStream,
  analyzeCropWithGemini,
  analyzeFertilizerWithGemini,
  analyzeCropFertilizerCombinedWithGemini,
  conversationStore,
  getOrCreateConversation,
} from '../gemini';
import { handleAiChatEndpoint } from '../services/geminiChatService';
import { db } from '../db';
import { CropAnalysis, FertilizerAnalysis } from '../../src/types';
import { cleanErrorMessage } from '../services/geminiResilience';

export const aiRouter = Router();

// GET /api/ai/status - Check if AI service is configured
aiRouter.get('/status', (req: Request, res: Response) => {
  const isConfigured = Boolean(process.env.GEMINI_API_KEY);
  res.json({
    configured: isConfigured,
    model: 'gemini-3.7-flash',
    features: ['chat', 'streaming', 'vision', 'multilingual', 'voice', 'context_grounding', 'multi_image', 'verified_products']
  });
});

// GET /api/ai/conversations - List all conversation threads for user
aiRouter.get('/conversations', (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || 'usr-farmer-default';
  const threads = Array.from(conversationStore.values())
    .filter(t => t.userId === userId)
    .map(t => ({
      id: t.id,
      title: t.title,
      language: t.language,
      messageCount: t.messages.length,
      lastMessage: t.messages[t.messages.length - 1]?.text || '',
      createdAt: t.createdAt,
      updatedAt: t.updatedAt
    }))
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  res.json({ success: true, conversations: threads });
});

// GET /api/ai/conversations/:id - Get specific conversation thread with full messages
aiRouter.get('/conversations/:id', (req: Request, res: Response) => {
  const conversation = conversationStore.get(req.params.id);
  if (!conversation) {
    return res.status(404).json({ success: false, message: 'Conversation not found' });
  }
  res.json({ success: true, conversation });
});

// POST /api/ai/conversations - Start a new conversation thread
aiRouter.post('/conversations', (req: Request, res: Response) => {
  const { userId = 'usr-farmer-default', language = 'mr', title } = req.body;
  const conversation = getOrCreateConversation(undefined, userId, language);
  if (title) {
    conversation.title = title;
  }
  res.json({ success: true, conversation });
});

// DELETE /api/ai/conversations/:id - Clear/delete conversation
aiRouter.delete('/conversations/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  if (conversationStore.has(id)) {
    conversationStore.delete(id);
    return res.json({ success: true, message: 'Conversation deleted' });
  }
  res.status(404).json({ success: false, message: 'Conversation not found' });
});

// POST /api/ai/chat - Standard JSON agricultural AI Assistant
aiRouter.post('/chat', handleAiChatEndpoint);

// POST /api/ai/chat/stream - Real-time SSE streaming
aiRouter.post('/chat/stream', async (req: Request, res: Response) => {
  try {
    const {
      message,
      prompt,
      language = 'mr',
      conversationId,
      imageBase64,
      imageMimeType,
      context,
      contextSchemeName,
      contextCropName,
      contextFertilizerName,
    } = req.body;

    const query = message || prompt;

    if (!query && !imageBase64) {
      return res.status(400).json({ success: false, message: 'Message or image is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        configured: false,
        message: 'AI service is not configured. Please configure the required AI API key in the backend environment.'
      });
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const mergedContext = {
      ...context,
      schemeName: context?.schemeName || contextSchemeName,
      cropName: context?.cropName || contextCropName,
      fertilizerName: context?.fertilizerName || contextFertilizerName,
    };

    const finalResult = await askKrushiAIStream(
      {
        message: query || '',
        language,
        conversationId,
        imageBase64,
        imageMimeType,
        context: mergedContext
      },
      (chunkText) => {
        res.write(`data: ${JSON.stringify({ chunk: chunkText, done: false })}\n\n`);
      }
    );

    res.write(`data: ${JSON.stringify({ done: true, reply: finalResult.reply, conversationId: finalResult.conversationId, language: finalResult.language })}\n\n`);
    res.end();
  } catch (error: any) {
    console.error('Error in /api/ai/chat/stream:', cleanErrorMessage(error));
    const cleanMsg = cleanErrorMessage(error);
    if (!res.headersSent) {
      res.status(500).json({ success: false, message: cleanMsg });
    } else {
      res.write(`data: ${JSON.stringify({ error: cleanMsg, done: true })}\n\n`);
      res.end();
    }
  }
});

// POST /api/ai/crop-health - Multi-image & single-image accuracy-first diagnosis
aiRouter.post('/crop-health', async (req: Request, res: Response) => {
  try {
    const {
      userId = 'usr-farmer-default',
      cropName = '',
      symptoms = '',
      imageBase64,
      images, // array of { imageBase64, mimeType, partType }
      imageMimeType = 'image/jpeg',
      language = 'mr'
    } = req.body;

    const inputImages = images && Array.isArray(images) && images.length > 0
      ? images
      : (imageBase64 ? [{ imageBase64, mimeType: imageMimeType }] : []);

    if (inputImages.length === 0) {
      return res.status(400).json({ success: false, message: 'At least one crop image is required for diagnosis' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: 'AI service is not configured. Please configure the required AI API key in the backend environment.'
      });
    }

    const diagnosis = await analyzeCropWithGemini(inputImages, imageMimeType, cropName, symptoms, language);

    const primaryImage = inputImages[0]?.imageBase64 || '';
    const imageUrls = inputImages.map((img: any) => img.imageBase64.startsWith('data:') ? img.imageBase64 : `data:${img.mimeType || 'image/jpeg'};base64,${img.imageBase64}`);

    const record: CropAnalysis = {
      id: `diag-${Date.now()}`,
      userId,
      cropName: diagnosis.cropName || cropName || 'पीक',
      cropNameConfidence: diagnosis.cropNameConfidence || 'high',
      cropNameConfidencePercent: diagnosis.cropNameConfidencePercent || 90,
      imageUrl: primaryImage.startsWith('data:') ? primaryImage : `data:${imageMimeType};base64,${primaryImage}`,
      imageUrls,
      symptoms,
      observedSymptoms: diagnosis.observedSymptoms || { mr: [], hi: [], en: [] },
      possibleCause: diagnosis.possibleCause,
      diseaseName: diagnosis.diseaseName || { mr: 'पीक रोग', hi: 'फसल रोग', en: 'Crop Disease' },
      confidence: diagnosis.confidence || 'high',
      confidenceScore: diagnosis.confidenceScore || 88,
      confidenceExplanation: diagnosis.confidenceExplanation,
      severity: diagnosis.severity || 'moderate',
      whatToDoNow: diagnosis.whatToDoNow,
      organicTreatment: diagnosis.organicTreatment || [],
      chemicalTreatment: diagnosis.chemicalTreatment || [],
      dosageInstructions: diagnosis.dosageInstructions || { mr: '', hi: '', en: '' },
      preventiveMeasures: diagnosis.preventiveMeasures || [],
      expertWarning: diagnosis.expertWarning || { mr: '', hi: '', en: '' },
      whenToContactExpert: diagnosis.whenToContactExpert,
      isImageQualitySufficient: diagnosis.isImageQualitySufficient ?? true,
      imageQualityNote: diagnosis.imageQualityNote,
      followUpQuestions: diagnosis.followUpQuestions || [],
      preliminaryAssessmentDisclaimer: diagnosis.preliminaryAssessmentDisclaimer,
      createdAt: new Date().toISOString()
    };

    db.cropAnalyses.set(record.id, record);

    res.json({ success: true, diagnosis: record });
  } catch (error: any) {
    console.error('Error in /api/ai/crop-health:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/ai/fertilizer-scan - Scan fertilizer / pesticide label + Verified DB
aiRouter.post('/fertilizer-scan', async (req: Request, res: Response) => {
  try {
    const {
      userId = 'usr-farmer-default',
      productName = '',
      imageBase64,
      imageMimeType = 'image/jpeg',
      language = 'mr'
    } = req.body;

    if (!imageBase64 && !productName) {
      return res.status(400).json({ success: false, message: 'Image or Product Name is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: 'AI service is not configured. Please configure the required AI API key in the backend environment.'
      });
    }

    const analysis = await analyzeFertilizerWithGemini(imageBase64 || '', imageMimeType, productName, language);

    const record: FertilizerAnalysis = {
      id: `fert-${Date.now()}`,
      userId,
      productName: analysis.productName || productName || 'खत / औषध',
      brand: analysis.brand,
      manufacturer: analysis.manufacturer,
      category: analysis.category,
      imageUrl: imageBase64 ? (imageBase64.startsWith('data:') ? imageBase64 : `data:${imageMimeType};base64,${imageBase64}`) : undefined,
      npkRatio: analysis.npkRatio,
      activeIngredients: analysis.activeIngredients,
      type: analysis.type || 'fertilizer',
      purpose: analysis.purpose || { mr: '', hi: '', en: '' },
      howItWorks: analysis.howItWorks,
      mainBenefits: analysis.mainBenefits,
      possibleLimitations: analysis.possibleLimitations,
      generalUsageInfo: analysis.generalUsageInfo,
      suitableCrops: analysis.suitableCrops || [],
      recommendedDosage: analysis.recommendedDosage || { mr: '', hi: '', en: '' },
      applicationMethod: analysis.applicationMethod || { mr: '', hi: '', en: '' },
      safetyPrecautions: analysis.safetyPrecautions || [],
      storageInstructions: analysis.storageInstructions,
      incompatibleMixings: analysis.incompatibleMixings || [],
      verifiedOfficialLabel: analysis.verifiedOfficialLabel ?? true,
      verificationSource: analysis.verificationSource,
      labelReadable: analysis.labelReadable ?? true,
      unverifiedWarning: analysis.unverifiedWarning,
      createdAt: new Date().toISOString()
    };

    db.fertilizerAnalyses.set(record.id, record);

    res.json({ success: true, analysis: record });
  } catch (error: any) {
    console.error('Error in /api/ai/fertilizer-scan:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/ai/crop-fertilizer-check - Combined Crop + Fertilizer check
aiRouter.post('/crop-fertilizer-check', async (req: Request, res: Response) => {
  try {
    const {
      userId = 'usr-farmer-default',
      cropImageBase64,
      fertilizerImageBase64,
      cropName = '',
      productName = '',
      question = '',
      language = 'mr'
    } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: 'AI service is not configured. Please configure the required AI API key in the backend environment.'
      });
    }

    const checkResult = await analyzeCropFertilizerCombinedWithGemini(
      cropImageBase64,
      fertilizerImageBase64,
      cropName,
      productName,
      question,
      language
    );

    res.json({
      success: true,
      result: {
        id: `comb-${Date.now()}`,
        userId,
        ...checkResult,
        createdAt: new Date().toISOString()
      }
    });
  } catch (error: any) {
    console.error('Error in /api/ai/crop-fertilizer-check:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/ai/voice-transcribe - Transcribe farmer's Marathi/Hindi/English audio via Gemini
aiRouter.post('/voice-transcribe', async (req: Request, res: Response) => {
  try {
    const { audioBase64, audioMimeType = 'audio/webm', language = 'mr' } = req.body;

    if (!audioBase64) {
      return res.status(400).json({ success: false, message: 'Audio data is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: 'AI service is not configured. Please configure the required AI API key in the backend environment.'
      });
    }

    const { getGenAI } = await import('../gemini');
    const ai = getGenAI();
    if (!ai) {
      return res.status(503).json({ success: false, message: 'AI service unavailable' });
    }

    const cleanBase64 = audioBase64.includes('base64,')
      ? audioBase64.split('base64,')[1]
      : audioBase64;

    const langPrompt = language === 'mr'
      ? 'मराठी शेतकरी ऑडिओ अचूक शब्दशः ट्रान्सक्राइब करा.'
      : language === 'hi'
      ? 'हिंदी किसान ऑडियो सटीक ट्रांसक्राइब करें।'
      : 'Transcribe this farmer speech audio accurately.';

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: [
        {
          role: 'user',
          parts: [
            {
              inlineData: {
                mimeType: audioMimeType,
                data: cleanBase64
              }
            },
            {
              text: `Accurately transcribe the spoken agricultural query in the audio without adding preamble or interpretation. Spoken language is expected to be Marathi, Hindi, or Indian English. ${langPrompt}`
            }
          ]
        }
      ]
    });

    const transcript = response.text?.trim() || '';
    res.json({ success: true, transcript, language });
  } catch (error: any) {
    console.error('Error in /api/ai/voice-transcribe:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/ai/history - Get past crop/fertilizer analyses for user
aiRouter.get('/history', (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || 'usr-farmer-default';
  const myCrops = Array.from(db.cropAnalyses.values()).filter(c => c.userId === userId);
  const myFertilizers = Array.from(db.fertilizerAnalyses.values()).filter(f => f.userId === userId);
  res.json({ success: true, cropAnalyses: myCrops, fertilizerAnalyses: myFertilizers });
});
