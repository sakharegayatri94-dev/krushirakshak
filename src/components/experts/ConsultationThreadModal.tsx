import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  ShieldCheck,
  Award,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Play,
  Pause,
  Upload,
  FileText,
  Star,
  Printer,
  ChevronDown,
  ChevronUp,
  Share2,
  Stethoscope,
  Plus
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  ConsultationRequest,
  ConsultationMessage,
  ConsultationPrescription,
  Language
} from '../../types';

interface ConsultationThreadModalProps {
  isOpen: boolean;
  onClose: () => void;
  consultation: ConsultationRequest | null;
  onUpdateConsultation: (updated: ConsultationRequest) => void;
  onOpenRating: (consultation: ConsultationRequest) => void;
}

export const ConsultationThreadModal: React.FC<ConsultationThreadModalProps> = ({
  isOpen,
  onClose,
  consultation,
  onUpdateConsultation,
  onOpenRating
}) => {
  const { user, language, t, showToast, speakText, stopSpeaking, isSpeaking } = useApp();

  const [replyText, setReplyText] = useState<string>('');
  const [replyImage, setReplyImage] = useState<string | null>(null);

  // Voice Note State
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioTimer, setAudioTimer] = useState<number>(0);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  // Expert Prescription Creator State (when logged in as expert)
  const [isAddingPrescription, setIsAddingPrescription] = useState<boolean>(false);
  const [prescDiagnosis, setPrescDiagnosis] = useState<string>('');
  const [prescInputs, setPrescInputs] = useState<string>('');
  const [prescDosage, setPrescDosage] = useState<string>('');
  const [prescPrecautions, setPrescPrecautions] = useState<string>('');
  const [prescFollowUp, setPrescFollowUp] = useState<number>(7);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioTimerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioElementMap = useRef<{ [key: string]: HTMLAudioElement }>({});
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, consultation?.messages?.length]);

  if (!isOpen || !consultation) return null;

  const isUserExpert = user.role === 'expert';

  // Voice note recording logic
  const startRecording = async () => {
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
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setAudioTimer(0);

      audioTimerIntervalRef.current = setInterval(() => {
        setAudioTimer((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error(err);
      showToast('मायक्रोफोन परवानगी उपलब्ध नाही.');
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
    if (audioTimerIntervalRef.current) {
      clearInterval(audioTimerIntervalRef.current);
      audioTimerIntervalRef.current = null;
    }
    setIsRecording(false);
  };

  const toggleAudioPlay = (msgId: string, url: string) => {
    if (playingAudioId === msgId) {
      audioElementMap.current[msgId]?.pause();
      setPlayingAudioId(null);
    } else {
      if (playingAudioId && audioElementMap.current[playingAudioId]) {
        audioElementMap.current[playingAudioId].pause();
      }
      if (!audioElementMap.current[msgId]) {
        const audio = new Audio(url);
        audio.onended = () => setPlayingAudioId(null);
        audioElementMap.current[msgId] = audio;
      }
      audioElementMap.current[msgId].play();
      setPlayingAudioId(msgId);
    }
  };

  // Image Upload handler
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReplyImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Send message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!replyText.trim() && !audioUrl && !isAddingPrescription) {
      showToast('कृपया संदेश लिहा किंवा व्हॉईस नोट रेकॉर्ड करा.');
      return;
    }

    const timestamp = new Date().toISOString();
    let prescription: ConsultationPrescription | undefined = undefined;

    if (isAddingPrescription && prescDiagnosis.trim()) {
      prescription = {
        diagnosis: {
          mr: prescDiagnosis,
          hi: prescDiagnosis,
          en: prescDiagnosis
        },
        recommendedSpraysOrInputs: prescInputs
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        dosageInstructions: {
          mr: prescDosage,
          hi: prescDosage,
          en: prescDosage
        },
        precautions: {
          mr: prescPrecautions,
          hi: prescPrecautions,
          en: prescPrecautions
        },
        followUpDays: prescFollowUp
      };
    }

    const newMessage: ConsultationMessage = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      senderName: isUserExpert ? `${user.name} (कृषी तज्ज्ञ)` : `${user.name} (शेतकरी)`,
      senderRole: isUserExpert ? 'expert' : 'farmer',
      text: replyText.trim() || (prescription ? 'अधिकृत कृषी प्रिस्क्रिप्शन जारी केले आहे.' : 'व्हॉईस संदेश पाठवला आहे.'),
      audioUrl: audioUrl || undefined,
      audioDurationSeconds: audioTimer || undefined,
      imageUrl: replyImage || undefined,
      prescription: prescription,
      timestamp: timestamp
    };

    const updatedConsultation: ConsultationRequest = {
      ...consultation,
      status: isUserExpert ? 'resolved' : 'in_progress',
      updatedAt: timestamp,
      messages: [...consultation.messages, newMessage]
    };

    onUpdateConsultation(updatedConsultation);

    // Reset fields
    setReplyText('');
    setReplyImage(null);
    setAudioUrl(null);
    setAudioTimer(0);
    setIsAddingPrescription(false);
    setPrescDiagnosis('');
    setPrescInputs('');
    setPrescDosage('');
    setPrescPrecautions('');

    showToast(isUserExpert ? '✅ तज्ज्ञ सल्ला व प्रिस्क्रिप्शन पाठवले गेले!' : '✅ तुमचा संदेश पाठवला गेला!');
  };

  // Mark status resolved
  const toggleResolvedStatus = () => {
    const newStatus = consultation.status === 'resolved' ? 'in_progress' : 'resolved';
    const updated: ConsultationRequest = {
      ...consultation,
      status: newStatus,
      updatedAt: new Date().toISOString()
    };
    onUpdateConsultation(updated);
    showToast(newStatus === 'resolved' ? '✅ समस्या सोडवली म्हणून चिन्हांकित केले.' : 'परामर्श पुन्हा सुरू केला.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh] my-4 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="bg-[#1B5E20] text-white p-4 sm:p-5 flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-xl font-bold">
              🌾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-200">
                  {consultation.cropName} • {consultation.issueCategory}
                </span>
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                    consultation.status === 'resolved'
                      ? 'bg-emerald-400 text-emerald-950'
                      : consultation.status === 'in_progress'
                      ? 'bg-amber-400 text-amber-950'
                      : 'bg-blue-200 text-blue-950'
                  }`}
                >
                  {consultation.status === 'resolved'
                    ? '✅ सल्ला पूर्ण (Resolved)'
                    : consultation.status === 'in_progress'
                    ? '🟡 संवाद सुरू (In Progress)'
                    : '🔵 नवीन विनंती (Pending)'}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-white truncate max-w-md">
                {consultation.subject}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {consultation.status === 'resolved' && !consultation.rating && (
              <button
                onClick={() => onOpenRating(consultation)}
                className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-xs px-3.5 py-1.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{t.rateExpert}</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Security & Participants Sub-Bar */}
        <div className="bg-[#F1F8E9] px-5 py-2.5 border-b border-[#C8E6C9] flex flex-wrap items-center justify-between text-xs text-emerald-950 gap-2">
          <div className="flex items-center gap-4">
            <span className="font-bold">
              👨‍🌾 शेतकरी: <span className="text-gray-900 font-black">{consultation.farmerName}</span> ({consultation.farmerDistrict})
            </span>
            <span className="text-gray-300">|</span>
            <span className="font-bold">
              🔬 कृषी तज्ज्ञ: <span className="text-[#1B5E20] font-black">{consultation.expertName}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-emerald-800 font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1B5E20]" />
            <span>🔒 अधिकृत सुरक्षित शासकीय सल्ला संवाद (Encrypted Log)</span>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#FAFAFA]">
          
          {/* Initial Query Box */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-[11px] text-gray-500">
              <span className="font-bold text-gray-700">📌 मुख्य समस्या सारांश</span>
              <span>{new Date(consultation.createdAt).toLocaleDateString('mr-IN', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <p className="text-xs font-semibold text-gray-900 leading-relaxed">
              {consultation.initialQuery}
            </p>
            {consultation.initialImageUrl && (
              <div className="mt-2 rounded-xl overflow-hidden max-w-xs border border-gray-200">
                <img
                  src={consultation.initialImageUrl}
                  alt="Crop Issue"
                  className="w-full h-40 object-cover"
                />
              </div>
            )}
          </div>

          {/* Messages Loop */}
          {consultation.messages.map((msg) => {
            const isMe = msg.senderId === user.id;
            const isExpertSender = msg.senderRole === 'expert';

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} space-y-1`}
              >
                {/* Sender Tag */}
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500 px-1">
                  <span className="font-bold text-gray-800">{msg.senderName}</span>
                  <span>•</span>
                  <span>{new Date(msg.timestamp).toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                {/* Message Bubble Container */}
                <div
                  className={`max-w-xl rounded-3xl p-4 sm:p-5 shadow-xs space-y-3 ${
                    isExpertSender
                      ? 'bg-white border-2 border-emerald-600/30 text-gray-900'
                      : isMe
                      ? 'bg-[#1B5E20] text-white'
                      : 'bg-white border border-gray-200 text-gray-900'
                  }`}
                >
                  {/* Expert Badge if from expert */}
                  {isExpertSender && (
                    <div className="flex items-center justify-between border-b border-emerald-100 pb-2 mb-1">
                      <div className="inline-flex items-center gap-1 bg-[#F1F8E9] text-[#1B5E20] font-black text-[10px] px-2.5 py-0.5 rounded-full border border-[#C8E6C9]">
                        <Award className="w-3.5 h-3.5 text-[#1B5E20]" />
                        <span>प्रमाणित कृषी तज्ज्ञ सल्ला (Official Advisory)</span>
                      </div>

                      {/* Text-to-Speech Button */}
                      <button
                        onClick={() => {
                          if (isSpeaking) {
                            stopSpeaking();
                          } else {
                            const dose = msg.prescription?.dosageInstructions?.[language] || msg.prescription?.dosageInstructions?.mr || '';
                            speakText(msg.text + (dose ? ` शिफारस: ${dose}` : ''), language);
                          }
                        }}
                        className="p-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#1B5E20] transition-colors cursor-pointer"
                        title="सल्ला ऐका"
                      >
                        {isSpeaking ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4 text-[#1B5E20]" />}
                      </button>
                    </div>
                  )}

                  {/* Message Text */}
                  <div className={`text-xs sm:text-sm font-medium leading-relaxed ${isMe && !isExpertSender ? 'text-emerald-50' : 'text-gray-900'}`}>
                    {msg.text}
                  </div>

                  {/* Voice Note Player if audio message */}
                  {msg.audioUrl && (
                    <div className={`p-3 rounded-2xl flex items-center justify-between gap-3 ${
                      isMe && !isExpertSender ? 'bg-emerald-800 text-white' : 'bg-[#F1F8E9] border border-[#C8E6C9]'
                    }`}>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => toggleAudioPlay(msg.id, msg.audioUrl!)}
                          className="w-8 h-8 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center shadow-xs cursor-pointer"
                        >
                          {playingAudioId === msg.id ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4 ml-0.5" />
                          )}
                        </button>
                        <div className="text-xs font-bold">
                          🎙️ व्हॉईस ऑडिओ संदेश ({msg.audioDurationSeconds ? `${msg.audioDurationSeconds}s` : 'ऐका'})
                        </div>
                      </div>
                      <span className="text-[10px] opacity-75 font-semibold">HD Audio</span>
                    </div>
                  )}

                  {/* Attached Image if any */}
                  {msg.imageUrl && (
                    <div className="rounded-xl overflow-hidden border border-gray-200 max-w-sm">
                      <img
                        src={msg.imageUrl}
                        alt="Attachment"
                        className="w-full h-44 object-cover"
                      />
                    </div>
                  )}

                  {/* Formal Agricultural Prescription Card */}
                  {msg.prescription && (
                    <div className="bg-[#FFF3E0] rounded-2xl p-4 border border-orange-200 space-y-3 mt-2 text-gray-900">
                      <div className="flex items-center gap-2 text-orange-900 font-black text-xs border-b border-orange-200 pb-2">
                        <Stethoscope className="w-4 h-4 text-orange-700" />
                        <span>📋 अधिकृत कृषी प्रिस्क्रिप्शन व फवारणी वेळापत्रक</span>
                      </div>

                      {/* Diagnosis */}
                      <div>
                        <span className="text-[10px] font-bold uppercase text-orange-800">
                          ओळखलेला रोग / निदान (Diagnosis):
                        </span>
                        <div className="font-extrabold text-xs text-gray-900 mt-0.5">
                          {msg.prescription.diagnosis?.[language] || msg.prescription.diagnosis?.mr || ''}
                        </div>
                      </div>

                      {/* Recommended Sprays */}
                      <div>
                        <span className="text-[10px] font-bold uppercase text-orange-800">
                          {t.recommendedSprays}:
                        </span>
                        <ul className="mt-1 space-y-1">
                          {msg.prescription.recommendedSpraysOrInputs?.map((input, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 text-xs font-bold text-gray-900">
                              <span className="text-emerald-700">🌱</span>
                              <span>{input}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Dosage Instructions */}
                      <div>
                        <span className="text-[10px] font-bold uppercase text-orange-800">
                          {t.dosageInstructions}:
                        </span>
                        <p className="text-xs font-semibold text-gray-900 mt-0.5 bg-white/70 p-2.5 rounded-xl border border-orange-100">
                          {msg.prescription.dosageInstructions?.[language] || msg.prescription.dosageInstructions?.mr || ''}
                        </p>
                      </div>

                      {/* Precautions */}
                      {msg.prescription.precautions && (
                        <div>
                          <span className="text-[10px] font-bold uppercase text-orange-800">
                            {t.precautions}:
                          </span>
                          <p className="text-[11px] text-gray-700 mt-0.5">
                            {msg.prescription.precautions?.[language] || msg.prescription.precautions?.mr || ''}
                          </p>
                        </div>
                      )}

                      {/* Follow-up reminder */}
                      {msg.prescription.followUpDays && (
                        <div className="text-[10px] font-bold text-orange-950 bg-orange-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-orange-700" />
                          <span>पुढील {msg.prescription.followUpDays} दिवसांनी पिकाची स्थिती पुन्हा तपासून मेसेज करावा.</span>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            );
          })}

          <div ref={messagesEndRef} />
        </div>

        {/* Existing Rating Card if already rated */}
        {consultation.rating && (
          <div className="bg-[#FFF8E1] px-5 py-3 border-t border-amber-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="flex text-amber-500 font-bold">
                {'★'.repeat(consultation.rating.score)}{'☆'.repeat(5 - consultation.rating.score)}
              </div>
              <span className="font-black text-gray-900">शेतकऱ्यांचे पुनरावलोकन:</span>
              <span className="text-gray-700 italic">"{consultation.rating.feedback}"</span>
            </div>
            <div className="flex items-center gap-1">
              {consultation.rating.tags.map((tag, i) => (
                <span key={i} className="bg-white text-amber-900 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Reply Area */}
        <div className="p-4 sm:p-5 bg-white border-t border-gray-200 space-y-3">
          
          {/* Expert Mode Prescription Toggle */}
          {isUserExpert && (
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsAddingPrescription(!isAddingPrescription)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                  isAddingPrescription
                    ? 'bg-orange-600 text-white'
                    : 'bg-[#FFF3E0] hover:bg-orange-100 text-orange-950 border border-orange-300'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>{isAddingPrescription ? 'प्रिस्क्रिप्शन फॉर्म बंद करा' : '➕ डिजिटल कृषी प्रिस्क्रिप्शन जोडा'}</span>
              </button>

              <button
                onClick={toggleResolvedStatus}
                className="text-xs font-bold text-gray-600 hover:text-emerald-800 flex items-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>स्थिती बदला: {consultation.status === 'resolved' ? 'सुरू ठेवा' : 'पूर्ण म्हणून नोंदवा'}</span>
              </button>
            </div>
          )}

          {/* Expandable Digital Agri Prescription Form (For Expert) */}
          {isAddingPrescription && (
            <div className="bg-[#FFF3E0] p-4 rounded-2xl border border-orange-300 space-y-3 animate-in fade-in duration-200">
              <div className="font-black text-xs text-orange-950 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-orange-700" />
                <span>अधिकृत प्रिस्क्रिप्शन तपशील भरा:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-black text-orange-900 mb-1">
                    रोग/कीड निदान (Diagnosis) *
                  </label>
                  <input
                    type="text"
                    value={prescDiagnosis}
                    onChange={(e) => setPrescDiagnosis(e.target.value)}
                    placeholder="उदा. कांदा जांभळा करपा आणि थ्रिप्स"
                    className="w-full bg-white border border-orange-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-orange-900 mb-1">
                    पुढील फॉलो-अप (दिवस)
                  </label>
                  <input
                    type="number"
                    value={prescFollowUp}
                    onChange={(e) => setPrescFollowUp(Number(e.target.value))}
                    className="w-full bg-white border border-orange-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black text-orange-900 mb-1">
                  शिफारस केलेली औषधे / खते (एका ओळीत एक) *
                </label>
                <textarea
                  rows={2}
                  value={prescInputs}
                  onChange={(e) => setPrescInputs(e.target.value)}
                  placeholder="उदा. कॅब्रिओ टॉप - २ ग्रॅम/लिटर&#10;कराटे (Lambda) - १ मिली/लिटर"
                  className="w-full bg-white border border-orange-200 rounded-xl p-2.5 text-xs font-semibold text-gray-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-black text-orange-900 mb-1">
                    प्रमाण व फवारणी सूचना *
                  </label>
                  <input
                    type="text"
                    value={prescDosage}
                    onChange={(e) => setPrescDosage(e.target.value)}
                    placeholder="उदा. १५L पंपात ३०g कॅब्रिओ + १५ml कराटे + स्टिकर"
                    className="w-full bg-white border border-orange-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-orange-900 mb-1">
                    सुरक्षितता खबरदारी
                  </label>
                  <input
                    type="text"
                    value={prescPrecautions}
                    onChange={(e) => setPrescPrecautions(e.target.value)}
                    placeholder="उदा. फवारताना मास्क वापरा, जमिनीला ओलावा असावा"
                    className="w-full bg-white border border-orange-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-gray-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Voice Note preview if recorded */}
          {audioUrl && (
            <div className="bg-[#F1F8E9] p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-950">
                <span>🎙️ ऑडिओ रेकॉर्ड पूर्ण ({audioTimer}s)</span>
              </div>
              <button
                type="button"
                onClick={() => setAudioUrl(null)}
                className="text-red-600 font-bold hover:underline"
              >
                रद्द करा
              </button>
            </div>
          )}

          {/* Image preview if selected */}
          {replyImage && (
            <div className="relative inline-block border rounded-xl overflow-hidden">
              <img src={replyImage} alt="Preview" className="w-20 h-20 object-cover" />
              <button
                type="button"
                onClick={() => setReplyImage(null)}
                className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Main Input Form */}
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            
            {/* Attachment Button */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
              title="फोटो जोडा"
            >
              <Upload className="w-4 h-4" />
            </button>

            {/* Voice Recorder Button */}
            <button
              type="button"
              onClick={isRecording ? stopRecording : startRecording}
              className={`p-3 rounded-2xl transition-all cursor-pointer ${
                isRecording
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-[#F1F8E9] hover:bg-[#E8F5E9] text-[#1B5E20] border border-[#C8E6C9]'
              }`}
              title="व्हॉईस संदेश रेकॉर्ड करा"
            >
              {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Text Input Field */}
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={
                isUserExpert
                  ? 'शेतकऱ्यांना अधिकृत सल्ला व मार्गदर्शन येथे लिहा...'
                  : 'तुमचा प्रश्न किंवा प्रतिसाद येथे लिहा...'
              }
              className="flex-1 bg-[#FAFAFA] border border-gray-300 rounded-2xl px-4 py-3 text-xs font-bold text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white"
            />

            {/* Send Button */}
            <button
              type="submit"
              className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white p-3 sm:px-5 rounded-2xl font-black text-xs flex items-center gap-2 shadow-sm transition-all transform active:scale-95 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t.send}</span>
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
