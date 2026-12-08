import React from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  FileText,
  HelpCircle,
  ExternalLink,
  Volume2,
  VolumeX,
  ArrowRight,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SchemeDetailModal: React.FC = () => {
  const {
    selectedScheme,
    isSchemeDetailOpen,
    setIsSchemeDetailOpen,
    setIsStepAssistantOpen,
    openVoiceAssistant,
    language,
    t,
    speakText,
    stopSpeaking,
    isSpeaking
  } = useApp();

  if (!isSchemeDetailOpen || !selectedScheme) return null;

  const handleStartStepAssistant = () => {
    setIsSchemeDetailOpen(false);
    setIsStepAssistantOpen(true);
  };

  const handleAskAIVoice = () => {
    openVoiceAssistant({
      schemeName: selectedScheme.name.mr,
      initialPrompt: `${selectedScheme.name.mr} योजनेचे फायदे, पात्रता आणि अर्ज पद्धत सविस्तर समजावून सांगा.`
    });
  };

  const portalUrl = selectedScheme.officialPortalUrl || selectedScheme.officialSourceUrl;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 my-8 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-6 relative">
          <button
            onClick={() => {
              stopSpeaking();
              setIsSchemeDetailOpen(false);
            }}
            className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="bg-amber-400 text-emerald-950 font-bold text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.verifiedOfficial || 'शासकीय पडताळणी पूर्ण'}
            </span>
            <span className="bg-white/15 text-white text-xs px-2.5 py-1 rounded-full font-medium">
              {selectedScheme.department?.[language] || selectedScheme.department?.mr}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black leading-snug pr-12">
            {selectedScheme.name?.[language] || selectedScheme.name?.mr}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="bg-emerald-700/80 px-4 py-2 rounded-2xl border border-emerald-600">
              <div className="text-[11px] text-emerald-200 uppercase font-bold">{t.subsidyAmount || 'अनुदान'}</div>
              <div className="text-lg font-black text-amber-300">
                {selectedScheme.subsidyAmountOrPercentage}
              </div>
            </div>

            <button
              onClick={() => {
                if (isSpeaking) {
                  stopSpeaking();
                } else {
                  const sName = selectedScheme.name?.[language] || selectedScheme.name?.mr || '';
                  const sDesc = selectedScheme.longDescription?.[language] || selectedScheme.longDescription?.mr || '';
                  speakText(`${sName}. ${sDesc}`, language);
                }
              }}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-2 transition-colors border border-white/20 cursor-pointer"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4 text-amber-300" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
              <span>{isSpeaking ? (t.stopSpeaking || 'थांबवा') : (t.listenAnswer || 'माहिती ऐका')}</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto bg-emerald-50/20">
          
          {/* Description */}
          <div>
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-700" />
              <span>योजनेची माहिती (Description)</span>
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line bg-white p-4 rounded-2xl border border-emerald-100">
              {selectedScheme.longDescription?.[language] || selectedScheme.longDescription?.mr}
            </p>
          </div>

          {/* Key Benefits */}
          <div>
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              <span>योजनेचे मुख्य लाभ (Benefits)</span>
            </h4>
            {typeof selectedScheme.benefits === 'object' && !Array.isArray(selectedScheme.benefits) ? (
              <div className="bg-white p-4 rounded-2xl border border-emerald-100 text-sm font-medium text-gray-800 leading-relaxed">
                {(selectedScheme.benefits as any)[language] || (selectedScheme.benefits as any).mr}
              </div>
            ) : Array.isArray(selectedScheme.benefits) ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(selectedScheme.benefits as any[]).map((benefit: any, idx: number) => (
                  <div
                    key={idx}
                    className="bg-white p-3.5 rounded-2xl border border-emerald-100 flex items-start gap-2.5"
                  >
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium text-gray-800">
                      {typeof benefit === 'object' ? (benefit?.[language] || benefit?.mr) : benefit}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {/* Mandatory Documents Checklist */}
          <div>
            <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-600" />
              <span>{t.requiredDocs || 'आवश्यक कागदपत्रे'}</span>
            </h4>
            <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedScheme.requiredDocuments?.map((doc, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-amber-950 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{doc.name?.[language] || doc.name?.mr || (doc as any)[language] || (doc as any).mr}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Important Advice & Official Portal */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-gray-500 font-bold">{t.openOfficialPortal || 'अधिकृत पोर्टल'}</div>
              <a
                href={portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 font-bold text-sm hover:underline flex items-center gap-1.5 mt-0.5"
              >
                <span>{portalUrl}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="text-xs bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200">
              {t.deadline || 'अंतिम मुदत'}: <span className="font-bold">{selectedScheme.applicationDeadline || 'वर्षभर सुरू (Continuous)'}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-white border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleAskAIVoice}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-sm px-5 py-3 rounded-2xl border border-emerald-200 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>AI सहाय्यकाशी बोला</span>
          </button>

          <button
            onClick={handleStartStepAssistant}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-base px-8 py-3.5 rounded-2xl shadow-lg shadow-emerald-950/20 transition-all transform active:scale-95 cursor-pointer"
          >
            <span>{t.viewStepsBtn || 'अर्ज मार्गदर्शक (पायऱ्या)'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
