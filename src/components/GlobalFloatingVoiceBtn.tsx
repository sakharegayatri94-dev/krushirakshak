import React from 'react';
import { Mic, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const GlobalFloatingVoiceBtn: React.FC = () => {
  const { openVoiceAssistant, activeTab, selectedScheme, t } = useApp();

  const handleGlobalVoiceClick = () => {
    let contextSchemeName = selectedScheme?.name.mr;
    let contextCropName = undefined;

    if (activeTab === 'schemes' && selectedScheme) {
      contextSchemeName = selectedScheme.name.mr;
    } else if (activeTab === 'cropHealth') {
      contextCropName = 'कांदा / सोयाबीन';
    }

    openVoiceAssistant({
      schemeName: contextSchemeName,
      cropName: contextCropName
    });
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-5 z-40">
      <button
        onClick={handleGlobalVoiceClick}
        className="group relative flex items-center gap-2.5 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm sm:text-base px-4 sm:px-5 py-3 rounded-full shadow-2xl border-2 border-white transition-all transform hover:-translate-y-1 active:scale-95 cursor-pointer"
      >
        {/* Animated pulsing wave ring */}
        <span className="absolute -inset-1 rounded-full bg-[#1B5E20] opacity-30 group-hover:opacity-60 blur-sm animate-pulse -z-10" />

        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
          <Mic className="w-4 h-4 text-amber-300 animate-bounce" />
        </div>
        <span className="tracking-wide">{t.askAI}</span>
        <Sparkles className="w-4 h-4 text-amber-300" />
      </button>
    </div>
  );
};
