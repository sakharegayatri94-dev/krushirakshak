import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Camera,
  Image as ImageIcon,
  Send,
  X,
  Sparkles,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Copy,
  Check,
  Square,
  History,
  Plus,
  Trash2,
  RefreshCw,
  Bot,
  User as UserIcon,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useApp } from '../context/AppContext';
import { Language, ChatMessage } from '../types';

interface ExtendedChatMessage extends ChatMessage {
  isStreaming?: boolean;
  isError?: boolean;
}

interface ConversationItem {
  id: string;
  title: string;
  language: string;
  messageCount: number;
  lastMessage: string;
  updatedAt: string;
}

export const VoiceAssistantModal: React.FC = () => {
  const {
    isVoiceOpen,
    closeVoiceAssistant,
    voiceContext,
    language,
    setLanguage,
    t,
    speakText,
    stopSpeaking,
    isSpeaking,
    activeTab,
    user,
  } = useApp();

  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [messages, setMessages] = useState<ExtendedChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [recognitionError, setRecognitionError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string>(() => `conv-${Date.now()}`);
  const [conversationsList, setConversationsList] = useState<ConversationItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [autoSpeakEnabled, setAutoSpeakEnabled] = useState<boolean>(true);
  const [serverError, setServerError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Initialize Web Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

        recognition.onstart = () => {
          setIsRecording(true);
          setRecognitionError(null);
        };

        recognition.onresult = (event: any) => {
          const current = event.resultIndex;
          const text = event.results[current][0].transcript;
          setTranscript(text);
        };

        recognition.onerror = (event: any) => {
          console.warn('Speech recognition error:', event.error);
          setIsRecording(false);
          if (event.error === 'no-speech') {
            setRecognitionError(
              language === 'mr'
                ? 'आवाज स्पष्ट ऐकू आला नाही. कृपया पुन्हा बोला किंवा टाईप करा.'
                : language === 'hi'
                ? 'आवाज स्पष्ट सुनाई नहीं दिया। कृपया पुनः बोलें या टाइप करें।'
                : 'Could not hear clearly. Please speak again or type.'
            );
          }
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, [language]);

  // Fetch past conversations list
  const loadConversations = async () => {
    try {
      const res = await fetch(`/api/ai/conversations?userId=${user.id}`);
      const data = await res.json();
      if (data.success) {
        setConversationsList(data.conversations);
      }
    } catch (e) {
      console.warn('Failed to load conversations:', e);
    }
  };

  // Reset or initialize conversation when modal opens
  useEffect(() => {
    if (isVoiceOpen) {
      loadConversations();
      const initialGreetingText = voiceContext?.schemeName
        ? (language === 'mr'
            ? `नमस्कार शेतकरी मित्र! मी कृषीरक्षक AI आहे. तुम्ही सध्या **"${voiceContext.schemeName}"** योजना पाहत आहात.\n\nया योजनेची पात्रता, आवश्यक कागदपत्रे, अनुदान रक्कम किंवा ऑनलाईन अर्ज प्रक्रियेबद्दल कोणताही प्रश्न विचारू शकता!`
            : language === 'hi'
            ? `नमस्ते किसान मित्र! मैं कृषिरक्षक AI हूँ। आप अभी **"${voiceContext.schemeName}"** योजना देख रहे हैं। इस योजना के बारे में कोई भी प्रश्न पूछें!`
            : `Hello! I am KrushiRakshak AI. You are viewing the **"${voiceContext.schemeName}"** scheme. Ask me anything about eligibility, documents, or application steps!`)
        : voiceContext?.fertilizerName
        ? (language === 'mr'
            ? `नमस्कार! तुम्ही **"${voiceContext.fertilizerName}"** खताची माहिती पाहत आहात. याच्या योग्य प्रमाणाविषयी (डोस), फवारणी पद्धतीविषयी किंवा सावधगिरीबद्दल विचारा.`
            : `नमस्ते! आप **"${voiceContext.fertilizerName}"** की जानकारी देख रहे हैं। उपयोग व मात्रा के बारे में पूछें।`)
        : (language === 'mr'
            ? `नमस्कार शेतकरी मित्र! मी **कृषीरक्षक AI** (KrushiRakshak AI) आहे.\n\nमी तुम्हाला पिकांचे रोग निदान, खत व कीटकनाशक प्रमाण, शासकीय योजनांचे फॉर्म, थेट बाजारभाव आणि हवामान सल्ल्यात मदत करू शकतो.\n\nमाईकवर बोलून किंवा फोटो जोडून प्रश्न विचारा!`
            : language === 'hi'
            ? `नमस्ते किसान मित्र! मैं **कृषिरक्षक AI** हूँ। फसल रोग, खाद, सरकारी योजनाएं और मंडी भाव से जुड़ा कोई भी प्रश्न पूछें!`
            : `Welcome farmer friend! I am **KrushiRakshak AI**. Ask any question about crop health, fertilizer dosage, government schemes, or APMC mandi prices!`);

      const initialGreeting: ExtendedChatMessage = {
        id: 'msg-init',
        sender: 'ai',
        text: initialGreetingText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const newId = `conv-${Date.now()}`;
      setConversationId(newId);
      setMessages([initialGreeting]);
      setTranscript('');
      setSelectedImage(voiceContext?.initialImage || null);
      setServerError(null);

      // Auto-speak initial greeting if enabled
      if (autoSpeakEnabled) {
        speakText(initialGreeting.text, language);
      }

      // If initialPrompt was provided in context, automatically trigger it
      if (voiceContext?.initialPrompt) {
        setTimeout(() => {
          handleSendMessage(voiceContext.initialPrompt);
        }, 300);
      }
    } else {
      stopSpeaking();
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    }
  }, [isVoiceOpen, voiceContext, language]);

  // Scroll to bottom of chat smoothly
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const toggleRecording = () => {
    stopSpeaking();
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      setRecognitionError(null);
      setTranscript('');
      try {
        if (recognitionRef.current) {
          recognitionRef.current.lang = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
          recognitionRef.current.start();
        } else {
          setRecognitionError(
            language === 'mr'
              ? 'या ब्राउझरमध्ये व्हॉईस सपोर्ट उपलब्ध नाही. कृपया खाली टाईप करा.'
              : 'Voice recognition is not supported in this browser. Please type below.'
          );
        }
      } catch (err) {
        console.error('Recognition start error:', err);
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setSelectedImage(uploadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startNewConversation = () => {
    stopSpeaking();
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const newId = `conv-${Date.now()}`;
    setConversationId(newId);
    setServerError(null);

    const greeting: ExtendedChatMessage = {
      id: `msg-init-${Date.now()}`,
      sender: 'ai',
      text: language === 'mr'
        ? 'नवीन संवाद सुरू झाला आहे. विचारा, मी तुम्हाला काय मदत करू?'
        : language === 'hi'
        ? 'नया संवाद शुरू हुआ। कृपया अपना प्रश्न पूछें।'
        : 'New conversation started. How can I help you today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([greeting]);
    setIsHistoryOpen(false);
  };

  const loadPastConversation = async (id: string) => {
    stopSpeaking();
    try {
      const res = await fetch(`/api/ai/conversations/${id}`);
      const data = await res.json();
      if (data.success && data.conversation) {
        setConversationId(id);
        const mapped: ExtendedChatMessage[] = data.conversation.messages.map((m: any) => ({
          id: m.id,
          sender: m.role === 'user' ? 'user' : 'ai',
          text: m.text,
          imageUrl: m.imageBase64 ? (m.imageBase64.startsWith('data:') ? m.imageBase64 : `data:${m.imageMimeType || 'image/jpeg'};base64,${m.imageBase64}`) : undefined,
          timestamp: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));
        setMessages(mapped);
        setIsHistoryOpen(false);
      }
    } catch (e) {
      console.error('Failed to load past conversation:', e);
    }
  };

  const deletePastConversation = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await fetch(`/api/ai/conversations/${id}`, { method: 'DELETE' });
      setConversationsList(prev => prev.filter(c => c.id !== id));
      if (conversationId === id) {
        startNewConversation();
      }
    } catch (err) {
      console.error('Delete conversation error:', err);
    }
  };

  const stopGenerating = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
    setMessages(prev =>
      prev.map(msg => (msg.isStreaming ? { ...msg, isStreaming: false } : msg))
    );
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || transcript).trim();
    if (!query && !selectedImage) return;

    stopSpeaking();
    setServerError(null);

    const imagePayload = selectedImage;
    setSelectedImage(null);

    const userMsg: ExtendedChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query || (language === 'mr' ? '📷 (पिकाचा / खताचा फोटो)' : '📷 (Photo uploaded)'),
      imageUrl: imagePayload || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const aiTempId = `msg-ai-${Date.now() + 1}`;
    const aiPlaceholderMsg: ExtendedChatMessage = {
      id: aiTempId,
      sender: 'ai',
      text: '',
      isStreaming: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg, aiPlaceholderMsg]);
    setTranscript('');
    setIsLoading(true);

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    const requestPayload = {
      message: query,
      prompt: query,
      language,
      conversationId,
      imageBase64: imagePayload || undefined,
      imageMimeType: 'image/jpeg',
      context: {
        currentPage: activeTab,
        schemeName: voiceContext?.schemeName,
        cropName: voiceContext?.cropName,
        fertilizerName: voiceContext?.fertilizerName,
        userProfile: {
          id: user.id,
          name: user.name,
          district: user.district,
          landSizeAcres: user.landSizeAcres,
          primaryCrops: user.primaryCrops,
          farmerCategory: user.farmerCategory
        }
      }
    };

    try {
      let accumulatedText = '';
      let streamSucceeded = false;

      try {
        const response = await fetch('/api/ai/chat/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestPayload),
          signal: abortController.signal
        });

        if (response.ok && response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder('utf-8');

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;

            const rawChunk = decoder.decode(value, { stream: true });
            const lines = rawChunk.split('\n');

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const dataStr = line.replace('data: ', '').trim();
                if (!dataStr) continue;

                try {
                  const parsed = JSON.parse(dataStr);
                  if (parsed.error) {
                    throw new Error(parsed.error);
                  }
                  if (parsed.chunk) {
                    accumulatedText += parsed.chunk;
                    streamSucceeded = true;
                    setMessages(prev =>
                      prev.map(msg =>
                        msg.id === aiTempId
                          ? { ...msg, text: accumulatedText, isStreaming: true }
                          : msg
                      )
                    );
                  }
                  if (parsed.done && parsed.reply) {
                    accumulatedText = parsed.reply;
                    streamSucceeded = true;
                  }
                } catch (jsonErr) {
                  // Non-fatal parse warning for partial frames
                }
              }
            }
          }
        }
      } catch (streamErr: any) {
        if (streamErr.name === 'AbortError') {
          throw streamErr;
        }
        console.warn('Stream failed or was interrupted, falling back to standard POST /api/ai/chat:', streamErr);
      }

      // If streaming didn't produce full answer, call standard POST /api/ai/chat endpoint
      if (!streamSucceeded || !accumulatedText) {
        const standardResponse = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(requestPayload),
          signal: abortController.signal
        });

        const data = await standardResponse.json();
        if (!standardResponse.ok || !data.success) {
          throw new Error(data.message || data.reply || `Server error: ${standardResponse.status}`);
        }

        accumulatedText = data.reply || data.text || '';
      }

      // Finalize the message
      setMessages(prev =>
        prev.map(msg =>
          msg.id === aiTempId
            ? { ...msg, text: accumulatedText || 'माहिती प्रक्रिया करण्यात आली आहे.', isStreaming: false }
            : msg
        )
      );

      // Auto-speak answer if option is active
      if (autoSpeakEnabled && accumulatedText) {
        speakText(accumulatedText, language);
      }

      loadConversations();
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.log('Stream aborted by user.');
        return;
      }

      console.error('Chat error:', err);
      let rawMsg = err.message || 'AI request failed';
      try {
        if (rawMsg.includes('{"error"')) {
          const jsonStart = rawMsg.indexOf('{');
          const jsonEnd = rawMsg.lastIndexOf('}');
          if (jsonStart !== -1 && jsonEnd !== -1) {
            const parsed = JSON.parse(rawMsg.slice(jsonStart, jsonEnd + 1));
            rawMsg = parsed.error?.message || parsed.message || rawMsg;
          }
        }
      } catch {
        // use rawMsg
      }

      let friendlyError = rawMsg;
      if (
        rawMsg.includes('quota') ||
        rawMsg.includes('exceeded your current quota') ||
        rawMsg.includes('rate-limits') ||
        rawMsg.includes('RESOURCE_EXHAUSTED') ||
        rawMsg.includes('429')
      ) {
        friendlyError = language === 'mr'
          ? 'कृषी AI मॉडेलवर सध्या मोठा भार (Quota/Rate Limit) आहे. स्थानिक कृषी डेटाबेसमधून अचूक माहिती मिळवण्यासाठी पुन्हा विचारू शकता.'
          : language === 'hi'
          ? 'AI सर्वर पर अनुरोध सीमा (Quota/Rate Limit) समाप्त हो गई है। कृपया कुछ देर में पुनः प्रयास करें।'
          : 'AI quota or rate limit temporarily exceeded. Please retry in a few moments.';
      } else if (rawMsg.includes('503') || rawMsg.includes('high demand') || rawMsg.includes('UNAVAILABLE')) {
        friendlyError = language === 'mr'
          ? 'कृषी AI सर्व्हरवर सध्या तात्पुरता मोठा भार (High Demand) आहे. कृपया काही सेकंदांनंतर पुन्हा प्रश्न विचारा.'
          : language === 'hi'
          ? 'कृषि AI सर्वर पर उच्च लोड है। कृपया कुछ सेकंड बाद पुनः प्रयास करें।'
          : 'AI model is currently experiencing high demand. Please try asking your question again in a few seconds.';
      } else if (rawMsg.includes('Failed to fetch') || rawMsg.includes('NetworkError') || rawMsg.includes('fetch failed')) {
        friendlyError = language === 'mr'
          ? 'सर्व्हरशी संपर्क करताना तात्पुरती त्रुटी आली. कृपया पुन्हा प्रयत्न करा.'
          : language === 'hi'
          ? 'सर्वर से कनेक्ट करने में अस्थायी समस्या आई। कृपया पुनः प्रयास करें।'
          : 'Temporary network connection issue. Please retry.';
      } else if (rawMsg.includes('AI service is not configured') || rawMsg.includes('API_KEY')) {
        friendlyError = 'AI service is not configured. Please configure the required AI API key in the backend environment.';
      }

      setServerError(friendlyError);

      setMessages(prev =>
        prev.map(msg =>
          msg.id === aiTempId
            ? {
                ...msg,
                text: `⚠️ **${friendlyError}**`,
                isStreaming: false,
                isError: true
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const copyToClipboard = (text: string, msgId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const regenerateResponse = (userQuestion: string) => {
    handleSendMessage(userQuestion);
  };

  if (!isVoiceOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full sm:max-w-3xl sm:rounded-3xl rounded-t-3xl shadow-2xl flex flex-col h-[95vh] sm:h-[88vh] border border-emerald-800/20 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-[#1B5E20] text-white px-3 sm:px-6 py-3 flex items-center justify-between shadow-md z-10 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* Dedicated Top-Left Back Button */}
            <button
              onClick={() => {
                stopSpeaking();
                closeVoiceAssistant();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/20 hover:bg-white/30 active:bg-white/40 text-white font-bold text-xs sm:text-sm border border-white/25 transition-all cursor-pointer shadow-xs shrink-0 select-none"
              title="मागे जा / Back"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 stroke-[2.5]" />
              <span className="font-extrabold">{language === 'mr' ? 'मागे' : language === 'hi' ? 'वापस' : 'Back'}</span>
            </button>

            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20 shadow-inner shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h3 className="font-black text-sm sm:text-lg leading-tight tracking-tight truncate">
                  🎙️ KrushiMitra AI
                </h3>
                <span className="hidden sm:inline-block bg-amber-400 text-emerald-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-xs">
                  Gemini 3.7 Live
                </span>
              </div>
              <p className="text-emerald-100 text-[11px] sm:text-xs mt-0.5 truncate max-w-[130px] sm:max-w-xs">
                {voiceContext?.schemeName
                  ? `🎯 संदर्भ: ${voiceContext.schemeName}`
                  : voiceContext?.fertilizerName
                  ? `🧪 खत: ${voiceContext.fertilizerName}`
                  : language === 'mr'
                  ? 'मराठी, हिंदी व इंग्रजी • शेती AI'
                  : language === 'hi'
                  ? 'मराठी, हिंदी व अंग्रेजी • कृषि AI'
                  : 'Agro, Disease & Schemes AI'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Conversation History Drawer Toggle */}
            <button
              onClick={() => setIsHistoryOpen(!isHistoryOpen)}
              title="इतिहास (Past Chats)"
              className={`p-2 rounded-xl border border-white/15 transition-all text-xs flex items-center gap-1 ${
                isHistoryOpen ? 'bg-white text-[#1B5E20] font-bold' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">इतिहास</span>
            </button>

            {/* New Chat Button */}
            <button
              onClick={startNewConversation}
              title="नवीन संवाद (New Chat)"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>

            {/* Clear Conversation Button */}
            <button
              onClick={startNewConversation}
              title="संभाषण साफ करा (Clear Conversation)"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-4 h-4 text-amber-300" />
              <span className="hidden md:inline text-xs">साफ करा</span>
            </button>

            {/* Language Switcher */}
            <div className="bg-black/25 p-1 rounded-xl flex items-center gap-0.5 border border-white/15 text-xs">
              {(['mr', 'hi', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => {
                    setLanguage(l);
                    stopSpeaking();
                  }}
                  className={`px-1.5 sm:px-2 py-1 rounded-lg font-extrabold transition-all cursor-pointer text-xs ${
                    language === l ? 'bg-white text-[#1B5E20] shadow-xs' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {l === 'mr' ? 'मराठी' : l === 'hi' ? 'हिंदी' : 'EN'}
                </button>
              ))}
            </div>

            {/* Close Button */}
            <button
              onClick={() => {
                stopSpeaking();
                closeVoiceAssistant();
              }}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white cursor-pointer ml-0.5 sm:ml-1"
              title="बंद करा / Close"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* History Slide-out Drawer */}
        {isHistoryOpen && (
          <div className="absolute top-16 left-0 bottom-0 w-72 sm:w-80 bg-white border-r border-gray-200 shadow-2xl z-20 flex flex-col p-4 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <div className="flex items-center gap-2 font-bold text-gray-800 text-sm">
                <History className="w-4 h-4 text-[#1B5E20]" />
                <span>मागील संवाद (History)</span>
              </div>
              <button
                onClick={startNewConversation}
                className="text-xs bg-[#F1F8E9] text-[#1B5E20] border border-[#C8E6C9] font-bold px-2.5 py-1 rounded-lg hover:bg-emerald-100 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>नवीन चॅट</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2 space-y-1.5 no-scrollbar">
              {conversationsList.length === 0 ? (
                <div className="text-center text-gray-400 text-xs py-8">
                  अद्याप कोणतेही मागील संभाषण नाही.
                </div>
              ) : (
                conversationsList.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => loadPastConversation(c.id)}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between group ${
                      conversationId === c.id
                        ? 'bg-[#F1F8E9] border-[#1B5E20] text-[#1B5E20]'
                        : 'border-gray-100 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex-1 min-w-0 pr-2">
                      <div className="font-bold text-xs truncate">{c.title}</div>
                      <div className="text-[10px] text-gray-400 truncate mt-0.5">
                        {c.messageCount} संदेश • {new Date(c.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={(e) => deletePastConversation(c.id, e)}
                      className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-600 p-1 rounded-md transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={() => setIsHistoryOpen(false)}
              className="mt-2 w-full py-2 bg-gray-100 text-gray-600 text-xs font-bold rounded-xl hover:bg-gray-200"
            >
              बंद करा
            </button>
          </div>
        )}

        {/* Server Error / API Key Missing Notification Banner */}
        {serverError && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-amber-900 text-xs flex items-start gap-2.5 shrink-0">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-bold">कृषीरक्षक AI प्रणाली सूचना:</div>
              <div className="text-amber-800 mt-0.5">{serverError}</div>
            </div>
            <button
              onClick={() => setServerError(null)}
              className="text-amber-700 hover:text-amber-900 p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4 bg-[#F5F8F6]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs text-xs font-bold ${
                  msg.sender === 'user'
                    ? 'bg-[#1B5E20] text-white'
                    : 'bg-white text-[#1B5E20] border border-emerald-300'
                }`}
              >
                {msg.sender === 'user' ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4 text-[#1B5E20]" />}
              </div>

              {/* Message Box */}
              <div
                className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-4 shadow-sm text-sm sm:text-base leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#1B5E20] text-white rounded-tr-none'
                    : msg.isError
                    ? 'bg-amber-50 text-amber-950 border border-amber-200 rounded-tl-none'
                    : 'bg-white text-gray-900 border border-gray-200/80 rounded-tl-none'
                }`}
              >
                {/* Uploaded Image Thumbnail */}
                {msg.imageUrl && (
                  <div className="mb-3 rounded-xl overflow-hidden border border-black/10 max-h-60 bg-black/5">
                    <img
                      src={msg.imageUrl}
                      alt="Crop or Fertilizer"
                      className="w-full h-auto object-cover max-h-60"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Message Content Markdown */}
                <div className="prose prose-sm max-w-none text-inherit prose-headings:font-black prose-headings:text-inherit prose-strong:text-inherit prose-p:my-1.5 prose-ul:my-1.5 prose-li:my-0.5">
                  {msg.text ? (
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  ) : msg.isStreaming ? (
                    <div className="flex items-center gap-2 py-1 text-gray-500 font-medium">
                      <span className="inline-block w-2 h-2 rounded-full bg-[#1B5E20] animate-ping" />
                      <span>कृषीरक्षक AI विचार करत आहे...</span>
                    </div>
                  ) : null}
                </div>

                {/* Bottom Bar on Message */}
                <div className="mt-2.5 pt-2 border-t border-current/10 flex items-center justify-between text-xs opacity-75">
                  <span>{msg.timestamp}</span>

                  {msg.sender === 'ai' && !msg.isStreaming && (
                    <div className="flex items-center gap-2">
                      {/* Copy Text Button */}
                      <button
                        onClick={() => copyToClipboard(msg.text, msg.id)}
                        className="p-1 hover:bg-black/5 rounded-md transition-colors flex items-center gap-1"
                        title="कॉपी करा"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-[10px] text-emerald-600 font-bold">कॉपी झाले!</span>
                          </>
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {/* Text to Speech Button */}
                      <button
                        onClick={() => {
                          if (isSpeaking) {
                            stopSpeaking();
                          } else {
                            speakText(msg.text, language);
                          }
                        }}
                        className="inline-flex items-center gap-1 bg-[#F1F8E9] text-[#1B5E20] font-bold px-2 py-0.5 rounded-md hover:bg-emerald-100 transition-colors border border-[#C8E6C9]"
                      >
                        {isSpeaking ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5 text-red-600" />
                            <span>थांबवा</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-[#1B5E20]" />
                            <span>ऐका</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Streaming Stop Button Banner */}
          {isLoading && (
            <div className="flex justify-center my-2">
              <button
                onClick={stopGenerating}
                className="bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs px-4 py-1.5 rounded-full shadow-md flex items-center gap-1.5 transition-all animate-in fade-in"
              >
                <Square className="w-3 h-3 text-amber-300 fill-current" />
                <span>उत्तर थांबवा (Stop)</span>
              </button>
            </div>
          )}

          {recognitionError && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-xl flex items-center gap-2 text-xs">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{recognitionError}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Selected Image Thumbnail preview */}
        {selectedImage && (
          <div className="px-4 py-2 bg-[#F1F8E9] flex items-center justify-between border-t border-[#C8E6C9] shrink-0">
            <div className="flex items-center gap-3">
              <img
                src={selectedImage}
                alt="Selected"
                className="w-12 h-12 rounded-lg object-cover border border-[#1B5E20]"
                referrerPolicy="no-referrer"
              />
              <span className="text-xs font-bold text-[#1B5E20]">
                पिकाचा किंवा खताचा फोटो जोडला आहे. आता प्रश्न विचारा किंवा पाठवा.
              </span>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="text-gray-500 hover:text-red-600 p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Live Audio Recognition / Waveform Banner */}
        {isRecording && (
          <div className="bg-[#0E3D12] text-white px-5 py-3 flex items-center justify-between animate-pulse shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-red-500 animate-ping" />
              <span className="font-bold text-xs sm:text-sm tracking-wide">
                {t.listening || 'ऐकत आहे'} : "{transcript || 'बोलणे सुरू ठेवा...'}"
              </span>
            </div>
            <button
              onClick={toggleRecording}
              className="bg-red-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg hover:bg-red-700 cursor-pointer"
            >
              थांबवा (Stop)
            </button>
          </div>
        )}

        {/* Bottom Interactive Controls */}
        <div className="p-3 sm:p-4 bg-white border-t border-gray-200 space-y-2.5 shrink-0">
          
          {/* Quick Context-Aware Suggestion Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
            {(language === 'mr'
              ? [
                  'कांद्याला पिवळी पाने का येत आहेत?',
                  'नमो शेतकरी योजना फॉर्म कसा भरायचा?',
                  'NPK 19:19:19 खत कशासाठी वापरतात?',
                  'आजचा लातूर सोयाबीन बाजारभाव काय आहे?',
                  'ठिबक सिंचन अनुदानासाठी कोणती कागदपत्रे लागतात?',
                  'बुरशीनाशक फवारताना कोणती काळजी घ्यावी?'
                ]
              : language === 'hi'
              ? [
                  'प्याज की पत्तियां पीली क्यों हो रही हैं?',
                  'नमो शेतकरी योजना का फॉर्म कैसे भरें?',
                  'NPK 19:19:19 खाद का उपयोग कैसे करें?',
                  'आज का लातूर सोयाबीन मंडी भाव क्या है?',
                  'ड्रिप सिंचाई सब्सिडी के लिए क्या दस्तावेज चाहिए?'
                ]
              : [
                  'Why are onion leaves turning yellow?',
                  'How to apply for Namo Shetkari Scheme?',
                  'How to use NPK 19:19:19 fertilizer?',
                  'What is today Latur soybean mandi price?',
                  'What documents are needed for drip subsidy?'
                ]
            ).map((suggest, i) => (
              <button
                key={i}
                onClick={() => {
                  setTranscript(suggest);
                  handleSendMessage(suggest);
                }}
                disabled={isLoading}
                className="whitespace-nowrap bg-[#F1F8E9] hover:bg-[#E8F5E9] text-[#1B5E20] border border-[#C8E6C9] px-3 py-1.5 rounded-full font-bold transition-colors disabled:opacity-50 cursor-pointer"
              >
                🌾 {suggest}
              </button>
            ))}
          </div>

          {/* Action Row: Camera Upload + Giant Mic Button + Send */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Camera / Photo Upload */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#F1F8E9] hover:bg-[#E8F5E9] text-[#1B5E20] border border-[#C8E6C9] flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
              title="पिकाचा/खताचा फोटो जोडा"
            >
              <Camera className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Giant Central Microphone Button */}
            <button
              onClick={toggleRecording}
              disabled={isLoading}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-black text-sm sm:text-base shadow-lg transition-all transform active:scale-95 cursor-pointer disabled:opacity-60 ${
                isRecording
                  ? 'bg-red-600 text-white hover:bg-red-700 animate-bounce'
                  : 'bg-[#1B5E20] hover:bg-[#2E7D32] text-white shadow-emerald-950/20'
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="w-5 h-5" />
                  <span>बोलणे थांबवा</span>
                </>
              ) : (
                <>
                  <Mic className="w-5 h-5 text-amber-300 animate-pulse" />
                  <span>🎤 {t.speakToAI || 'AI शी बोला'}</span>
                </>
              )}
            </button>

            {/* Send Button */}
            {(transcript || selectedImage) && (
              <button
                onClick={() => handleSendMessage()}
                disabled={isLoading}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-black flex items-center justify-center transition-colors shrink-0 shadow-md cursor-pointer disabled:opacity-50"
              >
                <Send className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>

          {/* Text Input Row */}
          <div className="flex items-center gap-2 bg-[#FAFAFA] border border-gray-200 rounded-2xl px-3.5 py-1.5 focus-within:border-[#1B5E20] focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-600/10 transition-all">
            <input
              type="text"
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isLoading) handleSendMessage();
              }}
              placeholder={
                language === 'mr'
                  ? 'तुमचा कृषी प्रश्न येथे टाईप करा (उदा. कांद्याची पाने पिवळी पडत आहेत)...'
                  : language === 'hi'
                  ? 'अपना कृषि प्रश्न यहाँ टाइप करें...'
                  : 'Type your agriculture question here...'
              }
              className="flex-1 bg-transparent text-xs sm:text-sm text-gray-900 outline-none placeholder:text-gray-400 py-1"
            />
            {transcript && !isLoading && (
              <button
                onClick={() => handleSendMessage()}
                className="text-[#1B5E20] font-black text-xs hover:text-[#2E7D32] px-2 py-1 cursor-pointer"
              >
                {t.send || 'पाठवा'}
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
