import React, { useState } from 'react';
import {
  X,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Volume2,
  VolumeX,
  ExternalLink,
  Save,
  FileCheck,
  AlertOctagon,
  Sparkles,
  Award
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FormStepGuide } from '../../types';

export const StepByStepFormAssistant: React.FC = () => {
  const {
    selectedScheme,
    isStepAssistantOpen,
    setIsStepAssistantOpen,
    openVoiceAssistant,
    language,
    t,
    user,
    speakText,
    stopSpeaking,
    isSpeaking,
    showToast
  } = useApp();

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [fieldInputs, setFieldInputs] = useState<Record<string, string>>({
    aadhaarNo: 'XXXX-XXXX-4589',
    district: user.district || 'पुणे',
    taluka: user.taluka || 'हवेली',
    village: user.village || 'उरुळी कांचन',
    gatNo: '१०८/२',
    landSize: user.landSizeAcres?.toString() || '3.5',
    bankAccount: '918234567890',
    ifscCode: 'MAHB0000123'
  });
  const [appNumber, setAppNumber] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  if (!isStepAssistantOpen || !selectedScheme) return null;

  const steps: FormStepGuide[] = selectedScheme.steps || selectedScheme.stepByStepGuide || [];
  const currentStep = steps[currentStepIndex] || steps[0];
  const totalSteps = steps.length || 10;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);
  const portalUrl = selectedScheme.officialPortalUrl || selectedScheme.officialSourceUrl;

  const handleNext = () => {
    stopSpeaking();
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    stopSpeaking();
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleSaveProgress = async (markSubmitted: boolean = false) => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/schemes/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          schemeId: selectedScheme.id,
          schemeName: selectedScheme.name.mr,
          applicationNumber: appNumber || (markSubmitted ? `MH-APPL-${Date.now().toString().slice(-6)}` : undefined),
          status: markSubmitted ? 'submitted_on_portal' : 'in_progress',
          currentStep: currentStepIndex + 1,
          savedStepData: fieldInputs,
          portalUsed: portalUrl
        })
      });

      const data = await res.json();
      if (data.success) {
        showToast(
          markSubmitted
            ? '✅ अर्ज यशस्वीरित्या नोंदवला गेला! "माझे अर्ज" विभागात ट्रॅक करा.'
            : '💾 तुमची माहिती जतन (Save) झाली आहे.'
        );
        if (markSubmitted) {
          setIsStepAssistantOpen(false);
        }
      }
    } catch (err) {
      showToast('माहिती जतन करण्यात अडचण आली.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleExplainInMarathi = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else if (currentStep) {
      const stepTitle = currentStep.title?.[language] || currentStep.title?.mr || '';
      const stepWhat = currentStep.whatToDo?.[language] || currentStep.whatToDo?.mr || '';
      const stepDoc = currentStep.documentsRequired?.[0]?.[language] || currentStep.documentsRequired?.[0]?.mr || (language === 'hi' ? 'कोई नहीं' : language === 'en' ? 'None' : 'काही नाही');
      const stepMistake = currentStep.commonMistakesToAvoid?.[0]?.[language] || currentStep.commonMistakesToAvoid?.[0]?.mr || '';
      const text = language === 'hi'
        ? `चरण ${currentStepIndex + 1}. ${stepTitle}. ${stepWhat}. आवश्यक दस्तावेज: ${stepDoc}. सावधानी: ${stepMistake}`
        : language === 'en'
        ? `Step ${currentStepIndex + 1}. ${stepTitle}. ${stepWhat}. Required documents: ${stepDoc}. Note: ${stepMistake}`
        : `पायरी ${currentStepIndex + 1}. ${stepTitle}. ${stepWhat}. आवश्यक कागदपत्र: ${stepDoc}. काळजी घ्या: ${stepMistake}`;
      speakText(text, language);
    }
  };

  const handleAskAIAboutStep = () => {
    const sName = selectedScheme?.name?.[language] || selectedScheme?.name?.mr || '';
    const stTitle = currentStep?.title?.[language] || currentStep?.title?.mr || '';
    const stWhat = currentStep?.whatToDo?.[language] || currentStep?.whatToDo?.mr || '';
    openVoiceAssistant({
      schemeName: sName,
      initialPrompt: `${sName} योजनेच्या पायरी ${currentStepIndex + 1} (${stTitle}) बद्दल माहिती द्या. ${stWhat}`
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-emerald-900 text-white p-5 sm:p-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-amber-400 text-emerald-950 font-black text-xs px-2.5 py-0.5 rounded-full">
                पायरी-दर-पायरी मार्गदर्शक
              </span>
              <span className="text-emerald-200 text-xs font-semibold">
                {selectedScheme?.name?.[language] || selectedScheme?.name?.mr}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold">
              {t.stepOf || 'पायरी'} {currentStepIndex + 1} / {totalSteps} : {currentStep?.title?.[language] || currentStep?.title?.mr}
            </h2>
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              setIsStepAssistantOpen(false);
            }}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full bg-emerald-950/20 h-2 relative">
          <div
            className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Indicator Circles */}
        <div className="bg-emerald-50/50 px-4 py-3 border-b border-emerald-100 overflow-x-auto flex items-center gap-2">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            return (
              <button
                key={step.stepNumber}
                onClick={() => {
                  stopSpeaking();
                  setCurrentStepIndex(idx);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs shrink-0 transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-emerald-700 text-white shadow-md'
                    : isCompleted
                    ? 'bg-emerald-100 text-emerald-900'
                    : 'bg-white text-gray-400 border border-gray-200'
                }`}
              >
                <span>{step.stepNumber}</span>
                <span className="hidden sm:inline truncate max-w-[120px]">
                  {step.title?.[language] || step.title?.mr}
                </span>
                {isCompleted && <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-white">
          
          {/* Audio Explanation Bar */}
          <div className="bg-gradient-to-r from-emerald-50 to-amber-50 p-4 rounded-2xl border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                {currentStepIndex + 1}
              </div>
              <div>
                <h4 className="font-bold text-emerald-950 text-base">
                  {currentStep?.title?.[language] || currentStep?.title?.mr}
                </h4>
                <p className="text-xs text-gray-600">
                  {t.listenAnswer || 'माहिती ऐका'} वर क्लिक करून ही पायरी ऐका
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExplainInMarathi}
                className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                {isSpeaking ? <VolumeX className="w-4 h-4 text-amber-300" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
                <span>{isSpeaking ? (t.stopSpeaking || 'थांबवा') : (t.explainInMarathi || 'मराठीत ऐका')}</span>
              </button>
              <button
                onClick={handleAskAIAboutStep}
                className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.askAI || 'AI ला विचारा'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. What to do */}
            <div className="bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100">
              <div className="text-xs font-bold uppercase text-emerald-800 tracking-wider mb-2 flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-emerald-700" />
                <span>{t.whatToDo || 'या पायरीत काय करायचे?'}</span>
              </div>
              <p className="text-sm text-gray-800 leading-relaxed font-medium">
                {currentStep?.whatToDo?.[language] || currentStep?.whatToDo?.mr}
              </p>
            </div>

            {/* 2. What info is needed */}
            <div className="bg-blue-50/40 p-4 rounded-2xl border border-blue-100">
              <div className="text-xs font-bold uppercase text-blue-800 tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-blue-700" />
                <span>{t.infoRequired || 'कोणती माहिती आवश्यक आहे?'}</span>
              </div>
              <ul className="space-y-1.5 text-sm text-gray-800">
                {currentStep?.requiredInfo?.map((info, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>{info?.[language] || info?.mr}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 3. Documents & Where to get them */}
            <div className="bg-amber-50/40 p-4 rounded-2xl border border-amber-200">
              <div className="text-xs font-bold uppercase text-amber-900 tracking-wider mb-2">
                📄 {t.requiredDocs || 'आवश्यक कागदपत्रे'} & {t.whereFindDoc || 'कुठे मिळेल?'}
              </div>
              <div className="space-y-2">
                {currentStep?.documentsRequired?.map((doc, i) => (
                  <div key={i} className="bg-white p-2.5 rounded-xl border border-amber-100 text-xs">
                    <span className="font-bold text-gray-900">
                      {doc?.[language] || doc?.mr}
                    </span>
                  </div>
                ))}
                {currentStep?.whereToGetDocuments?.map((loc, i) => (
                  <p key={i} className="text-xs text-amber-900 font-medium italic">
                    📍 {loc?.[language] || loc?.mr}
                  </p>
                ))}
              </div>
            </div>

            {/* 4. Example of how to fill */}
            <div className="bg-purple-50/40 p-4 rounded-2xl border border-purple-100">
              <div className="text-xs font-bold uppercase text-purple-900 tracking-wider mb-2">
                ✍️ {t.exampleInput || 'माहिती भरण्याचे उदाहरण'}
              </div>
              <p className="text-xs text-gray-800 leading-relaxed font-mono bg-white p-3 rounded-xl border border-purple-200">
                {currentStep?.exampleValues?.[language] || currentStep?.exampleValues?.mr}
              </p>
            </div>
          </div>

          {/* 5. Common Mistakes to avoid */}
          <div className="bg-red-50/60 p-4 rounded-2xl border border-red-200">
            <div className="text-xs font-bold uppercase text-red-900 tracking-wider mb-1.5 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-red-600" />
              <span>{t.commonMistakes || 'टाळावयाच्या चुका'}</span>
            </div>
            <ul className="space-y-1 text-xs text-red-950 font-medium">
              {currentStep?.commonMistakesToAvoid?.map((mistake, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">⚠️</span>
                  <span>{mistake?.[language] || mistake?.mr}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Step Form Input Simulator */}
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
            <div className="text-xs font-bold text-gray-700 uppercase">
              📋 या पायरीची तुमची माहिती प्रविष्ट करा (Save करण्यासाठी):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  शेतकऱ्याचे नाव / ७/१२ खातेदार
                </label>
                <input
                  type="text"
                  value={user.name}
                  disabled
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium text-gray-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">
                  गट क्र. / सर्व्हे नंबर
                </label>
                <input
                  type="text"
                  value={fieldInputs.gatNo}
                  onChange={(e) => setFieldInputs({ ...fieldInputs, gatNo: e.target.value })}
                  placeholder="उदा. १०८/२"
                  className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Direct Government Portal Redirect with Final Application Number submission */}
          {currentStepIndex === totalSteps - 1 && (
            <div className="bg-emerald-800 text-white p-5 rounded-2xl shadow-lg space-y-4 animate-in zoom-in-95">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-black text-xl">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">अभिनंदन! अंतिम पायरी पूर्ण झाली.</h4>
                  <p className="text-xs text-emerald-100">
                    आता अधिकृत MahaDBT / PM-KISAN पोर्टलवर लॉगिन करून अंतिम सबमिट करा.
                  </p>
                </div>
              </div>

              <div className="bg-emerald-950/60 p-4 rounded-xl space-y-3">
                <label className="block text-xs font-bold text-emerald-200">
                  अधिकृत पोर्टलवरून मिळालेला पोचपावती / अर्ज क्रमांक (Application ID):
                </label>
                <input
                  type="text"
                  value={appNumber}
                  onChange={(e) => setAppNumber(e.target.value)}
                  placeholder="उदा. MH98472910"
                  className="w-full bg-white text-gray-900 px-4 py-2.5 rounded-xl font-mono font-bold text-sm outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-amber-400 hover:bg-amber-500 text-emerald-950 font-extrabold text-sm py-3 px-4 rounded-xl text-center flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span>{t.openOfficialPortal || 'अधिकृत शासकीय पोर्टल उघडा'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => handleSaveProgress(true)}
                  disabled={isSaving}
                  className="flex-1 bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-sm py-3 px-4 rounded-xl text-center shadow-md cursor-pointer"
                >
                  {isSaving ? 'नोंद होत आहे...' : 'अंतिम सबमिट नोंदवा'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-3">
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-300 font-bold text-xs text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{t.prevStep || 'मागील पायरी'}</span>
          </button>

          <button
            onClick={() => handleSaveProgress(false)}
            disabled={isSaving}
            className="flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 px-4 py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4 text-emerald-700" />
            <span>{isSaving ? 'जतन होत आहे...' : (t.saveProgress || 'माहिती सेव्ह करा')}</span>
          </button>

          <button
            onClick={handleNext}
            disabled={currentStepIndex === totalSteps - 1}
            className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <span>{t.nextStep || 'पुढील पायरी'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
