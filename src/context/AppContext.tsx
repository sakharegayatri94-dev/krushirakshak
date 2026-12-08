import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, User, UserRole, GovernmentScheme, AppNotification, BuyProduct, BuyOrder } from '../types';
import { translations } from '../data/translations';

export interface CartItem {
  product: BuyProduct;
  quantity: number;
}

export interface VoiceContextData {
  schemeName?: string;
  cropName?: string;
  fertilizerName?: string;
  initialPrompt?: string;
  initialImage?: string;
  initialAudio?: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['mr'];
  user: User;
  setUser: (user: User) => void;
  isAuthenticated: boolean;
  loginUser: (userData: Partial<User>) => void;
  registerUser: (userData: Partial<User>) => void;
  logoutUser: () => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authMode: 'login' | 'register' | 'forgot';
  setAuthMode: (mode: 'login' | 'register' | 'forgot') => void;
  switchUserRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Cart & Shop state
  cart: CartItem[];
  addToCart: (product: BuyProduct, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotalAmount: number;
  cartItemCount: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isCheckoutModalOpen: boolean;
  setIsCheckoutModalOpen: (open: boolean) => void;
  
  // Voice Assistant Modal
  isVoiceOpen: boolean;
  openVoiceAssistant: (context?: VoiceContextData) => void;
  closeVoiceAssistant: () => void;
  voiceContext: VoiceContextData | null;

  // Selected Scheme for modals
  selectedScheme: GovernmentScheme | null;
  setSelectedScheme: (scheme: GovernmentScheme | null) => void;
  isSchemeDetailOpen: boolean;
  setIsSchemeDetailOpen: (open: boolean) => void;
  isStepAssistantOpen: boolean;
  setIsStepAssistantOpen: (open: boolean) => void;
  isEligibilityOpen: boolean;
  setIsEligibilityOpen: (open: boolean) => void;
  isTrackAppOpen: boolean;
  setIsTrackAppOpen: (open: boolean) => void;

  // Audio Text-to-Speech Engine
  speakText: (text: string, lang?: Language) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;

  // Toast / Feedback
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_USER: User = {
  id: 'usr-farmer-default',
  name: 'ज्ञानेश्वर तुकाराम पाटील (Dnyaneshwar Patil)',
  phone: '+91 98234 56789',
  email: 'dnyaneshwar.patil@kisan.in',
  role: 'farmer',
  state: 'महाराष्ट्र (Maharashtra)',
  district: 'पुणे (Pune)',
  taluka: 'हवेली (Haveli)',
  village: 'उरुळी कांचन (Uruli Kanchan)',
  location: 'उरुळी कांचन, हवेली, पुणे (महाराष्ट्र)',
  landSizeAcres: 3.5,
  primaryCrops: ['कांदा (Onion)', 'सोयाबीन (Soybean)', 'ऊस (Sugarcane)'],
  farmerCategory: 'small',
  aadhaarLinked: true,
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('krushi_rakshak_lang') as Language;
      if (saved === 'mr' || saved === 'hi' || saved === 'en') {
        return saved;
      }
    }
    return 'mr';
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const auth = localStorage.getItem('krushi_auth_status');
      return auth !== 'logged_out';
    }
    return true;
  });

  const [user, setUser] = useState<User>(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('krushi_user_profile');
      if (savedUser) {
        try {
          return JSON.parse(savedUser);
        } catch (e) {
          // ignore error
        }
      }
    }
    return DEFAULT_USER;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');

  const loginUser = (userData: Partial<User>) => {
    const updated = {
      ...user,
      ...userData,
      id: userData.id || `usr-${Date.now()}`
    };
    setUser(updated);
    setIsAuthenticated(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('krushi_auth_status', 'logged_in');
      localStorage.setItem('krushi_user_profile', JSON.stringify(updated));
    }
    setIsAuthModalOpen(false);
    if (activeTab === 'login' || activeTab === 'register') {
      setActiveTab('home');
    }
    showToast(`🌾 रामराम ${updated.name}! आपले स्वागत आहे.`);
  };

  const registerUser = (userData: Partial<User>) => {
    const newUser: User = {
      ...DEFAULT_USER,
      ...userData,
      id: `usr-${Date.now()}`
    };
    setUser(newUser);
    setIsAuthenticated(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('krushi_auth_status', 'logged_in');
      localStorage.setItem('krushi_user_profile', JSON.stringify(newUser));
    }
    setIsAuthModalOpen(false);
    setActiveTab('home');
    showToast(`✅ खाते यशस्वीरित्या तयार झाले! आपले स्वागत आहे.`);
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      localStorage.setItem('krushi_auth_status', 'logged_out');
    }
    setActiveTab('login');
    showToast('👋 आपण सुरक्षितपणे लॉगआउट झाला आहात.');
  };

  const setLanguage = (newLang: Language) => {
    stopSpeaking();
    setLanguageState(newLang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('krushi_rakshak_lang', newLang);
    }
    setUser(prev => ({
      ...prev,
      preferredLanguage: newLang
    }));
  };

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('krushi_cart');
      if (savedCart) {
        try {
          return JSON.parse(savedCart);
        } catch (e) {}
      }
    }
    return [];
  });
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('krushi_cart', JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = (product: BuyProduct, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`🛒 ${product.title.mr || product.title.en} कार्टमध्ये जोडले!`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalAmount = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Modals state
  const [isVoiceOpen, setIsVoiceOpen] = useState<boolean>(false);
  const [voiceContext, setVoiceContext] = useState<VoiceContextData | null>(null);
  const [selectedScheme, setSelectedScheme] = useState<GovernmentScheme | null>(null);
  const [isSchemeDetailOpen, setIsSchemeDetailOpen] = useState<boolean>(false);
  const [isStepAssistantOpen, setIsStepAssistantOpen] = useState<boolean>(false);
  const [isEligibilityOpen, setIsEligibilityOpen] = useState<boolean>(false);
  const [isTrackAppOpen, setIsTrackAppOpen] = useState<boolean>(false);

  // Audio State & Voices
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Load and cache browser TTS voices dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      try {
        const vList = window.speechSynthesis.getVoices();
        if (vList && vList.length > 0) {
          setAvailableVoices(vList);
        }
      } catch (e) {
        console.warn('Voice loading error:', e);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  const t = translations[language] || translations.mr;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const openVoiceAssistant = (context?: VoiceContextData) => {
    setVoiceContext(context || null);
    setIsVoiceOpen(true);
  };

  const closeVoiceAssistant = () => {
    setIsVoiceOpen(false);
    stopSpeaking();
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  /**
   * Selects the best natural voice matching the user's selected language:
   * - Marathi ('mr'): Finds Marathi voice ('mr-IN', 'mr', 'Aarohi', 'Marathi'). If not installed on the system,
   *   falls back gracefully to Hindi Devanagari voice ('hi-IN', 'Swara', 'Hindi') so Devanagari text is read with 100% accurate Indian pronunciation.
   * - Hindi ('hi'): Finds Hindi voice ('hi-IN', 'hi', 'Swara', 'Madhur', 'Lekha', 'Hindi'), fallback to Indic.
   * - English ('en'): Finds Indian English ('en-IN', 'India') or standard English ('en-US', 'en-GB').
   */
  const findMatchingVoice = (voices: SpeechSynthesisVoice[], targetLang: Language): SpeechSynthesisVoice | null => {
    if (!voices || voices.length === 0) return null;

    const normalize = (s: string) => (s || '').toLowerCase().replace(/_/g, '-');

    if (targetLang === 'mr') {
      // 1. Direct Marathi match by BCP-47 tag (mr-IN, mr)
      const exactMarathi = voices.find(v => {
        const l = normalize(v.lang);
        return l === 'mr-in' || l.startsWith('mr-') || l === 'mr';
      });
      if (exactMarathi) return exactMarathi;

      // 2. Marathi match by voice name
      const nameMarathi = voices.find(v => {
        const n = normalize(v.name);
        return n.includes('marathi') || n.includes('मराठी') || n.includes('aarohi') || n.includes('yashwant') || n.includes('mr-in');
      });
      if (nameMarathi) return nameMarathi;

      // 3. Graceful Devanagari fallback: Hindi voices share the same Devanagari script and Indian phonetics
      const hindiDevanagari = voices.find(v => {
        const l = normalize(v.lang);
        const n = normalize(v.name);
        return l === 'hi-in' || l.startsWith('hi-') || l === 'hi' ||
               n.includes('hindi') || n.includes('हिन्दी') || n.includes('swara') || n.includes('madhur') || n.includes('lekha') || n.includes('kalpana') || n.includes('hemant');
      });
      if (hindiDevanagari) return hindiDevanagari;

      // 4. Any Indian regional voice
      const indicVoice = voices.find(v => normalize(v.lang).includes('-in') || normalize(v.name).includes('india'));
      if (indicVoice) return indicVoice;
    } else if (targetLang === 'hi') {
      // 1. Direct Hindi match by tag (hi-IN, hi)
      const exactHindi = voices.find(v => {
        const l = normalize(v.lang);
        return l === 'hi-in' || l.startsWith('hi-') || l === 'hi';
      });
      if (exactHindi) return exactHindi;

      // 2. Direct Hindi match by voice name
      const nameHindi = voices.find(v => {
        const n = normalize(v.name);
        return n.includes('hindi') || n.includes('हिन्दी') || n.includes('swara') || n.includes('madhur') || n.includes('lekha') || n.includes('kalpana') || n.includes('hemant');
      });
      if (nameHindi) return nameHindi;

      // 3. Compatible Marathi/Indic Devanagari fallback
      const marathiDevanagari = voices.find(v => {
        const l = normalize(v.lang);
        const n = normalize(v.name);
        return l.startsWith('mr') || n.includes('marathi') || n.includes('मराठी');
      });
      if (marathiDevanagari) return marathiDevanagari;

      // 4. Any Indian regional voice
      const indicVoice = voices.find(v => normalize(v.lang).includes('-in') || normalize(v.name).includes('india'));
      if (indicVoice) return indicVoice;
    } else {
      // English ('en')
      // 1. Indian English match (en-IN)
      const indianEnglish = voices.find(v => {
        const l = normalize(v.lang);
        const n = normalize(v.name);
        return l === 'en-in' || (l.startsWith('en') && (n.includes('india') || n.includes('indian') || n.includes('neerja') || n.includes('prabhat') || n.includes('ravi') || n.includes('heera')));
      });
      if (indianEnglish) return indianEnglish;

      // 2. Any English voice (en-US, en-GB, etc.)
      const anyEnglish = voices.find(v => {
        const l = normalize(v.lang);
        return l.startsWith('en') || normalize(v.name).includes('english');
      });
      if (anyEnglish) return anyEnglish;
    }

    return null;
  };

  const speakText = (text: string, lang: Language = language) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      return;
    }

    stopSpeaking();

    // Clean text of markdown characters, code blocks, URLs and symbols for smooth speech
    const clean = text
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
      .replace(/[*_#~>[\]()]/g, '')
      .replace(/•|\-/g, ', ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1000);

    if (!clean) return;

    const utterance = new SpeechSynthesisUtterance(clean);
    
    // Set appropriate BCP-47 locale
    const targetLocale = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.lang = targetLocale;
    utterance.rate = 0.92; // Balanced pace for clarity
    utterance.pitch = 1.0;

    let currentVoices = window.speechSynthesis.getVoices();
    if (!currentVoices || currentVoices.length === 0) {
      currentVoices = availableVoices;
    }

    const matchedVoice = findMatchingVoice(currentVoices, lang);
    if (matchedVoice) {
      utterance.voice = matchedVoice;
      // If we used a compatible voice (e.g., Hindi voice on a system without Marathi voice pack),
      // set utterance.lang to match the voice locale so the speech synthesizer handles it properly
      if (lang === 'mr' && !matchedVoice.lang.toLowerCase().startsWith('mr')) {
        utterance.lang = matchedVoice.lang || 'hi-IN';
      }
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (e) => {
      console.warn('Speech synthesis event:', e);
      setIsSpeaking(false);
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech synthesis speak error:', err);
      setIsSpeaking(false);
    }
  };

  const switchUserRole = (role: UserRole) => {
    const names: Record<UserRole, string> = {
      farmer: 'ज्ञानेश्वर तुकाराम पाटील (शेतकरी)',
      expert: 'डॉ. आनंद सावंत (कृषी शास्त्रज्ञ)',
      buyer: 'राजेश शहा (शहा ॲग्रो ट्रेडर्स)',
      admin: 'महाराष्ट्र कृषी संचालक (Admin)'
    };

    setUser(prev => ({
      ...prev,
      role,
      name: names[role] || prev.name
    }));

    showToast(`${t.role}: ${t[role]} निवडले`);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        user,
        setUser,
        isAuthenticated,
        loginUser,
        registerUser,
        logoutUser,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authMode,
        setAuthMode,
        switchUserRole,
        activeTab,
        setActiveTab,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotalAmount,
        cartItemCount,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isCheckoutModalOpen,
        setIsCheckoutModalOpen,
        isVoiceOpen,
        openVoiceAssistant,
        closeVoiceAssistant,
        voiceContext,
        selectedScheme,
        setSelectedScheme,
        isSchemeDetailOpen,
        setIsSchemeDetailOpen,
        isStepAssistantOpen,
        setIsStepAssistantOpen,
        isEligibilityOpen,
        setIsEligibilityOpen,
        isTrackAppOpen,
        setIsTrackAppOpen,
        speakText,
        stopSpeaking,
        isSpeaking,
        toastMessage,
        showToast
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#0E3D12] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-400 font-bold text-sm sm:text-base animate-bounce">
          <span className="text-xl">🌾</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
