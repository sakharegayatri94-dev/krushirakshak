import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Sparkles,
  ArrowRight,
  Calculator,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EligibilityCheckResult, GovernmentScheme } from '../../types';

export const EligibilityCheckerModal: React.FC = () => {
  const {
    isEligibilityOpen,
    setIsEligibilityOpen,
    setSelectedScheme,
    setIsStepAssistantOpen,
    language,
    t,
    user
  } = useApp();

  const [formData, setFormData] = useState({
    state: user.state || 'महाराष्ट्र',
    district: user.district || 'पुणे',
    landSizeAcres: user.landSizeAcres?.toString() || '3.5',
    crops: user.primaryCrops?.join(', ') || 'कांदा, सोयाबीन, भाजीपाला',
    farmerCategory: user.farmerCategory || 'small',
    irrigationAvailable: true,
    womenFarmer: false
  });

  const [results, setResults] = useState<EligibilityCheckResult[] | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  if (!isEligibilityOpen) return null;

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);

    try {
      const res = await fetch('/api/schemes/eligibility-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (data.success) {
        setResults(data.results);
      }
    } catch (err) {
      console.error('Eligibility check error:', err);
    } finally {
      setIsCalculating(false);
    }
  };

  const handleApplyToScheme = async (schemeId: string) => {
    try {
      const res = await fetch(`/api/schemes/${schemeId}`);
      const data = await res.json();
      if (data.success && data.scheme) {
        setSelectedScheme(data.scheme);
        setIsEligibilityOpen(false);
        setIsStepAssistantOpen(true);
      }
    } catch (err) {
      console.error('Failed to open scheme:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 my-8 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{t.checkEligibilityTitle}</h2>
              <p className="text-xs text-emerald-200 mt-0.5">
                तुमच्या शेतीनुसार तुम्ही कोणत्या शासकीय योजनांसाठी पात्र आहात ते तपासा
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsEligibilityOpen(false)}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-emerald-50/20">
          
          {/* Eligibility Input Form */}
          <form onSubmit={handleCheck} className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  जिल्हा (District)
                </label>
                <select
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {['पुणे', 'नाशिक', 'अहिल्यानगर (अहमदनगर)', 'सातारा', 'सोलापूर', 'कोल्हापूर', 'औरंगाबाद (छत्रपती संभाजीनगर)', 'जालना', 'नांदेड', 'लातूर', 'अमरावती', 'नागपूर', 'यवतमाळ', 'बुलढाणा'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  शेतीचे क्षेत्र (एकरात)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.landSizeAcres}
                  onChange={(e) => setFormData({ ...formData, landSizeAcres: e.target.value })}
                  placeholder="उदा. 3.5"
                  className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  शेतकरी प्रवर्ग (Category)
                </label>
                <select
                  value={formData.farmerCategory}
                  onChange={(e) => setFormData({ ...formData, farmerCategory: e.target.value as any })}
                  className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="marginal">अल्पभूधारक (१ हेक्टर / २.५ एकरापेक्षा कमी)</option>
                  <option value="small">लहान शेतकरी (२.५ ते ५ एकर)</option>
                  <option value="medium">मध्यम शेतकरी (५ ते १० एकर)</option>
                  <option value="large">मोठे शेतकरी (१० एकरांपेक्षा जास्त)</option>
                  <option value="women_farmer">महिला शेतकरी (Women Farmer)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  मुख्य पिके (Crops)
                </label>
                <input
                  type="text"
                  value={formData.crops}
                  onChange={(e) => setFormData({ ...formData, crops: e.target.value })}
                  placeholder="उदा. कांदा, सोयाबीन, कापूस, ऊस"
                  className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-gray-800">
                <input
                  type="checkbox"
                  checked={formData.irrigationAvailable}
                  onChange={(e) => setFormData({ ...formData, irrigationAvailable: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>विहीर / बोअरवेल पाणी स्त्रोत उपलब्ध आहे</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-gray-800">
                <input
                  type="checkbox"
                  checked={formData.womenFarmer}
                  onChange={(e) => setFormData({ ...formData, womenFarmer: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>७/१२ वर महिला खातेदाराचे नाव आहे</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isCalculating}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>{isCalculating ? 'पात्रता मोजत आहे...' : 'माझी शासकीय योजनांची पात्रता तपासा'}</span>
            </button>
          </form>

          {/* Results List */}
          {results && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-gray-900">
                  📋 पात्रता निकाल ({results.length} योजना तपासल्या):
                </h3>
                <span className="text-xs text-gray-500">
                  {results.filter(r => r.status === 'eligible').length} योजनांसाठी थेट पात्र
                </span>
              </div>

              <div className="space-y-3">
                {results.map((res) => {
                  const isEligible = res.status === 'eligible';
                  const isPossible = res.status === 'possibly_eligible';

                  return (
                    <div
                      key={res.schemeId}
                      className={`p-4 rounded-2xl border transition-all ${
                        isEligible
                          ? 'bg-white border-emerald-300 shadow-sm shadow-emerald-700/5'
                          : isPossible
                          ? 'bg-amber-50/40 border-amber-300'
                          : 'bg-gray-50 border-gray-200 opacity-80'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                                isEligible
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : isPossible
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {isEligible ? <CheckCircle2 className="w-3.5 h-3.5" /> : isPossible ? <AlertCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                              <span>{isEligible ? t.eligible : isPossible ? t.possiblyEligible : t.notEligible}</span>
                            </span>
                            <span className="text-xs font-bold text-emerald-700">
                              {res.subsidyAmount}
                            </span>
                          </div>

                          <h4 className="font-bold text-base text-gray-950">
                            {res.schemeName?.[language] || res.schemeName?.mr || ''}
                          </h4>

                          <p className="text-xs text-gray-600 mt-1">
                            {res.reasons?.[language] || res.reasons?.mr || ''}
                          </p>
                        </div>

                        {isEligible && (
                          <button
                            onClick={() => handleApplyToScheme(res.schemeId)}
                            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shrink-0 transition-colors shadow-sm"
                          >
                            <span>{t.applyNow}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
