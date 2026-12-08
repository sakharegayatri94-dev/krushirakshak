import React, { useState, useRef } from 'react';
import {
  FlaskConical,
  Camera,
  Search,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Volume2,
  VolumeX,
  Sparkles,
  RefreshCw,
  Info,
  Layers,
  CheckCircle,
  HelpCircle,
  Database
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FertilizerAnalysis } from '../../types';

export const FertilizerAssistantView: React.FC = () => {
  const { language, t, user, speakText, stopSpeaking, isSpeaking, openVoiceAssistant, showToast } = useApp();

  const [productName, setProductName] = useState<string>('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<FertilizerAnalysis | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const popularProducts = [
    'NPK 19:19:19 (Water Soluble)',
    'NPK 10:26:26 (IFFCO)',
    'मॅन्कोझेब ७५% WP (Mancozeb Fungicide)',
    'क्लोराँट्रानिलीप्रोल १८.५% SC (Coragen)',
    'कॅल्शियम नायट्रेट (Calcium Nitrate)',
    'युरिया ४६% N (Urea)',
    'डीएपी १८:४६:० (DAP)'
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async (searchName?: string) => {
    const nameToQuery = searchName || productName;
    if (!nameToQuery && !imagePreview) {
      showToast(language === 'mr' ? 'कृपया खताचे नाव टाका किंवा लेबलचा फोटो निवडा.' : 'Please enter product name or upload label photo.');
      return;
    }

    stopSpeaking();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/ai/fertilizer-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          productName: nameToQuery,
          imageBase64: imagePreview || undefined,
          imageMimeType: 'image/jpeg',
          language
        })
      });

      const data = await res.json();
      if (data.success && data.analysis) {
        setAnalysis(data.analysis);
        setErrorMessage(null);

        const doseStr = data.analysis.recommendedDosage?.[language] || data.analysis.recommendedDosage?.mr || '';
        const speechStr = language === 'hi'
          ? `${data.analysis.productName}. अनुशंसित मात्रा: ${doseStr}`
          : language === 'en'
          ? `${data.analysis.productName}. Recommended dosage: ${doseStr}`
          : `${data.analysis.productName}. शिफारस केलेले प्रमाण: ${doseStr}`;
        speakText(speechStr, language);
      } else {
        setErrorMessage(data.message || 'खत स्कॅनिंग अयशस्वी झाले. कृपया पुन्हा प्रयत्न करा.');
      }
    } catch (err: any) {
      console.error('Fertilizer scan error:', err);
      setErrorMessage(err.message || 'सर्व्हरशी संपर्क होऊ शकला नाही.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Error Alert Banner */}
      {errorMessage && (
        <div className="bg-amber-50 border border-amber-300 text-amber-950 p-4 rounded-2xl flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span className="text-sm font-bold">{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-amber-800 hover:text-amber-950 text-xs font-bold px-2 py-1 bg-amber-200/60 rounded-lg"
          >
            {t.close}
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl text-white p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold shadow">
            <FlaskConical className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black">{t.fertilizerAssistantTitle}</h1>
            <p className="text-emerald-200 text-xs sm:text-sm">
              {language === 'mr'
                ? 'खते व कीटकनाशकांच्या बाटलीचे लेबल स्कॅन करा; अधिकृत डेटाबेसमधून अचूक प्रमाण, वापर पद्धत आणि धोकेदायक मिश्रणे तपासा'
                : language === 'hi'
                ? 'उर्वरक और कीटनाशक लेबल स्कैन करें; आधिकारिक डेटाबेस से सही खुराक, उपयोग विधि और असंगत मिश्रण की जांच करें'
                : 'Scan fertilizer & pesticide bottle labels; check verified dosages, application methods, and incompatible mixings'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Input & Scan */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
            
            {/* Image Scan */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700 uppercase">
                १. खताच्या गोणीचे किंवा बाटलीच्या लेबलचे छायाचित्र (Photo):
              </label>

              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />

              {imagePreview ? (
                <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-300 aspect-video bg-black flex items-center justify-center">
                  <img
                    src={imagePreview}
                    alt="Fertilizer Label"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-3 right-3 bg-white text-emerald-950 font-bold text-xs px-3 py-1.5 rounded-xl shadow hover:bg-gray-100 transition"
                  >
                    फोटो बदला
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-emerald-300 hover:border-emerald-500 bg-emerald-50/40 rounded-2xl p-6 text-center cursor-pointer transition-colors space-y-2"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div className="font-bold text-xs text-emerald-950">
                    {t.scanLabelOrBottle}
                  </div>
                  <p className="text-[11px] text-gray-500">
                    बाटलीचे नाव, प्रमाण व रासायनिक घटक दिसतील असा स्पष्ट फोटो काढा
                  </p>
                </div>
              )}
            </div>

            {/* Product Name Manual Search */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                २. किंवा खताचे / औषधाचे नाव शोधा:
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="उदा. 19:19:19, 10:26:26, कोराजन, मॅन्कोझेब..."
                  className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl pl-10 pr-3 py-2.5 text-xs font-medium outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              onClick={() => handleAnalyze()}
              disabled={(!productName && !imagePreview) || isLoading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-base py-3.5 px-4 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>घटक व अधिकृत डेटाबेस तपासत आहे...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span>{t.calculateFertilizerDose}</span>
                </>
              )}
            </button>

          </div>

          {/* Quick Presets */}
          <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm space-y-2">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              नेहमी लागणारी महत्त्वाची खते व कीटकनाशके:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {popularProducts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setProductName(p);
                    handleAnalyze(p);
                  }}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-medium px-3 py-1.5 rounded-xl transition-colors"
                >
                  🧪 {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Analysis Results */}
        <div className="lg:col-span-7">
          {analysis ? (
            <div className="bg-white p-6 rounded-3xl border border-emerald-200 shadow-lg space-y-5 animate-in fade-in zoom-in-95">
              
              {/* Header with Verification Source */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Database className="w-3 h-3 text-emerald-700" />
                      <span>{analysis.verifiedOfficialLabel ? 'अधिकृत डेटाबेस पडताळणी' : 'सामान्य कृषी मार्गदर्शक'}</span>
                    </span>
                    {analysis.npkRatio && (
                      <span className="bg-blue-100 text-blue-900 font-bold text-xs px-2 py-0.5 rounded-full">
                        NPK: {analysis.npkRatio}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-black text-emerald-950 mt-1">
                    {analysis.productName}
                  </h3>

                  {analysis.activeIngredients && (
                    <div className="text-xs text-gray-500 mt-0.5 font-medium">
                      सक्रिय घटक: <span className="font-bold text-gray-800">
                        {Array.isArray(analysis.activeIngredients)
                          ? analysis.activeIngredients.join(', ')
                          : analysis.activeIngredients}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (isSpeaking) {
                      stopSpeaking();
                    } else {
                      const purposeStr = analysis.purpose?.[language] || analysis.purpose?.mr || '';
                      const doseStr = analysis.recommendedDosage?.[language] || analysis.recommendedDosage?.mr || '';
                      const speechStr = language === 'hi'
                        ? `${analysis.productName}. ${purposeStr}. उचित मात्रा: ${doseStr}`
                        : language === 'en'
                        ? `${analysis.productName}. ${purposeStr}. Recommended dosage: ${doseStr}`
                        : `${analysis.productName}. ${purposeStr}. योग्य प्रमाण: ${doseStr}`;
                      speakText(speechStr, language);
                    }
                  }}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-emerald-200"
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4 text-emerald-700" />}
                  <span>{isSpeaking ? t.stopAnswer : t.listenAudio}</span>
                </button>
              </div>

              {/* Purpose & Benefits */}
              <div className="bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100 space-y-1">
                <div className="text-xs font-bold uppercase text-emerald-900">
                  🎯 उपयोग व कार्य (Purpose & How It Works):
                </div>
                <p className="text-xs text-gray-800 font-medium leading-relaxed">
                  {analysis.purpose?.[language] || analysis.purpose?.mr}
                </p>
                {analysis.howItWorks && (
                  <p className="text-[11px] text-gray-600 italic">
                    {analysis.howItWorks[language] || analysis.howItWorks.mr}
                  </p>
                )}
              </div>

              {/* Recommended Dosage */}
              <div className="bg-emerald-800 text-white p-4 rounded-2xl shadow-sm space-y-1">
                <div className="text-xs font-bold uppercase text-emerald-200">
                  💧 {t.recommendedDosage} (शिफारस केलेले प्रमाण):
                </div>
                <p className="text-sm font-bold leading-relaxed">
                  {analysis.recommendedDosage?.[language] || analysis.recommendedDosage?.mr}
                </p>
                {analysis.applicationMethod && (
                  <div className="text-[11px] text-emerald-100 pt-1 border-t border-emerald-700/60">
                    <span className="font-bold">वापर पद्धत:</span> {analysis.applicationMethod[language] || analysis.applicationMethod.mr}
                  </div>
                )}
              </div>

              {/* Incompatible mixings (CRITICAL DANGER) */}
              <div className="bg-red-50 p-4 rounded-2xl border border-red-200 space-y-1.5">
                <div className="text-xs font-bold uppercase text-red-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span>{t.incompatibleMixings} (काय एकत्र मिसळू नये?)</span>
                </div>
                <ul className="space-y-1 text-xs text-red-950 font-semibold">
                  {analysis.incompatibleMixings?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span>⚠️</span>
                      <span>{item?.[language] || item?.mr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suitable Crops */}
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
                <div className="text-xs font-bold text-gray-700 uppercase mb-2">
                  🌾 कोणकोणत्या पिकांसाठी उपयुक्त:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.suitableCrops.map((c, idx) => (
                    <span key={idx} className="bg-white border border-gray-200 text-gray-800 text-xs px-2.5 py-1 rounded-lg font-medium">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Voice AI button */}
              <button
                onClick={() => openVoiceAssistant({
                  initialPrompt: `${analysis.productName} या खताचा वापर कसा करावा, प्रमाण काय असावे आणि कोणत्या पिकाला द्यावे?`
                })}
                className="w-full bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow"
              >
                <Sparkles className="w-4 h-4" />
                <span>या खताबद्दल AI व्हॉईस असिस्टंटला विचारा</span>
              </button>

            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-emerald-100 shadow-sm text-center space-y-3 h-full flex flex-col items-center justify-center min-h-[350px]">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl">
                🧪
              </div>
              <h3 className="font-bold text-lg text-gray-900">
                खताचे प्रमाण व सुरक्षित वापर तपासा
              </h3>
              <p className="text-xs text-gray-500 max-w-sm">
                डाव्या बाजूला खताचे नाव निवडा किंवा लेबलचा फोटो काढा. AI अधिकृत कृषी डेटाबेसमधून एकरी प्रमाण, फवारणी सूचना व काय मिसळू नये हे सांगेल.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
