import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Mic,
  MicOff,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Volume2,
  FileText,
  Clock,
  ShieldCheck,
  Send,
  Trash2,
  Play,
  Pause
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AgricultureExpert, ConsultationRequest, Language } from '../../types';

interface NewConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedExpert: AgricultureExpert | null;
  onSubmitSuccess: (newConsultation: ConsultationRequest) => void;
}

export const NewConsultationModal: React.FC<NewConsultationModalProps> = ({
  isOpen,
  onClose,
  selectedExpert,
  onSubmitSuccess
}) => {
  const { user, language, t, showToast, speakText } = useApp();

  const [cropName, setCropName] = useState<string>(user.primaryCrops[0] || 'कांदा (Onion)');
  const [issueCategory, setIssueCategory] = useState<string>('पीक संरक्षण (Crop Protection)');
  const [subject, setSubject] = useState<string>('');
  const [queryText, setQueryText] = useState<string>('');
  const [urgency, setUrgency] = useState<'normal' | 'high' | 'urgent'>('high');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Audio Recording State
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioTimer, setAudioTimer] = useState<number>(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioTimerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Reset form when modal opens with a new expert
  useEffect(() => {
    if (isOpen) {
      if (selectedExpert) {
        setSubject(`${cropName} पिकावरील समस्येबाबत सल्ला`);
      }
    } else {
      stopRecording();
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }
      setImagePreview(null);
      setQueryText('');
      setSubject('');
    }
  }, [isOpen, selectedExpert]);

  // Handle Speech Recognition for fast text input
  const startSpeechToText = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showToast('तुमच्या ब्राऊजरमध्ये थेट स्पीच-टू-टेक्स्ट उपलब्ध नाही. कृपया व्हॉईस नोट रेकॉर्ड करा.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = selectedLanguage === 'mr' ? 'mr-IN' : selectedLanguage === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsRecording(true);
        showToast('🎙️ बोला, तुमचे शब्द टाईप होत आहेत...');
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQueryText(prev => (prev ? `${prev} ${transcript}` : transcript));
        setIsRecording(false);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
        showToast('आवाज स्पष्ट ऐकू आला नाही, कृपया पुन्हा प्रयत्न करा.');
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.error(e);
      setIsRecording(false);
    }
  };

  // Live Audio Voice Note Recorder using Web Audio API
  const startVoiceNoteRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setAudioDuration(audioTimer);
        // Stop all audio tracks
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setAudioTimer(0);

      audioTimerIntervalRef.current = setInterval(() => {
        setAudioTimer((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      showToast('मायक्रोफोन परवानगी आवश्यक आहे. कृपया सेटिंग्ज तपासा.');
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    if (audioTimerIntervalRef.current) {
      clearInterval(audioTimerIntervalRef.current);
      audioTimerIntervalRef.current = null;
    }
    setIsRecording(false);
  };

  const deleteRecordedAudio = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
      setAudioDuration(0);
      setAudioTimer(0);
    }
  };

  const toggleAudioPlayback = () => {
    if (!audioUrl) return;
    if (!audioElementRef.current) {
      audioElementRef.current = new Audio(audioUrl);
      audioElementRef.current.onended = () => setIsPlayingAudio(false);
    }

    if (isPlayingAudio) {
      audioElementRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioElementRef.current.play();
      setIsPlayingAudio(true);
    }
  };

  // Image Upload handler
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Form Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedExpert) return;
    if (!queryText.trim() && !audioUrl) {
      showToast('कृपया तुमची समस्या टाईप करा किंवा ऑडिओ मेसेज रेकॉर्ड करा.');
      return;
    }

    const newId = `cons-${Date.now()}`;
    const timestamp = new Date().toISOString();

    const newConsultation: ConsultationRequest = {
      id: newId,
      farmerId: user.id,
      farmerName: user.name,
      farmerPhone: user.phone,
      farmerDistrict: user.district,
      farmerVillage: user.village || 'उरुळी कांचन',
      expertId: selectedExpert.id,
      expertName: selectedExpert.name,
      cropName: cropName,
      subject: subject.trim() || `${cropName} सल्ला विनंती`,
      issueCategory: issueCategory,
      initialQuery: queryText.trim() || '🌾 [शेतकऱ्यांनी व्हॉईस नोट पाठवली आहे - कृपया ऑडिओ ऐका]',
      initialAudioUrl: audioUrl || undefined,
      initialImageUrl: imagePreview || undefined,
      urgency: urgency,
      language: selectedLanguage,
      status: 'pending',
      createdAt: timestamp,
      updatedAt: timestamp,
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderId: user.id,
          senderName: `${user.name} (शेतकरी)`,
          senderRole: 'farmer',
          text: queryText.trim() || 'नमस्कार डॉक्टर साहेब, मी माझा व्हॉईस मेसेज व शेतातील फोटो सोबत जोडला आहे. कृपया उपाय सुचवा.',
          audioUrl: audioUrl || undefined,
          audioDurationSeconds: audioDuration || undefined,
          imageUrl: imagePreview || undefined,
          timestamp: timestamp
        }
      ]
    };

    onSubmitSuccess(newConsultation);
    showToast('✅ तुमची सल्ला विनंती कृषी तज्ज्ञांकडे यशस्वीरित्या पाठवली गेली आहे!');
    onClose();
  };

  if (!isOpen || !selectedExpert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Modal Header */}
        <div className="bg-[#1B5E20] text-white p-5 sm:p-6 flex items-start justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-1">
            <div className="inline-flex items-center gap-1.5 bg-[#F1F8E9] text-[#1B5E20] font-black text-xs px-3 py-0.5 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.verifiedKVK}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              {t.newConsultation}
            </h2>
            <p className="text-emerald-100 text-xs sm:text-sm">
              {selectedExpert.name} ({selectedExpert.institutionOrKVK?.[language] || selectedExpert.institutionOrKVK?.mr || ''})
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Expert Overview Pill */}
          <div className="flex items-center gap-3 bg-[#F1F8E9] p-3 rounded-2xl border border-[#C8E6C9]">
            <img
              src={selectedExpert.avatarUrl}
              alt={selectedExpert.name}
              className="w-12 h-12 rounded-2xl object-cover border border-emerald-300"
            />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-black text-gray-900 truncate">
                {selectedExpert.name}
              </div>
              <div className="text-[11px] text-emerald-800 font-bold">
                {selectedExpert.title?.[language] || selectedExpert.title?.mr || ''}
              </div>
              <div className="text-[10px] text-gray-600">
                📍 {selectedExpert.district} • अनुभव: {selectedExpert.experienceYears} वर्षे • 🆓 मोफत शासकीय सल्ला
              </div>
            </div>
          </div>

          {/* Row 1: Crop Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black text-gray-800 mb-1.5">
                🌾 {t.cropName} *
              </label>
              <select
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white"
                required
              >
                <option value="कांदा (Onion)">कांदा (Onion)</option>
                <option value="सोयाबीन (Soybean)">सोयाबीन (Soybean)</option>
                <option value="कपाशी (Cotton)">कपाशी (Cotton)</option>
                <option value="ऊस (Sugarcane)">ऊस (Sugarcane)</option>
                <option value="द्राक्षे (Grapes)">द्राक्षे (Grapes)</option>
                <option value="डाळिंब (Pomegranate)">डाळिंब (Pomegranate)</option>
                <option value="टोमॅटो (Tomato)">टोमॅटो (Tomato)</option>
                <option value="तूर / कडधान्य (Pulses)">तूर / कडधान्य (Pulses)</option>
                <option value="गहू / मका (Wheat/Maize)">गहू / मका (Wheat/Maize)</option>
                <option value="इतर पीक (Other)">इतर पीक (Other)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-800 mb-1.5">
                🔬 समस्येचा प्रकार *
              </label>
              <select
                value={issueCategory}
                onChange={(e) => setIssueCategory(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white"
                required
              >
                <option value="पीक संरक्षण व कीड (Crop Protection & Pests)">पीक संरक्षण व कीड (Crop Protection & Pests)</option>
                <option value="बुरशीजन्य रोग व करपा (Fungal Disease & Blight)">बुरशीजन्य रोग व करपा (Fungal Disease & Blight)</option>
                <option value="मृद व खत व्यवस्थापन (Soil & Nutrition)">मृद व खत व्यवस्थापन (Soil & Nutrition)</option>
                <option value="सिंचन व ठिबक (Irrigation & Drip)">सिंचन व ठिबक (Irrigation & Drip)</option>
                <option value="सेंद्रिय औषधोपचार (Organic Remedies)">सेंद्रिय औषधोपचार (Organic Remedies)</option>
                <option value="फळ छाटणी व वाढ (Pruning & Growth)">फळ छाटणी व वाढ (Pruning & Growth)</option>
              </select>
            </div>
          </div>

          {/* Subject Line */}
          <div>
            <label className="block text-xs font-black text-gray-800 mb-1.5">
              📝 विषय / प्रमुख अडचण *
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="उदा. कांद्याच्या पानांवर पिवळे व जांभळे चट्टे पडत आहेत..."
              className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white"
              required
            />
          </div>

          {/* Query Text Area with Voice Speech-to-Text Button */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-black text-gray-800">
                💬 समस्येचे सविस्तर वर्णन
              </label>
              <button
                type="button"
                onClick={isRecording ? stopRecording : startSpeechToText}
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-xl transition-all cursor-pointer ${
                  isRecording
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-[#F1F8E9] hover:bg-[#E8F5E9] text-[#1B5E20] border border-[#C8E6C9]'
                }`}
              >
                <Mic className="w-3.5 h-3.5" />
                <span>{isRecording ? 'थांबवा' : '🎤 बोलून टाईप करा'}</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="तुमच्या पिकाची लक्षणे, खतांचा वापर, सिंचन आणि वातावरणातील बदल येथे सविस्तर लिहा..."
              className="w-full bg-[#FAFAFA] border border-gray-300 rounded-2xl p-3.5 text-xs font-medium text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white leading-relaxed"
            />
          </div>

          {/* Voice Audio Note Recorder Section */}
          <div className="bg-[#FAFAFA] p-4 rounded-2xl border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">🎙️</span>
                <div>
                  <span className="text-xs font-black text-gray-900">
                    {t.voiceConsultation} (व्हॉईस संदेश)
                  </span>
                  <p className="text-[11px] text-gray-500">
                    टाईप करण्याऐवजी स्वतःच्या आवाजात थेट तज्ज्ञांना समस्या सांगा.
                  </p>
                </div>
              </div>
            </div>

            {/* Recorder Controls */}
            {!audioUrl ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={isRecording ? stopRecording : startVoiceNoteRecording}
                  className={`flex-1 py-3 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer ${
                    isRecording
                      ? 'bg-red-600 text-white animate-pulse'
                      : 'bg-[#1B5E20] hover:bg-[#2E7D32] text-white'
                  }`}
                >
                  {isRecording ? (
                    <>
                      <MicOff className="w-4 h-4" />
                      <span>{t.recordingActive} ({audioTimer}s) - क्लिक करून पूर्ण करा</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 text-amber-300" />
                      <span>{t.recordVoiceNote}</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-emerald-200">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleAudioPlayback}
                    className="w-9 h-9 rounded-full bg-[#1B5E20] text-white flex items-center justify-center shadow-xs cursor-pointer"
                  >
                    {isPlayingAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <div>
                    <div className="text-xs font-bold text-gray-900">
                      रेकॉर्ड केलेला व्हॉईस संदेश ({audioDuration || audioTimer} सेकंद)
                    </div>
                    <div className="text-[10px] text-emerald-700 font-semibold">
                      🟢 ऑडिओ पाठवण्यासाठी तयार
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={deleteRecordedAudio}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                  title="हटवा"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Photo Attachment Section */}
          <div>
            <label className="block text-xs font-black text-gray-800 mb-1.5">
              📸 पिकाच्या पानाचा / रोगाचा फोटो जोडा (शिफारस केलेले)
            </label>

            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />

            {!imagePreview ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 hover:border-[#1B5E20] bg-[#FAFAFA] hover:bg-[#F1F8E9] p-4 rounded-2xl text-center cursor-pointer transition-all space-y-1"
              >
                <Upload className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="text-xs font-bold text-gray-700">
                  फोटो अपलोड करण्यासाठी क्लिक करा (किंवा कॅमेरा उघडा)
                </div>
                <div className="text-[10px] text-gray-500">
                  JPG, PNG स्वरूप (कमाल ५ MB)
                </div>
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden border border-emerald-300 max-w-xs">
                <img
                  src={imagePreview}
                  alt="Crop issue preview"
                  className="w-full h-36 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImagePreview(null)}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Urgency & Preferred Language */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-xs font-black text-gray-800 mb-1.5">
                ⚡ तातडी (Urgency)
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'normal', label: 'सामान्य' },
                  { id: 'high', label: 'महत्त्वाचे' },
                  { id: 'urgent', label: 'अतितातडी 🚨' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setUrgency(item.id as any)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      urgency === item.id
                        ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-xs'
                        : 'bg-[#FAFAFA] text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-gray-800 mb-1.5">
                🌐 संवादाची भाषा
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'mr', label: 'मराठी' },
                  { id: 'hi', label: 'हिन्दी' },
                  { id: 'en', label: 'English' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedLanguage(item.id as any)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedLanguage === item.id
                        ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-xs'
                        : 'bg-[#FAFAFA] text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy & Log Guarantee */}
          <div className="bg-[#F1F8E9] p-3 rounded-xl border border-[#C8E6C9] flex items-center gap-2 text-[11px] text-emerald-950">
            <ShieldCheck className="w-4 h-4 text-[#1B5E20] shrink-0" />
            <span>
              सर्व सल्ला संवाद व प्रिस्क्रिप्शन सुरक्षितपणे तुमच्या खात्यात जतन केले जातील. भविष्यात कधीही पाहता येतील.
            </span>
          </div>

          {/* Submit Action Buttons */}
          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white px-6 py-2.5 rounded-xl font-black text-xs flex items-center gap-2 shadow-md transition-all transform active:scale-95 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t.sendConsultation}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
