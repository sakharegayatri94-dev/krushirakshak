import React, { useState, useEffect, useCallback } from 'react';
import {
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  X,
  ChevronRight,
  Info,
  Volume2,
  Sparkles,
  Phone,
  BookOpen,
  Camera,
  Mic,
  ShoppingBag,
  TrendingUp,
  FileText,
  FlaskConical,
  ShieldCheck,
  Eye,
  Sliders
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NetworkStatusNotifier: React.FC = () => {
  const { language, speakText, isSpeaking, stopSpeaking } = useApp();
  
  // Real browser online/offline status
  const [isOnline, setIsOnline] = useState<boolean>(() => {
    if (typeof navigator !== 'undefined') {
      return navigator.onLine;
    }
    return true;
  });

  // Simulated offline toggle (for presentation / testing / rural mode simulation)
  const [isSimulatedOffline, setIsSimulatedOffline] = useState<boolean>(false);

  // Computed effective online status
  const effectiveOnline = isOnline && !isSimulatedOffline;

  // Banner dismissed / minimized state
  const [isBannerDismissed, setIsBannerDismissed] = useState<boolean>(false);

  // Online restored banner timer
  const [showRestoredBanner, setShowRestoredBanner] = useState<boolean>(false);

  // Feature breakdown modal
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Ping test state
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [checkResult, setCheckResult] = useState<'success' | 'failed' | null>(null);

  // Monitor browser network state
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowRestoredBanner(true);
      setIsBannerDismissed(false);
      setCheckResult('success');
      const timer = setTimeout(() => {
        setShowRestoredBanner(false);
        setCheckResult(null);
      }, 4500);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setIsBannerDismissed(false);
      setShowRestoredBanner(false);
      setCheckResult(null);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Check connection manually
  const checkConnection = useCallback(async () => {
    setIsChecking(true);
    setCheckResult(null);
    
    if (isSimulatedOffline) {
      setTimeout(() => {
        setIsChecking(false);
        setCheckResult('failed');
      }, 600);
      return;
    }

    try {
      // Test with a quick fetch to health endpoint with timestamp cache buster
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      
      const res = await fetch(`/api/health?t=${Date.now()}`, {
        method: 'GET',
        signal: controller.signal,
        cache: 'no-store'
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        setIsOnline(true);
        setCheckResult('success');
        setShowRestoredBanner(true);
        setTimeout(() => {
          setShowRestoredBanner(false);
          setCheckResult(null);
        }, 4000);
      } else {
        setIsOnline(false);
        setCheckResult('failed');
      }
    } catch (err) {
      // If fetch fails, we're likely offline
      setIsOnline(false);
      setCheckResult('failed');
    } finally {
      setIsChecking(false);
    }
  }, [isSimulatedOffline]);

  // Audio readout for farmers
  const handleReadStatus = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }

    if (!effectiveOnline) {
      const textMr = "आपण सध्या ऑफलाईन आहात. इंटरनेट कनेक्शन नसल्यामुळे AI पीक रोग निदान, व्हॉईस असिस्टंट व थेट बाजारभाव तात्पुरते बंद राहतील. परंतु शासकीय योजना, खत मात्रा मार्गदर्शक, पिकांचे प्राथमिक उपचार आणि टोल फ्री शेतकरी हेल्पलाइन फोन ऑफलाईन सुरू आहेत.";
      const textHi = "आप अभी ऑफलाइन हैं। इंटरनेट कनेक्शन न होने के कारण AI फसल रोग निदान, वॉइस AI व लाइव मंडी भाव बंद रहेंगे। लेकिन सरकारी योजनाएं, खाद मात्रा गाइड, फसलों के प्राथमिक उपचार और किसान हेल्पलाइन ऑफलाइन उपलब्ध हैं।";
      const textEn = "You are currently offline. Cloud AI diagnosis, voice chat and live market rates require internet. Offline guides, fertilizer schedules, subsidy information and toll-free helplines are available.";
      
      speakText(language === 'mr' ? textMr : language === 'hi' ? textHi : textEn, language);
    } else {
      const text = language === 'mr' 
        ? "इंटरनेट कनेक्शन सुरळीत सुरू आहे. सर्व AI आणि बाजारभाव सेवा उपलब्ध आहेत."
        : language === 'hi'
        ? "इंटरनेट कनेक्शन सक्रिय है। सभी AI और लाइव सेवाएं उपलब्ध हैं।"
        : "Internet connection is active. All AI and live services are online.";
      speakText(text, language);
    }
  };

  // Content translations
  const content = {
    mr: {
      offlineTitle: 'ऑफलाईन मोड (Offline Mode)',
      offlineSub: 'इंटरनेट कनेक्शन उपलब्ध नाही',
      offlineDesc: 'AI रोग स्कॅनिंग, व्हॉईस असिस्टंट व थेट बाजारभावासाठी इंटरनेट आवश्यक आहे. स्थानिक योजना, खते मार्गदर्शक व हेल्पलाइन ऑफलाईन सुरू आहेत.',
      onlineRestored: 'इंटरनेट पुन्हा सुरू झाले!',
      onlineRestoredDesc: 'सर्व AI साधने, थेट बाजारभाव आणि हवामान सेवा पूर्ववत सुरू झाल्या आहेत.',
      viewBreakdown: 'काय चालेल / काय थांबेल?',
      checkNow: 'कनेक्शन तपासा',
      checking: 'तपासत आहे...',
      dismiss: 'लपवा',
      featuresModalTitle: 'नेटवर्क स्थिती व उपलब्ध कृषी सेवा',
      featuresModalSub: 'शेतकऱ्यांसाठी ऑफलाईन आणि ऑनलाईन सुविधांचे संपूर्ण विवरण',
      reqInternetTitle: '🌐 इंटरनेट आवश्यक असलेली AI साधने (Online Only)',
      reqInternetDesc: 'या सुविधांसाठी सक्रिय 4G/2G किंवा वाय-फाय डेटा कनेक्शन आवश्यक आहे:',
      offlineWorkTitle: '📲 ऑफलाईन उपलब्ध असलेली साधने (Works Offline)',
      offlineWorkDesc: 'इंटरनेट नसतानाही या सर्व सुविधा शेतात अखंड सुरू राहतील:',
      onlineTag: 'सक्रिय इंटरनेट हवे',
      offlineTag: 'ऑफलाईन उपलब्ध',
      testSimulateOffline: 'ग्रामीण शेतकरी ऑफलाईन मोड टेस्ट करा',
      simulatedActive: 'सिम्युलेटेड ऑफलाईन मोड चालू आहे',
      closeModal: 'बंद करा',
      recheckBtn: 'पुन्हा तपासा',
      listenAudio: 'आवाजात ऐका'
    },
    hi: {
      offlineTitle: 'ऑफलाइन मोड (Offline Mode)',
      offlineSub: 'इंटरनेट कनेक्शन उपलब्ध नहीं है',
      offlineDesc: 'AI रोग स्कैनिंग, वॉइस असिस्टेंट व लाइव मंडी भाव के लिए इंटरनेट चाहिए। योजनाएं, खाद गाइड व हेल्पलाइन ऑफलाइन उपलब्ध हैं।',
      onlineRestored: 'इंटरनेट कनेक्शन बहाल हुआ!',
      onlineRestoredDesc: 'सभी AI टूल्स, लाइव मंडी भाव और मौसम सेवा सामान्य रूप से चालू हैं।',
      viewBreakdown: 'क्या चलेगा / क्या रुकेगा?',
      checkNow: 'कनेक्शन जांचें',
      checking: 'जांच जारी है...',
      dismiss: 'छिपाएं',
      featuresModalTitle: 'नेटवर्क स्थिति और कृषि सेवाएं',
      featuresModalSub: 'किसानों के लिए ऑफलाइन और ऑनलाइन सुविधाओं का विवरण',
      reqInternetTitle: '🌐 इंटरनेट आवश्यक AI टूल्स (Online Only)',
      reqInternetDesc: 'इन सुविधाओं के लिए सक्रिय मोबाइल डेटा या वाई-फाई आवश्यक है:',
      offlineWorkTitle: '📲 ऑफलाइन उपलब्ध सुविधाएं (Works Offline)',
      offlineWorkDesc: 'इंटरनेट न होने पर भी यह जानकारी खेत में सीधे उपलब्ध रहेगी:',
      onlineTag: 'इंटरनेट आवश्यक',
      offlineTag: 'ऑफलाइन उपलब्ध',
      testSimulateOffline: 'ग्रामीण किसान ऑफलाइन मोड टेस्ट करें',
      simulatedActive: 'सिम्युलेटेड ऑफलाइन मोड सक्रिय है',
      closeModal: 'बंद करें',
      recheckBtn: 'पुनः जांचें',
      listenAudio: 'आवाज में सुनें'
    },
    en: {
      offlineTitle: 'Offline Mode Active',
      offlineSub: 'No active internet connection',
      offlineDesc: 'Cloud AI diagnosis, voice chat & live mandi rates require internet. Offline guides, fertilizer calculators & toll-free helplines remain accessible.',
      onlineRestored: 'Internet Restored!',
      onlineRestoredDesc: 'All AI features, real-time APMC mandi prices and weather advisories are back online.',
      viewBreakdown: 'What works offline vs online?',
      checkNow: 'Test Connection',
      checking: 'Testing...',
      dismiss: 'Dismiss',
      featuresModalTitle: 'Network Connectivity & Feature Availability',
      featuresModalSub: 'Clear breakdown of online vs offline farm management tools',
      reqInternetTitle: '🌐 Features Requiring Internet (Online Only)',
      reqInternetDesc: 'These tools need an active 4G/5G or Wi-Fi data connection:',
      offlineWorkTitle: '📲 Features Available 100% Offline (Works in Remote Fields)',
      offlineWorkDesc: 'These tools work seamlessly without any mobile network in remote farm fields:',
      onlineTag: 'Requires Internet',
      offlineTag: '100% Offline Ready',
      testSimulateOffline: 'Simulate Rural Offline Mode (Demo)',
      simulatedActive: 'Rural Demo Offline Mode Active',
      closeModal: 'Close',
      recheckBtn: 'Re-test Ping',
      listenAudio: 'Listen'
    }
  }[language] || {
    offlineTitle: 'ऑफलाईन मोड (Offline Mode)',
    offlineSub: 'इंटरनेट कनेक्शन उपलब्ध नाही',
    offlineDesc: 'AI रोग स्कॅनिंग, व्हॉईस असिस्टंट व थेट बाजारभावासाठी इंटरनेट आवश्यक आहे. स्थानिक योजना, खते मार्गदर्शक व हेल्पलाइन ऑफलाईन सुरू आहेत.',
    onlineRestored: 'इंटरनेट पुन्हा सुरू झाले!',
    onlineRestoredDesc: 'सर्व AI साधने, थेट बाजारभाव आणि हवामान सेवा पूर्ववत सुरू झाल्या आहेत.',
    viewBreakdown: 'काय चालेल / काय थांबेल?',
    checkNow: 'कनेक्शन तपासा',
    checking: 'तपासत आहे...',
    dismiss: 'लपवा',
    featuresModalTitle: 'नेटवर्क स्थिती व उपलब्ध कृषी सेवा',
    featuresModalSub: 'शेतकऱ्यांसाठी ऑफलाईन आणि ऑनलाईन सुविधांचे संपूर्ण विवरण',
    reqInternetTitle: '🌐 इंटरनेट आवश्यक असलेली AI साधने (Online Only)',
    reqInternetDesc: 'या सुविधांसाठी सक्रिय 4G/2G किंवा वाय-फाय डेटा कनेक्शन आवश्यक आहे:',
    offlineWorkTitle: '📲 ऑफलाईन उपलब्ध असलेली साधने (Works Offline)',
    offlineWorkDesc: 'इंटरनेट नसतानाही या सर्व सुविधा शेतात अखंड सुरू राहतील:',
    onlineTag: 'सक्रिय इंटरनेट हवे',
    offlineTag: 'ऑफलाईन उपलब्ध',
    testSimulateOffline: 'ग्रामीण शेतकरी ऑफलाईन मोड टेस्ट करा',
    simulatedActive: 'सिम्युलेटेड ऑफलाईन मोड चालू आहे',
    closeModal: 'बंद करा',
    recheckBtn: 'पुन्हा तपासा',
    listenAudio: 'आवाजात ऐका'
  };

  const onlineFeatures = [
    {
      icon: Camera,
      title: language === 'mr' ? 'AI पीक डॉक्टर पान स्कॅनिंग' : language === 'hi' ? 'AI फसल डॉक्टर पत्ता स्कैन' : 'AI Crop Doctor Leaf Vision Diagnosis',
      detail: language === 'mr' ? 'कॅमेऱ्यातून पानाचा फोटो अपलोड करून क्लाऊड AI द्वारे तात्काळ रोग ओळखणे.' : language === 'hi' ? 'कैमरे से फोटो अपलोड कर क्लाउड AI द्वारा तत्काल रोग पहचान।' : 'Deep image recognition to analyze infected crop leaves and generate spray dosage.'
    },
    {
      icon: Mic,
      title: language === 'mr' ? 'कृषीमित्र २४x७ व्हॉईस AI असिस्टंट' : language === 'hi' ? 'कृषि मित्र २४x७ वॉइस AI असिस्टेंट' : 'KrushiMitra 24x7 Cloud Voice AI',
      detail: language === 'mr' ? 'मराठी, हिंदी किंवा इंग्रजीत थेट बोलून शेती प्रश्नांची उत्तरे मिळवणे.' : language === 'hi' ? 'बोलकर या लिखकर खेती व खाद से जुड़े सवालों के रीयल-टाइम उत्तर पाना।' : 'Conversational AI agronomist for interactive multi-lingual queries.'
    },
    {
      icon: TrendingUp,
      title: language === 'mr' ? 'थेट APMC बाजारभाव व दैनिक हवामान' : language === 'hi' ? 'लाइव APMC मंडी भाव व दैनिक मौसम' : 'Live APMC Mandi Rates & Weather Sync',
      detail: language === 'mr' ? 'महाराष्ट्रातील ३६ जिल्ह्यांतील थेट बाजार समित्यांचे चालू आवक दर.' : language === 'hi' ? 'महाराष्ट्र के 36 जिलों की मंडियों के आज के ताजा भाव और मौसम चेतावनी।' : 'Real-time commodity price arrivals from state agricultural marketing boards.'
    },
    {
      icon: ShoppingBag,
      title: language === 'mr' ? 'खते खरेदी व ऑनलाइन पेमेंट चेकआऊट' : language === 'hi' ? 'खाद खरीदारी व ऑनलाइन पेमेंट' : 'Agro Store Checkout & Online Orders',
      detail: language === 'mr' ? 'खते, बियाणे व अवजारांची नवीन ऑर्डर नोंदवणे व डिलिव्हरी पत्ता सबमिट करणे.' : language === 'hi' ? 'नए खाद, बीज ऑर्डर बुक करना व भुगतान प्रक्रिया पूरी करना।' : 'Placing orders with agro-dealers and equipment booking dispatches.'
    }
  ];

  const offlineFeatures = [
    {
      icon: FileText,
      title: language === 'mr' ? '१०-पायरी शासकीय योजना मार्गदर्शक' : language === 'hi' ? '१०-चरण सरकारी योजना गाइड' : '10-Step Govt Scheme Application Guides',
      detail: language === 'mr' ? 'MahaDBT, PM-KISAN, ठिबक अनुदान, ट्रॅक्टर व विहीर सबसिडीची संपूर्ण कागदपत्रे सूची व अर्ज नियमावली.' : language === 'hi' ? 'MahaDBT, PM-KISAN, ड्रिप व सोलर पंप सब्सिडी के सभी आवश्यक दस्तावेज और नियम।' : 'Complete eligibility checklists, required documents, and offline procedure steps.'
    },
    {
      icon: FlaskConical,
      title: language === 'mr' ? 'खत मात्रा व NPK रासायनिक मार्गदर्शक' : language === 'hi' ? 'खाद मात्रा व NPK पोषक गाइड' : 'Standard Fertilizer & NPK Dosage Guides',
      detail: language === 'mr' ? 'कांदा, कापूस, सोयाबीन, ऊस व डाळिंब पिकांसाठी अधिकृत FCO शिफारस वेळापत्रक.' : language === 'hi' ? 'कपास, सोयाबीन, प्याज और गन्ने के लिए प्रमाणित पोषण चार्ट।' : 'Scientific fertilizer tables and crop protection schedules.'
    },
    {
      icon: ShieldCheck,
      title: language === 'mr' ? 'पिकांचे मुख्य आजार व प्राथमिक फवारणी' : language === 'hi' ? 'फसलों के सामान्य रोग व प्राथमिक स्प्रे' : 'Crop Disease & Pest First-Aid Library',
      detail: language === 'mr' ? 'करपा, पावडरी मिल्ड्यू, खोडकिडा व तुडतुडे नियंत्रणासाठी तात्काळ स्थानिक उपाय.' : language === 'hi' ? 'ब्लाइट, फफूंद व कीट नियंत्रण के लिए त्वरित जैविक व रासायनिक समाधान।' : 'Comprehensive offline knowledge base for major Maharashtra crop diseases.'
    },
    {
      icon: Phone,
      title: language === 'mr' ? 'शेतकरी टोल-फ्री हेल्पलाइन व KVK संपर्क' : language === 'hi' ? 'किसान टोल-फ्री हेल्पलाइन व KVK संपर्क' : 'Toll-Free Helpline & KVK Direct Callers',
      detail: language === 'mr' ? 'किसान कॉल सेंटर (1800-180-1551) व जिल्ह्यातील कृषी विज्ञान केंद्र शास्त्रज्ञांना थेट फोन.' : language === 'hi' ? 'किसान कॉल सेंटर (1800-180-1551) व स्थानीय वैज्ञानिकों को सीधे डायल करने की सुविधा।' : 'Direct one-tap phone dialer for national Kisan Call Centers & district scientists.'
    },
    {
      icon: BookOpen,
      title: language === 'mr' ? 'सेव्ह केलेली शेतकरी प्रोफाईल व पूर्वीच्या ऑर्डर्स' : language === 'hi' ? 'सेव की गई प्रोफाइल व पुराने ऑर्डर्स' : 'Saved Farmer Profile & Local Records',
      detail: language === 'mr' ? 'तुमची जमीन क्षेत्रफळ, पिके, आणि पूर्वी नोंदवलेल्या पावत्या ऑफलाईन तपासता येतील.' : language === 'hi' ? 'आपका भूमि विवरण, फसलें और पूर्व में दर्ज रसीदें ऑफलाइन देखी जा सकती हैं।' : 'Access saved farmer details, land acreage records, and order history receipts.'
    }
  ];

  return (
    <>
      {/* 1. RESTORED ONLINE BANNER (Temporary positive feedback toast) */}
      {showRestoredBanner && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-lg animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-[#0E3D12] text-white p-3.5 sm:p-4 rounded-2xl shadow-xl border-2 border-emerald-400 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-xs">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-amber-300 flex items-center gap-1.5">
                  <span>{content.onlineRestored}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                </div>
                <div className="text-[11px] sm:text-xs text-emerald-100 font-medium mt-0.5">
                  {content.onlineRestoredDesc}
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowRestoredBanner(false)}
              className="p-1.5 text-emerald-200 hover:text-white rounded-lg hover:bg-emerald-800/60 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. SUBTLE OFFLINE NOTIFICATION BAR (Non-intrusive, High-Contrast & Informative) */}
      {!effectiveOnline && !isBannerDismissed && (
        <div className="sticky top-[102px] z-30 w-full bg-[#FFFBEB] border-b-2 border-amber-300 shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              
              {/* Left Column: Offline Badge & Descriptive Notice */}
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs ring-2 ring-amber-300/60 mt-0.5 sm:mt-0">
                  <WifiOff className="w-5 h-5 animate-pulse" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-amber-600 text-white text-[10px] sm:text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-2xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                      {content.offlineTitle}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-amber-950">
                      {content.offlineSub}
                    </span>
                    {isSimulatedOffline && (
                      <span className="bg-orange-100 text-orange-800 border border-orange-300 text-[10px] font-bold px-2 py-0.2 rounded-md">
                        {content.simulatedActive}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-amber-900/90 font-medium mt-0.5 max-w-3xl leading-relaxed">
                    {content.offlineDesc}
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive Actions */}
              <div className="flex items-center flex-wrap gap-2 self-end sm:self-auto shrink-0 pt-1 md:pt-0">
                {/* Audio Readout */}
                <button
                  onClick={handleReadStatus}
                  className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    isSpeaking 
                      ? 'bg-amber-600 text-white border-amber-700 animate-pulse' 
                      : 'bg-white text-amber-900 border-amber-300 hover:bg-amber-50'
                  }`}
                  title={content.listenAudio}
                >
                  <Volume2 className="w-4 h-4 text-amber-600" />
                  <span className="hidden sm:inline">{isSpeaking ? 'थांबवा' : content.listenAudio}</span>
                </button>

                {/* View Breakdown Modal Button */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-black shadow-xs flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
                >
                  <Info className="w-3.5 h-3.5 text-amber-200" />
                  <span>{content.viewBreakdown}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                {/* Recheck Connection Button */}
                <button
                  onClick={checkConnection}
                  disabled={isChecking}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold shadow-2xs flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-amber-700 ${isChecking ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">{isChecking ? content.checking : content.checkNow}</span>
                </button>

                {/* Dismiss Banner Button */}
                <button
                  onClick={() => setIsBannerDismissed(true)}
                  className="p-1.5 text-amber-800 hover:text-amber-950 rounded-xl hover:bg-amber-200/50 transition-colors cursor-pointer"
                  title={content.dismiss}
                  aria-label="Dismiss banner"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 3. MINIMIZED FLOATING OFFLINE PILL (Shows when dismissed so user always knows status) */}
      {!effectiveOnline && isBannerDismissed && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#78350F] hover:bg-[#92400E] text-amber-100 px-3.5 py-2 rounded-2xl shadow-xl border-2 border-amber-400 font-bold text-xs cursor-pointer active:scale-95 transition-all"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-red-400 animate-ping"></div>
            <WifiOff className="w-4 h-4 text-amber-300" />
            <span>{language === 'mr' ? 'ऑफलाईन मोड' : language === 'hi' ? 'ऑफलाइन मोड' : 'Offline'}</span>
            <span className="bg-amber-400 text-amber-950 text-[10px] font-black px-1.5 py-0.2 rounded-md">
              मार्गदर्शक
            </span>
          </button>
        </div>
      )}

      {/* 4. COMPREHENSIVE OFFLINE VS ONLINE FEATURE BREAKDOWN MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border-2 border-amber-400 animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-[#1B5E20] text-white p-5 sm:p-6 flex items-start justify-between gap-4 border-b border-emerald-800">
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                  effectiveOnline ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                }`}>
                  {effectiveOnline ? <Wifi className="w-6 h-6" /> : <WifiOff className="w-6 h-6 animate-pulse" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-black text-white">
                      {content.featuresModalTitle}
                    </h3>
                    <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-2xs ${
                      effectiveOnline ? 'bg-emerald-400 text-emerald-950' : 'bg-amber-400 text-amber-950'
                    }`}>
                      {effectiveOnline ? '🟢 ऑनलाईन' : '🔴 ऑफलाईन'}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-100 mt-1 font-medium">
                    {content.featuresModalSub}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Scrollable Comparison Grid */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-[#F9FBF9]">
              
              {/* Audio Listen & Test Ping Bar */}
              <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-amber-900 font-bold">
                  <Info className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    {effectiveOnline
                      ? (language === 'mr' ? 'सर्व AI आणि थेट बाजारभाव सुविधा चालू आहेत.' : 'All AI and live mandi rates are currently connected.')
                      : (language === 'mr' ? 'शेतात इंटरनेट नसतानाही ऑफलाईन मार्गदर्शक अखंड वापरता येतील.' : 'Offline reference guides work in remote fields without mobile signal.')
                    }
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleReadStatus}
                    className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-900 font-bold hover:bg-amber-100 flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                    <span>{isSpeaking ? 'थांबवा' : content.listenAudio}</span>
                  </button>

                  <button
                    onClick={checkConnection}
                    disabled={isChecking}
                    className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
                    <span>{isChecking ? content.checking : content.recheckBtn}</span>
                  </button>
                </div>
              </div>

              {/* Status Indicator if just checked */}
              {checkResult === 'success' && (
                <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-950 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{language === 'mr' ? 'इंटरनेट कनेक्शन यशस्वीरित्या जोडलेले आहे!' : 'Internet connection is verified active!'}</span>
                </div>
              )}
              {checkResult === 'failed' && (
                <div className="p-3 bg-amber-100 border border-amber-300 text-amber-950 rounded-xl text-xs font-bold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{language === 'mr' ? 'इंटरनेट सर्व्हरशी संपर्क होऊ शकला नाही. ऑफलाईन मोड चालू राहील.' : 'Cannot reach server. Offline mode will remain active.'}</span>
                </div>
              )}

              {/* Grid: Online-Required Features vs Offline-Ready Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Column 1: Online Only (Needs Internet) */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-orange-200 shadow-xs flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-orange-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
                        <h4 className="text-sm font-black text-gray-900">
                          {content.reqInternetTitle}
                        </h4>
                      </div>
                      <span className="text-[10px] font-black px-2 py-0.5 bg-orange-100 text-orange-800 rounded-full">
                        {content.onlineTag}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500 font-medium">
                      {content.reqInternetDesc}
                    </p>

                    <div className="space-y-3 pt-1">
                      {onlineFeatures.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div key={idx} className="p-3 rounded-xl bg-orange-50/70 border border-orange-100/90 flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-black text-gray-900">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-gray-600 font-medium leading-relaxed mt-0.5">
                                {item.detail}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Column 2: Works 100% Offline */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-emerald-300 shadow-xs flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-emerald-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                        <h4 className="text-sm font-black text-gray-900">
                          {content.offlineWorkTitle}
                        </h4>
                      </div>
                      <span className="text-[10px] font-black px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                        {content.offlineTag}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500 font-medium">
                      {content.offlineWorkDesc}
                    </p>

                    <div className="space-y-3 pt-1">
                      {offlineFeatures.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div key={idx} className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/90 flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-black text-gray-900">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-gray-600 font-medium leading-relaxed mt-0.5">
                                {item.detail}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>

              {/* Presentation / Demo Tester Toggle */}
              <div className="p-3.5 bg-gray-100 rounded-2xl border border-gray-300 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-gray-700">
                  <Sliders className="w-4 h-4 text-gray-600 shrink-0" />
                  <span className="font-bold">{content.testSimulateOffline}</span>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSimulatedOffline}
                    onChange={(e) => {
                      setIsSimulatedOffline(e.target.checked);
                      if (e.target.checked) {
                        setIsBannerDismissed(false);
                      }
                    }}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                </label>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-white p-4 border-t border-gray-200 flex items-center justify-between gap-3">
              <div className="text-xs text-gray-500 font-medium">
                कृषिरक्षक AI • ग्रामीण शेतकरी अखंड सेवा
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#1B5E20] hover:bg-[#144717] text-white font-bold text-xs shadow-xs cursor-pointer active:scale-95"
              >
                {content.closeModal}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
