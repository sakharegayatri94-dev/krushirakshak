import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Mic,
  Volume2,
  VolumeX,
  Phone,
  MessageSquare,
  ShieldCheck,
  Award,
  Star,
  MapPin,
  Clock,
  Sparkles,
  UserCheck,
  Stethoscope,
  ChevronRight,
  Plus,
  BookOpen,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AgricultureExpert, ConsultationRequest, ExpertReview, Language } from '../../types';
import { INITIAL_EXPERTS, INITIAL_CONSULTATIONS, INITIAL_REVIEWS } from '../../data/expertData';
import { NewConsultationModal } from './NewConsultationModal';
import { ConsultationThreadModal } from './ConsultationThreadModal';
import { RateExpertModal } from './RateExpertModal';

export const ExpertConsultationView: React.FC = () => {
  const { user, language, t, showToast, speakText, stopSpeaking, isSpeaking, openVoiceAssistant, setActiveTab } = useApp();

  // Active Sub-Tab
  const [activeSubTab, setActiveSubTab] = useState<'experts' | 'myConsultations' | 'reviews'>('experts');

  // Data State with LocalStorage persistence
  const [experts, setExperts] = useState<AgricultureExpert[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('krushi_experts_v1');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return INITIAL_EXPERTS;
  });

  const [consultations, setConsultations] = useState<ConsultationRequest[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('krushi_consultations_v1');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return INITIAL_CONSULTATIONS;
  });

  const [reviews, setReviews] = useState<ExpertReview[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('krushi_reviews_v1');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return INITIAL_REVIEWS;
  });

  // Save to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem('krushi_experts_v1', JSON.stringify(experts));
  }, [experts]);

  useEffect(() => {
    localStorage.setItem('krushi_consultations_v1', JSON.stringify(consultations));
  }, [consultations]);

  useEffect(() => {
    localStorage.setItem('krushi_reviews_v1', JSON.stringify(reviews));
  }, [reviews]);

  // Filtering & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('');
  const [selectedSort, setSelectedSort] = useState<'rating' | 'experience' | 'consultations'>('rating');

  // Modals state
  const [selectedExpertForNew, setSelectedExpertForNew] = useState<AgricultureExpert | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState<boolean>(false);

  const [selectedConsultationThread, setSelectedConsultationThread] = useState<ConsultationRequest | null>(null);
  const [isThreadModalOpen, setIsThreadModalOpen] = useState<boolean>(false);

  const [selectedConsultationForRating, setSelectedConsultationForRating] = useState<ConsultationRequest | null>(null);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState<boolean>(false);

  // Filtered Experts calculation
  const filteredExperts = experts.filter((expert) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      expert.name?.toLowerCase().includes(q) ||
      expert.district?.toLowerCase().includes(q) ||
      expert.title?.mr?.toLowerCase().includes(q) ||
      expert.title?.en?.toLowerCase().includes(q) ||
      expert.institutionOrKVK?.mr?.toLowerCase().includes(q) ||
      expert.institutionOrKVK?.en?.toLowerCase().includes(q) ||
      expert.bio?.mr?.toLowerCase().includes(q) ||
      expert.bio?.en?.toLowerCase().includes(q);

    const matchesDistrict = !selectedDistrict || expert.district?.includes(selectedDistrict);
    const matchesSpec = !selectedSpecialization || expert.specializations?.includes(selectedSpecialization);

    return matchesSearch && matchesDistrict && matchesSpec;
  }).sort((a, b) => {
    if (selectedSort === 'rating') return b.rating - a.rating;
    if (selectedSort === 'experience') return b.experienceYears - a.experienceYears;
    return b.totalConsultations - a.totalConsultations;
  });

  // Handler for creating a new consultation
  const handleConsultationSuccess = (newConsultation: ConsultationRequest) => {
    setConsultations((prev) => [newConsultation, ...prev]);
    // Also increment expert's consultation count
    setExperts((prev) =>
      prev.map((exp) =>
        exp.id === newConsultation.expertId
          ? { ...exp, totalConsultations: exp.totalConsultations + 1 }
          : exp
      )
    );
    // Switch to consultations tab and open thread
    setActiveSubTab('myConsultations');
    setSelectedConsultationThread(newConsultation);
    setIsThreadModalOpen(true);
  };

  // Handler for updating a consultation thread
  const handleUpdateConsultation = (updated: ConsultationRequest) => {
    setConsultations((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
    setSelectedConsultationThread(updated);
  };

  // Handler for rating an expert
  const handleSubmitRating = (
    consultationId: string,
    expertId: string,
    ratingData: { score: number; feedback: string; tags: string[] }
  ) => {
    const ratedAt = new Date().toISOString();
    
    // Update consultation
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === consultationId
          ? {
              ...c,
              rating: {
                ...ratingData,
                ratedAt
              }
            }
          : c
      )
    );

    // Add new review entry
    const newRev: ExpertReview = {
      id: `rev-${Date.now()}`,
      expertId: expertId,
      farmerName: user.name,
      farmerDistrict: user.district,
      rating: ratingData.score,
      comment: ratingData.feedback,
      tags: ratingData.tags,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews((prev) => [newRev, ...prev]);

    // Recalculate expert aggregate rating
    setExperts((prev) =>
      prev.map((exp) => {
        if (exp.id === expertId) {
          const totalNewReviews = exp.totalReviews + 1;
          const newAvg = Number(
            ((exp.rating * exp.totalReviews + ratingData.score) / totalNewReviews).toFixed(2)
          );
          return {
            ...exp,
            rating: newAvg,
            totalReviews: totalNewReviews
          };
        }
        return exp;
      })
    );

    if (selectedConsultationThread && selectedConsultationThread.id === consultationId) {
      setSelectedConsultationThread({
        ...selectedConsultationThread,
        rating: { ...ratingData, ratedAt }
      });
    }
  };

  // Specialization filter items
  const specializationsList = [
    { id: '', label: `🌱 ${t.allSpecializations}` },
    { id: 'crop_protection', label: '🛡️ पीक संरक्षण व कीटकशास्त्र' },
    { id: 'soil_nutrition', label: '🧪 मृदशास्त्र व खत व्यवस्थापन' },
    { id: 'horticulture', label: '🍇 फलोत्पादन (द्राक्ष/डाळिंब)' },
    { id: 'sugarcane_cash_crops', label: '🎋 ऊस व बागायती पिके' },
    { id: 'organic_farming', label: '🌿 सेंद्रिय शेती व जैविक औषधे' },
    { id: 'irrigation_fertigation', label: '💧 सिंचन व ठिबक तंत्रज्ञान' }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            stopSpeaking();
            setActiveTab('home');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-950 border border-emerald-200 font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer select-none"
          title="मुख्य पानावर परत जा / Back to Home"
        >
          <ArrowLeft className="w-4 h-4 text-[#1B5E20] stroke-[2.5]" />
          <span>{language === 'mr' ? 'मागे (मुख्य पान)' : language === 'hi' ? 'वापस (होम)' : 'Back to Home'}</span>
        </button>
      </div>

      {/* Hero Header Banner */}
      <div className="bg-[#1B5E20] rounded-3xl text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-10">
          <Stethoscope className="w-80 h-80 text-white" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#F1F8E9] text-[#1B5E20] font-black text-xs px-3 py-1 rounded-full shadow-sm border border-[#C8E6C9]">
            <ShieldCheck className="w-4 h-4" />
            <span>महाराष्ट्र कृषी विद्यापीठे व KVK अधिकृत शास्त्रज्ञ नेटवर्क</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {t.expertConsultation}
          </h1>

          <p className="text-emerald-100 text-xs sm:text-base font-normal leading-relaxed">
            {t.expertConsultationDesc}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                if (experts.length > 0) {
                  setSelectedExpertForNew(experts[0]);
                  setIsNewModalOpen(true);
                }
              }}
              className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-sm px-5 py-3 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.newConsultation}</span>
            </button>

            <button
              onClick={() => openVoiceAssistant({ initialPrompt: 'माझ्या पिकासाठी स्थानिक कृषी शास्त्रज्ञांचा सल्ला कसा घ्यावा?' })}
              className="bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-5 py-3 rounded-2xl border border-white/20 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>🎤 AI व्हॉईस सहाय्यक</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-gray-200 shadow-xs max-w-xl mx-auto overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('experts')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === 'experts'
              ? 'bg-[#1B5E20] text-white shadow-xs'
              : 'text-gray-700 hover:bg-[#F1F8E9]'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>{t.findExperts} ({filteredExperts.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('myConsultations')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === 'myConsultations'
              ? 'bg-[#1B5E20] text-white shadow-xs'
              : 'text-gray-700 hover:bg-[#F1F8E9]'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>{t.myConsultations}</span>
          <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-2 py-0.2 rounded-full">
            {consultations.length}
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('reviews')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === 'reviews'
              ? 'bg-[#1B5E20] text-white shadow-xs'
              : 'text-gray-700 hover:bg-[#F1F8E9]'
          }`}
        >
          <Star className="w-4 h-4" />
          <span>{t.topReviews} ({reviews.length})</span>
        </button>
      </div>

      {/* TAB 1: FIND EXPERTS */}
      {activeSubTab === 'experts' && (
        <div className="space-y-6">
          
          {/* Filter & Search Bar */}
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="तज्ज्ञांचे नाव, जिल्हा, पीक किंवा संस्था शोधा (उदा. बारामती KVK, डाळिंब, कांदा, राहुरी)..."
                className="w-full bg-[#FAFAFA] border border-gray-200 rounded-2xl pl-12 pr-4 py-3 text-xs sm:text-sm font-semibold text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white transition-all"
              />
            </div>

            {/* Dropdown Filters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* District Filter */}
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-800 outline-none focus:border-[#1B5E20]"
              >
                <option value="">📍 {t.allDistricts}</option>
                <option value="पुणे">पुणे (Pune)</option>
                <option value="नाशिक">नाशिक (Nashik)</option>
                <option value="सोलापूर">सोलापूर (Solapur)</option>
                <option value="कोल्हापूर">कोल्हापूर (Kolhapur)</option>
                <option value="अहमदनगर">अहमदनगर (Ahmednagar)</option>
                <option value="अमरावती">अमरावती (Amravati)</option>
                <option value="छत्रपती संभाजीनगर">छत्रपती संभाजीनगर (Aurangabad)</option>
                <option value="नागपूर">नागपूर (Nagpur)</option>
              </select>

              {/* Specialization Filter */}
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-800 outline-none focus:border-[#1B5E20]"
              >
                {specializationsList.map((spec) => (
                  <option key={spec.id} value={spec.id}>
                    {spec.label}
                  </option>
                ))}
              </select>

              {/* Sort By Filter */}
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value as any)}
                className="bg-[#FAFAFA] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-800 outline-none focus:border-[#1B5E20]"
              >
                <option value="rating">⭐ सर्वोच्च रेटिंग (Highest Rated)</option>
                <option value="experience">🎖️ सर्वाधिक अनुभव (Most Experienced)</option>
                <option value="consultations">💬 सर्वाधिक सल्ला सत्रे (Most Consultations)</option>
              </select>
            </div>
          </div>

          {/* Experts Grid */}
          {filteredExperts.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#F1F8E9] text-[#1B5E20] flex items-center justify-center mx-auto text-2xl font-black">
                👨‍🌾
              </div>
              <h3 className="font-bold text-lg text-gray-900">कोणतेही कृषी तज्ज्ञ सापडले नाहीत</h3>
              <p className="text-gray-500 text-xs max-w-md mx-auto">
                निवडलेल्या जिल्ह्यासाठी किंवा तज्ज्ञतेसाठी शोध परिणाम उपलब्ध नाहीत. सर्व जिल्हे निवडून पुन्हा तपासा.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDistrict('');
                  setSelectedSpecialization('');
                }}
                className="bg-[#1B5E20] text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
              >
                सर्व फिल्टर्स रीसेट करा
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExperts.map((expert) => (
                <div
                  key={expert.id}
                  className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Content Top */}
                  <div className="p-6 space-y-4">
                    
                    {/* Badges Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="bg-[#F1F8E9] text-[#1B5E20] font-black text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-[#C8E6C9]">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#1B5E20]" />
                          {t.verifiedKVK}
                        </span>
                        <span className="bg-amber-100 text-amber-900 font-extrabold text-[11px] px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current text-amber-500" />
                          <span>{expert.rating} ({expert.totalReviews})</span>
                        </span>
                      </div>

                      {/* Audio listen for bio */}
                      <button
                        onClick={() => {
                          if (isSpeaking) {
                            stopSpeaking();
                          } else {
                            const expTitle = expert.title?.[language] || expert.title?.mr || '';
                            const expBio = expert.bio?.[language] || expert.bio?.mr || '';
                            speakText(`${expert.name}. ${expTitle}. ${expBio}`, language);
                          }
                        }}
                        className="p-2 rounded-xl bg-[#F1F8E9] hover:bg-emerald-100 text-[#1B5E20] transition-colors cursor-pointer"
                        title="तज्ज्ञांची माहिती ऐका"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Profile Header */}
                    <div className="flex items-start gap-3.5">
                      <img
                        src={expert.avatarUrl}
                        alt={expert.name}
                        className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-200 shadow-xs group-hover:scale-105 transition-transform"
                      />
                      <div className="space-y-1 min-w-0">
                        <h3 className="font-black text-base sm:text-lg text-gray-900 group-hover:text-[#1B5E20] transition-colors leading-snug">
                          {expert.name}
                        </h3>
                        <p className="text-xs font-bold text-[#1B5E20]">
                          {expert.title?.[language] || expert.title?.mr}
                        </p>
                        <div className="text-[11px] text-gray-500 flex items-center gap-1 font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <span className="truncate">{expert.district} • {expert.institutionOrKVK?.[language] || expert.institutionOrKVK?.mr}</span>
                        </div>
                      </div>
                    </div>

                    {/* Stats Pill */}
                    <div className="bg-[#FAFAFA] p-3 rounded-2xl border border-gray-100 grid grid-cols-3 gap-2 text-center text-xs">
                      <div>
                        <div className="font-extrabold text-gray-900">{expert.experienceYears} वर्षे</div>
                        <div className="text-[10px] text-gray-500">अनुभव</div>
                      </div>
                      <div className="border-x border-gray-200">
                        <div className="font-extrabold text-emerald-800">{expert.totalConsultations}+</div>
                        <div className="text-[10px] text-gray-500">सल्ला सत्रे</div>
                      </div>
                      <div>
                        <div className="font-extrabold text-[#1B5E20]">
                          {expert.consultationFee === 0 ? 'मोफत' : `₹${expert.consultationFee}`}
                        </div>
                        <div className="text-[10px] text-gray-500">शासकीय फी</div>
                      </div>
                    </div>

                    {/* Bio snippet */}
                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed font-normal">
                      {expert.bio?.[language] || expert.bio?.mr}
                    </p>

                    {/* Badges tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {expert.badges.map((b, i) => (
                        <span key={i} className="bg-emerald-50 text-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-emerald-100">
                          {b}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 py-4 bg-[#FAFAFA] border-t border-gray-100 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${expert.phone}`}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-50 text-gray-800 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 transition-colors shadow-2xs"
                      title="थेट कॉल करा"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1B5E20]" />
                      <span>{t.callNow}</span>
                    </a>

                    <button
                      onClick={() => {
                        setSelectedExpertForNew(expert);
                        setIsNewModalOpen(true);
                      }}
                      className="flex-1 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all transform active:scale-95 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{t.consultNow} (ऑडिओ/टेक्स्ट)</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MY CONSULTATIONS */}
      {activeSubTab === 'myConsultations' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-200">
            <div>
              <h3 className="font-black text-base text-gray-900">
                {t.myConsultations} व नोंदणीकृत इतिहास (Audit Log)
              </h3>
              <p className="text-xs text-gray-500">
                सर्व सल्ला संवाद व प्रिस्क्रिप्शन शासकीय मानकांनुसार सुरक्षित जतन केले आहेत.
              </p>
            </div>
            <button
              onClick={() => {
                if (experts.length > 0) {
                  setSelectedExpertForNew(experts[0]);
                  setIsNewModalOpen(true);
                }
              }}
              className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.newConsultation}</span>
            </button>
          </div>

          {consultations.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-3">
              <MessageSquare className="w-12 h-12 text-gray-300 mx-auto" />
              <h4 className="font-bold text-gray-800">कोणताही सल्ला संवाद उपलब्ध नाही</h4>
              <p className="text-xs text-gray-500">
                स्थानिक कृषी शास्त्रज्ञांना व्हॉईस किंवा टेक्स्टद्वारे पहिला प्रश्न विचारा.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {consultations.map((cons) => (
                <div
                  key={cons.id}
                  onClick={() => {
                    setSelectedConsultationThread(cons);
                    setIsThreadModalOpen(true);
                  }}
                  className="bg-white p-5 rounded-3xl border border-gray-200 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="bg-[#F1F8E9] text-[#1B5E20] font-black text-xs px-2.5 py-0.5 rounded-full border border-[#C8E6C9]">
                        🌾 {cons.cropName}
                      </span>
                      <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {cons.issueCategory}
                      </span>
                      <span
                        className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                          cons.status === 'resolved'
                            ? 'bg-emerald-100 text-emerald-950'
                            : cons.status === 'in_progress'
                            ? 'bg-amber-100 text-amber-950'
                            : 'bg-blue-100 text-blue-950'
                        }`}
                      >
                        {cons.status === 'resolved'
                          ? '✅ सल्ला पूर्ण'
                          : cons.status === 'in_progress'
                          ? '🟡 संवाद सुरू'
                          : '🔵 नवीन विनंती'}
                      </span>
                      {cons.rating && (
                        <span className="bg-amber-100 text-amber-950 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          ★ {cons.rating.score}/5 दिलेले मानांकन
                        </span>
                      )}
                    </div>

                    <h4 className="font-black text-base text-gray-900 group-hover:text-[#1B5E20] transition-colors">
                      {cons.subject}
                    </h4>

                    <p className="text-xs text-gray-600 line-clamp-1">
                      {cons.initialQuery}
                    </p>

                    <div className="flex items-center gap-3 text-[11px] text-gray-500 font-semibold pt-1">
                      <span>👨‍🌾 {cons.farmerName}</span>
                      <span>•</span>
                      <span>🔬 {cons.expertName}</span>
                      <span>•</span>
                      <span>📅 {new Date(cons.updatedAt).toLocaleDateString('mr-IN')}</span>
                      <span>•</span>
                      <span>💬 {cons.messages.length} संदेश</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button className="bg-[#F1F8E9] group-hover:bg-[#1B5E20] text-[#1B5E20] group-hover:text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5">
                      <span>संवाद उघडा</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: RATINGS & REVIEWS */}
      {activeSubTab === 'reviews' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 font-black text-xs px-3 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                <span>शेतकरी पडताळणी अभिप्राय</span>
              </div>
              <h3 className="font-black text-xl text-gray-900">
                महाराष्ट्रातील शेतकऱ्यांचे अधिकृत अनुभव व रेटिंग
              </h3>
              <p className="text-xs text-gray-600 max-w-xl">
                कृषी शास्त्रज्ञ व KVK तज्ज्ञांच्या सल्ल्याने शेतकऱ्यांचे झालेले उत्पादन फायदे, खर्चातील बचत व पिकांचे रोग नियंत्रण.
              </p>
            </div>

            <div className="bg-[#F1F8E9] p-4 rounded-2xl border border-[#C8E6C9] text-center shrink-0">
              <div className="text-3xl font-black text-[#1B5E20]">४.८९ / ५</div>
              <div className="flex justify-center text-amber-400 text-sm my-1">
                ★★★★★
              </div>
              <div className="text-[11px] text-gray-600 font-bold">
                एकूण {reviews.length}+ शेतकऱ्यांची पडताळलेली पुनरावलोकने
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((rev) => {
              const matchedExpert = experts.find((e) => e.id === rev.expertId);
              return (
                <div
                  key={rev.id}
                  className="bg-white p-5 rounded-3xl border border-gray-200 shadow-xs space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-400 font-bold text-sm">
                        {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                      </div>
                      <span className="text-[11px] text-gray-400 font-semibold">{rev.date}</span>
                    </div>

                    <p className="text-xs font-semibold text-gray-900 italic leading-relaxed">
                      "{rev.comment}"
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {rev.tags.map((t, idx) => (
                        <span key={idx} className="bg-[#F1F8E9] text-[#1B5E20] text-[10px] font-bold px-2 py-0.5 rounded-md border border-[#C8E6C9]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                    <div className="font-bold text-gray-800">
                      👨‍🌾 {rev.farmerName} <span className="text-gray-400">({rev.farmerDistrict})</span>
                    </div>
                    {matchedExpert && (
                      <div className="text-[11px] text-emerald-800 font-bold">
                        🔬 {matchedExpert.name.split(' ')[0]} {matchedExpert.name.split(' ')[1]}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODALS */}
      <NewConsultationModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        selectedExpert={selectedExpertForNew}
        onSubmitSuccess={handleConsultationSuccess}
      />

      <ConsultationThreadModal
        isOpen={isThreadModalOpen}
        onClose={() => setIsThreadModalOpen(false)}
        consultation={selectedConsultationThread}
        onUpdateConsultation={handleUpdateConsultation}
        onOpenRating={(cons) => {
          setSelectedConsultationForRating(cons);
          setIsRatingModalOpen(true);
        }}
      />

      <RateExpertModal
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        consultation={selectedConsultationForRating}
        onSubmitRating={handleSubmitRating}
      />

    </div>
  );
};
