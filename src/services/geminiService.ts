import { GoogleGenAI } from '@google/genai';

/**
 * Interface definitions for Gemini Service requests and responses
 */
export interface TextChatRequest {
  prompt: string;
  systemInstruction?: string;
  history?: Array<{
    role: 'user' | 'model';
    text: string;
  }>;
  temperature?: number;
  model?: string;
}

export interface ImageAnalysisRequest {
  prompt?: string;
  imageBase64: string;
  mimeType?: string;
  cropName?: string;
  language?: 'mr' | 'hi' | 'en';
}

export interface VoiceTranscribeRequest {
  audioBase64: string;
  audioMimeType?: string;
  language?: 'mr' | 'hi' | 'en';
  contextPrompt?: string;
}

export interface StreamChatCallback {
  onChunk: (text: string) => void;
  onComplete?: (fullText: string) => void;
  onError?: (error: Error) => void;
}

export interface MultimodalStreamRequest {
  prompt: string;
  systemInstruction?: string;
  image?: {
    base64: string;
    mimeType: string;
  };
  audio?: {
    base64: string;
    mimeType: string;
  };
  history?: Array<{
    role: 'user' | 'model';
    text: string;
  }>;
}

/**
 * Gemini Client Singleton with lazy initialization
 */
let genAIInstance: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY environment variable is not defined. Please ensure the backend environment has the required API key configured.'
    );
  }

  if (!genAIInstance) {
    genAIInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build-krushirakshak',
        },
      },
    });
  }

  return genAIInstance;
}

/**
 * Helper to strip base64 header prefix if present
 */
function cleanBase64(data: string): string {
  if (data.includes('base64,')) {
    return data.split('base64,')[1];
  }
  return data;
}

/**
 * 1. Text & Conversational Chat Generation
 */
export async function generateChatResponse(params: TextChatRequest): Promise<string> {
  const ai = getGeminiClient();
  const modelName = params.model || 'gemini-2.5-flash';

  const contents: any[] = [];

  if (params.history && params.history.length > 0) {
    for (const msg of params.history) {
      contents.push({
        role: msg.role,
        parts: [{ text: msg.text }],
      });
    }
  }

  contents.push({
    role: 'user',
    parts: [{ text: params.prompt }],
  });

  const response = await ai.models.generateContent({
    model: modelName,
    contents,
    config: {
      systemInstruction: params.systemInstruction || 'You are KrushiRakshak AI, an expert agricultural consultant for Indian farmers.',
      temperature: params.temperature ?? 0.7,
    },
  });

  return response.text || '';
}

/**
 * 2. Streaming Chat Response Logic
 * Returns an async generator yielding text chunks as they arrive from the Gemini API
 */
export async function* streamChatResponse(params: TextChatRequest): AsyncGenerator<string, void, unknown> {
  const ai = getGeminiClient();
  const modelName = params.model || 'gemini-2.5-flash';

  const contents: any[] = [];

  if (params.history && params.history.length > 0) {
    for (const msg of params.history) {
      contents.push({
        role: msg.role,
        parts: [{ text: msg.text }],
      });
    }
  }

  contents.push({
    role: 'user',
    parts: [{ text: params.prompt }],
  });

  const responseStream = await ai.models.generateContentStream({
    model: modelName,
    contents,
    config: {
      systemInstruction: params.systemInstruction || 'You are KrushiRakshak AI, an expert agricultural consultant for Indian farmers.',
      temperature: params.temperature ?? 0.7,
    },
  });

  for await (const chunk of responseStream) {
    if (chunk.text) {
      yield chunk.text;
    }
  }
}

/**
 * 3. Multimodal Image Analysis (e.g. Crop Health Diagnosis, Weed & Pest Detection)
 */
export async function analyzeImage(params: ImageAnalysisRequest): Promise<string> {
  const ai = getGeminiClient();
  const mimeType = params.mimeType || 'image/jpeg';
  const data = cleanBase64(params.imageBase64);

  const defaultPrompt = params.cropName
    ? `Analyze this photo of ${params.cropName} crop. Identify any visible diseases, nutrient deficiencies, or pests, and provide actionable organic and chemical remedies.`
    : `Perform an in-depth agricultural inspection of this crop photo. State the likely diagnosis, severity, cause, and recommended management steps.`;

  const promptText = params.prompt || defaultPrompt;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      {
        role: 'user',
        parts: [
          {
            inlineData: {
              mimeType,
              data,
            },
          },
          {
            text: promptText,
          },
        ],
      },
    ],
    config: {
      systemInstruction: 'You are an agricultural plant pathologist and agronomist. Provide precise, actionable advice suited for Indian regional farming.',
    },
  });

  return response.text || '';
}

/**
 * 4. Voice Audio Input Transcription & Query Processing
 */
export async function processVoiceInput(params: VoiceTranscribeRequest): Promise<{ transcript: string; reply?: string }> {
  const ai = getGeminiClient();
  const mimeType = params.audioMimeType || 'audio/webm';
  const data = cleanBase64(params.audioBase64);

  const languagePrompt =
    params.language === 'mr'
      ? 'ऑडिओमधील मराठी संभाषण अचूक शब्दशः ट्रान्सक्राइब करा.'
      : params.language === 'hi'
      ? 'ऑडियो में हिंदी बातचीत को सटीक रूप से ट्रांसक्राइब करें।'
      : 'Transcribe the audio speech accurately into text.';

  // Fast audio transcription using Gemini Flash
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      {
        role: 'user',
        parts: [
          {
            inlineData: {
              mimeType,
              data,
            },
          },
          {
            text: `${languagePrompt} Transcribe the spoken farmer speech query without adding conversational preamble.`,
          },
        ],
      },
    ],
  });

  const transcript = response.text?.trim() || '';

  return {
    transcript,
  };
}

/**
 * 5. Full Multimodal Streaming Pipeline (Combining Text + Image + Audio with Streaming Output)
 */
export async function* streamMultimodalContent(params: MultimodalStreamRequest): AsyncGenerator<string, void, unknown> {
  const ai = getGeminiClient();
  const parts: any[] = [];

  if (params.image?.base64) {
    parts.push({
      inlineData: {
        mimeType: params.image.mimeType || 'image/jpeg',
        data: cleanBase64(params.image.base64),
      },
    });
  }

  if (params.audio?.base64) {
    parts.push({
      inlineData: {
        mimeType: params.audio.mimeType || 'audio/webm',
        data: cleanBase64(params.audio.base64),
      },
    });
  }

  parts.push({
    text: params.prompt,
  });

  const contents: any[] = [];

  if (params.history && params.history.length > 0) {
    for (const item of params.history) {
      contents.push({
        role: item.role,
        parts: [{ text: item.text }],
      });
    }
  }

  contents.push({
    role: 'user',
    parts,
  });

  const responseStream = await ai.models.generateContentStream({
    model: 'gemini-2.5-flash',
    contents,
    config: {
      systemInstruction: params.systemInstruction || 'You are KrushiRakshak AI, an AI agricultural advisor.',
      temperature: 0.7,
    },
  });

  for await (const chunk of responseStream) {
    if (chunk.text) {
      yield chunk.text;
    }
  }
}
