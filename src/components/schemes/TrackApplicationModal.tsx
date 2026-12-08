import React, { useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Building,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SchemeApplication } from '../../types';

export const TrackApplicationModal: React.FC = () => {
  const { isTrackAppOpen, setIsTrackAppOpen, user, t } = useApp();
  const [searchId, setSearchId] = useState<string>('MH98472910');
  const [foundApp, setFoundApp] = useState<SchemeApplication | null>({
    id: 'app-mh-2026-891',
    userId: user.id,
    schemeId: 'scheme-pmkisan-namo',
    schemeName: 'नमो शेतकरी महासन्मान निधी + PM-KISAN योजना',
    applicationNumber: 'MH98472910',
    registrationNumber: 'PMKISAN/MH/2026/4102',
    status: 'submitted_on_portal',
    currentStep: 9,
    savedStepData: {
      district: 'पुणे',
      gatNo: '108/2',
      landAreaHa: '0.80'
    },
    submissionDate: '2026-08-20',
    portalUsed: 'https://pmkisan.gov.in',
    trackingNotes: 'तहसीलदार कार्यालयाकडून पडताळणी पूर्ण झाली आहे. पुढील आठवड्यात हप्ता जमा होण्याची शक्यता आहे.',
    createdAt: '2026-08-20T10:00:00Z',
    updatedAt: '2026-08-24T14:30:00Z'
  });
  const [isSearching, setIsSearching] = useState<boolean>(false);

  if (!isTrackAppOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    try {
      const res = await fetch(`/api/schemes/applications/my?userId=${user.id}`);
      const data = await res.json();
      if (data.success && data.applications.length > 0) {
        const matched = data.applications.find((a: any) =>
          a.applicationNumber?.toLowerCase().includes(searchId.toLowerCase()) ||
          a.id.toLowerCase().includes(searchId.toLowerCase())
        );
        setFoundApp(matched || data.applications[0]);
      }
    } catch (err) {
      console.error('Search application error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const trackingTimeline = [
    { title: 'ऑनलाइन अर्ज दाखल (Application Submitted)', done: true, date: '20 ऑगस्ट 2026' },
    { title: 'कागदपत्र पडताळणी (Document Verification by Talathi/TAO)', done: true, date: '22 ऑगस्ट 2026' },
    { title: 'विभागीय कृषी अधिकारी मंजुरी (Sanction Approved)', done: true, date: '24 ऑगस्ट 2026' },
    { title: 'PFMS द्वारे बँक खात्यात थेट अनुदान वर्ग (DBT Payment)', done: false, date: 'प्रक्रियेत आहे (Pending)' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 my-8 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{t.trackApplicationBtn || 'अर्जाची सद्यस्थिती तपासा'}</h2>
              <p className="text-xs text-emerald-200">
                MahaDBT / PM-KISAN अर्जाची सद्यस्थिती तपासा
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsTrackAppOpen(false)}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 bg-emerald-50/20">
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="तुमचा अर्ज क्र. (Application ID) टाका (उदा. MH98472910)"
              className="flex-1 bg-white border border-emerald-300 rounded-2xl px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
            <button
              type="submit"
              disabled={isSearching}
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md transition-colors shrink-0"
            >
              {isSearching ? 'शोधत आहे...' : 'शोधा'}
            </button>
          </form>

          {/* Found Application Details Card */}
          {foundApp && (
            <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm space-y-5">
              
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400">योजना नाव</span>
                  <h4 className="font-bold text-base text-gray-900">{foundApp.schemeName}</h4>
                </div>
                <div className="bg-emerald-100 text-emerald-900 font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span>मंजूर / पडताळणी पूर्ण (Approved)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-gray-50 p-2.5 rounded-xl">
                  <div className="text-gray-500 font-medium">अर्ज क्रमांक</div>
                  <div className="font-bold text-gray-900 font-mono mt-0.5">{foundApp.applicationNumber}</div>
                </div>
                <div className="bg-gray-50 p-2.5 rounded-xl">
                  <div className="text-gray-500 font-medium">नोंदणी दिनांक</div>
                  <div className="font-bold text-gray-900 mt-0.5">{foundApp.submissionDate || '20-08-2026'}</div>
                </div>
                <div className="bg-gray-50 p-2.5 rounded-xl">
                  <div className="text-gray-500 font-medium">अधिकृत पोर्टल</div>
                  <a
                    href={foundApp.portalUsed || 'https://pmkisan.gov.in'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-700 hover:underline flex items-center gap-1 mt-0.5"
                  >
                    <span>पोर्टल पाहा</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Progress Timeline */}
              <div>
                <h5 className="font-bold text-xs uppercase text-gray-600 mb-3 tracking-wider">
                  पडताळणी टाइमलाइन (Verification Timeline)
                </h5>
                <div className="space-y-3">
                  {trackingTimeline.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {item.done ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-amber-500 animate-spin" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm font-semibold ${item.done ? 'text-gray-900' : 'text-amber-800'}`}>
                          {item.title}
                        </div>
                        <div className="text-xs text-gray-500">{item.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {foundApp.trackingNotes && (
                <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 text-xs text-emerald-950 font-medium flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{foundApp.trackingNotes}</span>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
