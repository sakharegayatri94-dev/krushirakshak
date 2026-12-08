import React, { useState } from 'react';
import { X, Star, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ConsultationRequest, ExpertReview } from '../../types';

interface RateExpertModalProps {
  isOpen: boolean;
  onClose: () => void;
  consultation: ConsultationRequest | null;
  onSubmitRating: (
    consultationId: string,
    expertId: string,
    ratingData: { score: number; feedback: string; tags: string[] }
  ) => void;
}

export const RateExpertModal: React.FC<RateExpertModalProps> = ({
  isOpen,
  onClose,
  consultation,
  onSubmitRating
}) => {
  const { user, t, showToast } = useApp();

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([
    'अचूक उपाय',
    'जलद उत्तर'
  ]);

  if (!isOpen || !consultation) return null;

  const quickTags = [
    'अचूक उपाय (Accurate Remedy)',
    'जलद उत्तर (Fast Response)',
    'सोप्या भाषेत समजावले (Easy to Understand)',
    'पिकाचे नुकसान वाचले (Saved Crop)',
    'कमी खर्चात उपाय (Cost Effective)',
    'सेंद्रिय सुरक्षित पद्धत (Organic Safe)',
    'अतिशय नम्र बोलणे (Courteous Behavior)'
  ];

  const toggleTag = (tag: string) => {
    const cleanTag = tag.split(' (')[0];
    if (selectedTags.includes(cleanTag)) {
      setSelectedTags(selectedTags.filter((t) => t !== cleanTag));
    } else {
      setSelectedTags([...selectedTags, cleanTag]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!feedback.trim()) {
      showToast('कृपया तुमचा थोडक्यात अनुभव किंवा अभिप्राय लिहा.');
      return;
    }

    onSubmitRating(consultation.id, consultation.expertId, {
      score: rating,
      feedback: feedback.trim(),
      tags: selectedTags
    });

    showToast('🌟 कृषी तज्ज्ञांना तुमचे मानांकन व पुनरावलोकन यशस्वीरित्या सबमिट झाले!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#1B5E20] text-white p-5 sm:p-6 flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1 bg-[#F1F8E9] text-[#1B5E20] font-black text-xs px-2.5 py-0.5 rounded-full mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>शेतकरी अभिप्राय प्रणाली</span>
            </div>
            <h2 className="text-xl font-black text-white">{t.rateExpert}</h2>
            <p className="text-emerald-100 text-xs mt-0.5">
              {consultation.expertName} • {consultation.cropName} सल्ला
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          
          {/* Star Rating Selector */}
          <div className="text-center space-y-2 py-2 bg-[#FAFAFA] rounded-2xl border border-gray-200">
            <div className="text-xs font-bold text-gray-700">
              सल्ला व मार्गदर्शनाचे मूल्यमापन करा:
            </div>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                >
                  <Star
                    className={`w-8 h-8 ${
                      (hoverRating || rating) >= star
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="text-xs font-black text-emerald-900">
              {rating === 5 && '🌟 उत्कृष्ट व समाधानकारक (Excellent)'}
              {rating === 4 && '👍 खूप चांगला सल्ला (Very Good)'}
              {rating === 3 && '👌 चांगला (Good)'}
              {rating <= 2 && 'सुधारणा आवश्यक (Needs Improvement)'}
            </div>
          </div>

          {/* Quick Tags */}
          <div>
            <label className="block text-xs font-black text-gray-800 mb-2">
              🏷️ महत्त्वाचे मुद्दे निवडा:
            </label>
            <div className="flex flex-wrap gap-1.5">
              {quickTags.map((tag) => {
                const clean = tag.split(' (')[0];
                const isSelected = selectedTags.includes(clean);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-xs'
                        : 'bg-[#FAFAFA] text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {isSelected && '✓ '}
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Written Comment */}
          <div>
            <label className="block text-xs font-black text-gray-800 mb-1.5">
              💬 तुमचा अनुभव व शिफारस (Review):
            </label>
            <textarea
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="उदा. डॉक्टरांनी सुचवलेल्या फवारणीमुळे कांद्याचा करपा पूर्ण नियंत्रणात आला आणि मोठे नुकसान टळले..."
              className="w-full bg-[#FAFAFA] border border-gray-300 rounded-2xl p-3 text-xs font-semibold text-gray-900 outline-none focus:border-[#1B5E20] focus:bg-white leading-relaxed"
              required
            />
          </div>

          {/* Submit Action */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white px-6 py-2.5 rounded-xl font-black text-xs shadow-md transition-all transform active:scale-95 cursor-pointer"
            >
              पुनरावलोकन सबमिट करा
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
