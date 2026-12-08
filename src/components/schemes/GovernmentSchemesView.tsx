import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  Calculator,
  RefreshCw,
  ExternalLink,
  Award
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GovernmentScheme } from '../../types';

export const GovernmentSchemesView: React.FC = () => {
  const {
    setSelectedScheme,
    setIsSchemeDetailOpen,
    setIsStepAssistantOpen,
    setIsEligibilityOpen,
    openVoiceAssistant,
    language,
    t,
    speakText,
    stopSpeaking,
    isSpeaking
  } = useApp();

  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCrop, setSelectedCrop] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [womenOnly, setWomenOnly] = useState<boolean>(false);

  const fetchSchemes = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCrop) params.append('crop', selectedCrop);
      if (selectedCategory) params.append('farmerCategory', selectedCategory);
      if (selectedDistrict) params.append('district', selectedDistrict);
      if (womenOnly) params.append('womenOnly', 'true');

      const res = await fetch(`/api/schemes?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setSchemes(data.schemes);
      }
    } catch (error) {
      console.error('Error fetching schemes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, [searchQuery, selectedCrop, selectedCategory, selectedDistrict, womenOnly]);

  const handleOpenDetail = (scheme: GovernmentScheme) => {
    setSelectedScheme(scheme);
    setIsSchemeDetailOpen(true);
  };

  const handleStartStepGuide = (scheme: GovernmentScheme) => {
    setSelectedScheme(scheme);
    setIsStepAssistantOpen(true);
  };

  const handleAskAI = (scheme: GovernmentScheme) => {
    const sName = scheme.name?.[language] || scheme.name?.mr || '';
    openVoiceAssistant({
      schemeName: sName,
      initialPrompt: `${sName} या योजनेबद्दल मला सोप्या भाषेत माहिती द्या आणि पात्रता सांगा.`
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Hero Header Banner */}
      <div className="bg-[#1B5E20] rounded-3xl text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-10">
          <Award className="w-80 h-80 text-white" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#F1F8E9] text-[#1B5E20] font-black text-xs px-3 py-1 rounded-full shadow-sm border border-[#C8E6C9]">
            <ShieldCheck className="w-4 h-4" />
            <span>MahaDBT आणि केंद्र शासन प्रमाणित योजना</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {t.governmentSchemesTitle}
          </h1>

          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
            महाराष्ट्र व भारत सरकारच्या सर्व कृषी योजनांची सत्य, अचूक आणि अद्ययावत माहिती. १० सोप्या पायऱ्यांमध्ये अर्ज भरण्याचे मार्गदर्शन आणि AI व्हॉईस सहाय्य!
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsEligibilityOpen(true)}
              className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-sm px-5 py-3 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              <span>{t.checkEligibilityBtn}</span>
            </button>

            <button
              onClick={() => openVoiceAssistant({ initialPrompt: 'माझ्यासाठी सर्वात चांगल्या शासकीय कृषी योजना कोणत्या आहेत?' })}
              className="bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-5 py-3 rounded-2xl border border-white/20 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>🎤 {t.speakToAI}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Criteria Filters Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-200 shadow-sm space-y-4">
        
        {/* Search row */}
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="योजनेचे नाव, विभाग किंवा कीवर्ड शोधा (उदा. ठिबक, नमो शेतकरी, सौर पंप, विमा)..."
            className="w-full bg-[#FAFAFA] border border-gray-200 rounded-2xl pl-12 pr-4 py-3 text-sm font-medium text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white transition-all"
          />
        </div>

        {/* Filter dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          
          {/* Crop Filter */}
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-800 outline-none focus:border-[#1B5E20]"
          >
            <option value="">🌾 सर्व पिके (All Crops)</option>
            <option value="कांदा">कांदा (Onion)</option>
            <option value="सोयाबीन">सोयाबीन (Soybean)</option>
            <option value="कपाशी">कपाशी / कापूस (Cotton)</option>
            <option value="ऊस">ऊस (Sugarcane)</option>
            <option value="फळबागा">फळबागा (Horticulture)</option>
          </select>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-800 outline-none focus:border-[#1B5E20]"
          >
            <option value="">👨‍🌾 सर्व प्रवर्ग (All Categories)</option>
            <option value="marginal">अल्पभूधारक (Marginal &lt; 2.5 Acre)</option>
            <option value="small">लहान शेतकरी (Small 2.5 - 5 Acre)</option>
            <option value="general">सर्वसाधारण (General)</option>
            <option value="women_farmer">महिला शेतकरी (Women)</option>
          </select>

          {/* District Filter */}
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-800 outline-none focus:border-[#1B5E20]"
          >
            <option value="">📍 सर्व जिल्हे (All Maharashtra)</option>
            <option value="पुणे">पुणे (Pune)</option>
            <option value="नाशिक">नाशिक (Nashik)</option>
            <option value="अहमदनगर">अहिल्यानगर (Ahmednagar)</option>
            <option value="सातारा">सातारा (Satara)</option>
            <option value="सोलापूर">सोलापूर (Solapur)</option>
            <option value="कोल्हापूर">कोल्हापूर (Kolhapur)</option>
            <option value="छत्रपती संभाजीनगर">छत्रपती संभाजीनगर</option>
            <option value="लातूर">लातूर (Latur)</option>
            <option value="अमरावती">अमरावती (Amravati)</option>
            <option value="नागपूर">नागपूर (Nagpur)</option>
          </select>

          {/* Quick Women Farmer Toggle */}
          <button
            onClick={() => setWomenOnly(!womenOnly)}
            className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              womenOnly
                ? 'bg-pink-100 text-pink-900 border-pink-300'
                : 'bg-[#FAFAFA] text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <span>👩‍🌾 केवळ महिला योजना</span>
          </button>

        </div>

      </div>

      {/* Schemes Grid */}
      {loading ? (
        <div className="py-16 text-center">
          <div className="w-10 h-10 border-4 border-[#1B5E20] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm font-semibold">शासकीय योजना लोड होत आहेत...</p>
        </div>
      ) : schemes.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#F1F8E9] text-[#1B5E20] flex items-center justify-center mx-auto text-2xl font-black">
            🌾
          </div>
          <h3 className="font-bold text-lg text-gray-900">कोणतीही योजना सापडली नाही</h3>
          <p className="text-sm text-gray-500">
            कृपया वेगळा शब्द शोधून पहा किंवा फिल्टर रीसेट करा.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCrop('');
              setSelectedCategory('');
              setSelectedDistrict('');
              setWomenOnly(false);
            }}
            className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
          >
            सर्व फिल्टर्स रीसेट करा
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Top */}
              <div className="p-6 space-y-4">
                
                {/* Badges & Audio button */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="bg-[#F1F8E9] text-[#1B5E20] font-black text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-[#C8E6C9]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#1B5E20]" />
                      {t.verifiedScheme}
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-[11px] font-medium px-2 py-0.5 rounded-full">
                      {scheme.department?.[language] || scheme.department?.mr || ''}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (isSpeaking) {
                        stopSpeaking();
                      } else {
                        const sName = scheme.name?.[language] || scheme.name?.mr || '';
                        const sDesc = scheme.shortDescription?.[language] || scheme.shortDescription?.mr || '';
                        speakText(`${sName}. ${sDesc}`, language);
                      }
                    }}
                    className="p-2 rounded-xl bg-[#F1F8E9] hover:bg-emerald-100 text-[#1B5E20] transition-colors cursor-pointer"
                    title={t.listenAudio}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Scheme Title */}
                <h3
                  onClick={() => handleOpenDetail(scheme)}
                  className="font-black text-lg sm:text-xl text-gray-950 group-hover:text-[#1B5E20] transition-colors cursor-pointer leading-snug"
                >
                  {scheme.name?.[language] || scheme.name?.mr || ''}
                </h3>

                {/* Subsidy Highlight */}
                <div className="bg-[#FFF3E0] p-3.5 rounded-2xl border border-orange-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-orange-900 tracking-wider">
                      {t.subsidyAmount}
                    </span>
                    <div className="font-black text-base text-orange-950">
                      {scheme.subsidyAmountOrPercentage}
                    </div>
                  </div>
                  <span className="bg-white text-orange-900 text-xs font-bold px-3 py-1 rounded-xl shadow-xs border border-orange-200">
                    {scheme.applicationStatus === 'active' ? '🟢 अर्ज सुरू आहेत' : '🟡 लवकरच'}
                  </span>
                </div>

                {/* Short Description */}
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                  {scheme.shortDescription?.[language] || scheme.shortDescription?.mr || ''}
                </p>

                {/* Target Crops & Documents Preview */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-bold text-gray-400">लागू पिके:</span>
                  {scheme.eligibilityCriteria.applicableCrops.slice(0, 3).map((crop, i) => (
                    <span key={i} className="bg-gray-100 text-gray-700 text-[11px] font-medium px-2 py-0.5 rounded-lg">
                      {crop}
                    </span>
                  ))}
                  {scheme.eligibilityCriteria.applicableCrops.length > 3 && (
                    <span className="text-[11px] text-gray-400 font-bold">
                      +{scheme.eligibilityCriteria.applicableCrops.length - 3} इतर
                    </span>
                  )}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-4 bg-[#FAFAFA] border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => handleAskAI(scheme)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B5E20] hover:text-[#2E7D32] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>AI ला विचारा</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenDetail(scheme)}
                    className="bg-white hover:bg-gray-50 text-gray-800 font-bold text-xs px-3.5 py-2 rounded-xl border border-gray-200 transition-colors shadow-xs cursor-pointer"
                  >
                    {t.viewDetails}
                  </button>

                  <button
                    onClick={() => handleStartStepGuide(scheme)}
                    className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all transform active:scale-95 cursor-pointer"
                  >
                    <span>{t.applyStepGuide}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
