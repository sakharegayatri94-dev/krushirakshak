import React, { useState, useEffect } from 'react';
import {
  FlaskConical,
  MapPin,
  Phone,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  Calendar,
  FileCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SoilLab, SoilTestRequest } from '../../types';

export const SoilTestingView: React.FC = () => {
  const { language, t, user, showToast, openVoiceAssistant } = useApp();

  const [labs, setLabs] = useState<SoilLab[]>([]);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState<boolean>(false);
  const [selectedLab, setSelectedLab] = useState<SoilLab | null>(null);
  
  const [gatNo, setGatNo] = useState<string>('१०८/२');
  const [village, setVillage] = useState<string>(user.village || 'उरुळी कांचन');
  const [district, setDistrict] = useState<string>(user.district || 'पुणे');

  const fetchLabs = async () => {
    try {
      const res = await fetch('/api/soil/labs');
      const data = await res.json();
      if (data.success) {
        setLabs(data.labs);
      }
    } catch (err) {
      console.error('Error fetching soil labs:', err);
    }
  };

  useEffect(() => {
    fetchLabs();
  }, []);

  const handleRequestSample = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/soil/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          farmerName: user.name,
          farmerPhone: user.phone,
          district,
          village,
          landSurveyNo: gatNo,
          labId: selectedLab?.id
        })
      });

      const data = await res.json();
      if (data.success) {
        showToast('🧪 माती नमुना गोळा करण्यासाठी विनंती यशस्वीरित्या नोंदवली गेली!');
        setIsRequestModalOpen(false);
      }
    } catch (err) {
      showToast('विनंती नोंदवताना अडचण आली.');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 rounded-3xl text-white p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-amber-400 text-emerald-950 font-bold text-xs px-2.5 py-0.5 rounded-full">
              शासकीय व प्रमाणित लॅब
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">{t.soilTesting || 'माती परीक्षण'}</h1>
          <p className="text-emerald-200 text-xs sm:text-sm">
            शेतातील मातीचे परीक्षण करून घ्या; योग्य खत व्यवस्थापनाने खर्चात ३०% बचत करा
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedLab(labs[0] || null);
            setIsRequestModalOpen(true);
          }}
          className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-sm px-6 py-3.5 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 shrink-0"
        >
          <FlaskConical className="w-5 h-5" />
          <span>{t.orderSoilTest || 'नमुना तपासणीसाठी नोंदणी करा'}</span>
        </button>
      </div>

      {/* Guide: How to collect soil sample */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-emerald-100 shadow-sm space-y-3">
        <h3 className="font-bold text-base text-gray-900 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-emerald-700" />
          <span>मातीचा नमुना कसा गोळा करावा? (४ सोप्या पायऱ्या)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          {[
            { step: '१', title: 'V आकाराचा खड्डा', desc: 'शेतात ८-१० ठिकाणी १५ ते २० सेमी खोल V आकाराचा खड्डा करा.' },
            { step: '२', title: 'मातीचे थर एकत्र करा', desc: 'खड्ड्यातील वरचा व बाजूचा थर खरवडून स्वच्छ बादलीत गोळा करा.' },
            { step: '३', title: 'चांगले मिसळा', desc: 'सर्व माती एकत्र करून सावलीत वाळवा आणि चार भाग करून ५०० ग्रॅम ठेवा.' },
            { step: '४', title: 'पिशवीत लेबल लावा', desc: 'शेतकऱ्याचे नाव, गट नंबर, गाव लिहून जवळच्या लॅबमध्ये पाठवा.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100 space-y-1">
              <div className="w-6 h-6 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs">
                {item.step}
              </div>
              <div className="font-bold text-emerald-950">{item.title}</div>
              <p className="text-gray-600 text-[11px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Certified Labs List */}
      <div>
        <h3 className="font-bold text-lg text-gray-900 mb-4">
          महाराष्ट्र राज्य प्रमाणित माती परीक्षण प्रयोगशाळा:
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labs.map((lab) => (
            <div
              key={lab.id}
              className="bg-white rounded-3xl border border-emerald-100 shadow-sm hover:shadow-md p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {lab.isGovernmentApproved ? 'शासकीय मान्यताप्राप्त' : 'प्रमाणित लॅब'}
                  </span>
                  <span className="text-xs font-bold text-emerald-700">{lab.reportDeliveryDays}</span>
                </div>

                <h4 className="font-black text-base text-gray-900 leading-snug">{lab.name}</h4>

                <div className="text-xs text-gray-600 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{lab.address}, {lab.district}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{lab.phone}</span>
                  </div>
                </div>

                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 flex items-center justify-between">
                  <div className="text-xs text-gray-500 font-medium">तपासणी शुल्क</div>
                  <div className="font-black text-base text-emerald-950">
                    {lab.testFee ? `₹${lab.testFee}` : 'नाममात्र शुल्क'}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedLab(lab);
                  setIsRequestModalOpen(true);
                }}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <span>🧪 नमुना गोळा करण्यासाठी बुक करा</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 animate-in fade-in zoom-in-95">
            <div className="bg-emerald-900 text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base">🧪 माती परीक्षण नमुना संकलन विनंती</h3>
                <p className="text-xs text-emerald-200">{selectedLab?.name}</p>
              </div>
              <button
                onClick={() => setIsRequestModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRequestSample} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">गट क्र. / सर्व्हे नंबर</label>
                  <input
                    type="text"
                    value={gatNo}
                    onChange={(e) => setGatNo(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">गाव (Village)</label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                    required
                  />
                </div>
              </div>

              <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 text-xs text-emerald-950 font-medium">
                कृषी सहाय्यक किंवा लॅब प्रतिनिधी तुमच्या शेतावर येऊन नमुना गोळा करतील आणि ७ दिवसांत अहवाल डिजिटल स्वरूपात मिळेल.
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md"
              >
                नमुना संकलन निश्चित करा
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
