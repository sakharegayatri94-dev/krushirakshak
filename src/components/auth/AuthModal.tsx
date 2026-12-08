import React, { useState } from 'react';
import {
  X,
  Phone,
  Lock,
  User,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  KeyRound,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authMode,
    setAuthMode,
    loginUser,
    registerUser,
    language
  } = useApp();

  const [loginPhone, setLoginPhone] = useState('9823456789');
  const [loginPassword, setLoginPassword] = useState('kisan123');
  const [showPassword, setShowPassword] = useState(false);

  // Register Form
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regDistrict, setRegDistrict] = useState('पुणे (Pune)');
  const [regVillage, setRegVillage] = useState('');
  const [regLand, setRegLand] = useState('3');
  const [regPassword, setRegPassword] = useState('');

  // Forgot Password
  const [forgotPhone, setForgotPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVal, setOtpVal] = useState('');
  const [newPass, setNewPass] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPhone) return;

    loginUser({
      name: loginPhone === '9823456789' ? 'ज्ञानेश्वर तुकाराम पाटील' : 'शेतकरी मित्र',
      phone: `+91 ${loginPhone.replace('+91', '').trim()}`,
      district: 'पुणे (Pune)',
      village: 'उरुळी कांचन'
    });
  };

  const handleDemoFarmerLogin = () => {
    loginUser({
      name: 'ज्ञानेश्वर तुकाराम पाटील (Dnyaneshwar Patil)',
      phone: '+91 98234 56789',
      district: 'पुणे (Pune)',
      taluka: 'हवेली',
      village: 'उरुळी कांचन',
      landSizeAcres: 3.5,
      role: 'farmer'
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regPhone) return;

    registerUser({
      name: regName,
      phone: regPhone.startsWith('+91') ? regPhone : `+91 ${regPhone}`,
      district: regDistrict,
      village: regVillage || 'गाव',
      landSizeAcres: parseFloat(regLand) || 2,
      role: 'farmer'
    });
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      if (!forgotPhone) return;
      setOtpSent(true);
    } else {
      setResetSuccess(true);
      setTimeout(() => {
        setAuthMode('login');
        setResetSuccess(false);
        setOtpSent(false);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-emerald-100 flex flex-col max-h-[90vh]">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white p-6 relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-white text-[#1B5E20] font-black text-xl flex items-center justify-center shadow-md">
              कृ
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">कृषिरक्षक AI</h2>
              <p className="text-xs text-emerald-100">शेतकऱ्यांचा विश्वासू डिजिटल साथीदार</p>
            </div>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex bg-black/20 p-1 rounded-2xl mt-4">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                authMode === 'login'
                  ? 'bg-white text-[#1B5E20] shadow-sm'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              लॉगिन (Login)
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                authMode === 'register'
                  ? 'bg-white text-[#1B5E20] shadow-sm'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              नवीन खाते (Register)
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          
          {/* 1. LOGIN VIEW */}
          {authMode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Fast 1-Click Farmer Login Banner */}
              <div className="bg-[#E8F5E9] border border-emerald-300 rounded-2xl p-3.5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-[#1B5E20] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>त्वरित शेतकरी लॉगिन</span>
                  </div>
                  <div className="text-[11px] text-gray-600 mt-0.5">ज्ञानेश्वर पाटील (३.५ एकर)</div>
                </div>
                <button
                  type="button"
                  onClick={handleDemoFarmerLogin}
                  className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-transform active:scale-95 shadow-xs cursor-pointer"
                >
                  १-क्लिक प्रवेश
                </button>
              </div>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink mx-3 text-xs text-gray-400 font-medium">किंवा फोन नंबरने लॉगिन करा</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  मोबाईल नंबर (Mobile Number)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={loginPhone}
                    onChange={(e) => setLoginPhone(e.target.value)}
                    placeholder="उदा. 9823456789"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-gray-700">
                    पासवर्ड (Password)
                  </label>
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    className="text-xs text-[#1B5E20] hover:underline font-bold"
                  >
                    पासवर्ड विसरलात?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm py-3.5 rounded-2xl shadow-md transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>लॉगिन करा</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <span className="text-xs text-gray-500">नवीन शेतकरी आहात? </span>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className="text-xs font-bold text-[#1B5E20] hover:underline cursor-pointer"
                >
                  येथे मोफत खाते तयार करा
                </button>
              </div>
            </form>
          )}

          {/* 2. REGISTER VIEW */}
          {authMode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  शेतकऱ्याचे पूर्ण नाव (Full Name) *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="उदा. रमेश मारुती शिंदे"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  मोबाईल नंबर (Mobile Number) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="उदा. 9876543210"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    जिल्हा (District)
                  </label>
                  <select
                    value={regDistrict}
                    onChange={(e) => setRegDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                  >
                    <option value="पुणे (Pune)">पुणे</option>
                    <option value="नाशिक (Nashik)">नाशिक</option>
                    <option value="लातूर (Latur)">लातूर</option>
                    <option value="अकोला (Akola)">अकोला</option>
                    <option value="जळगाव (Jalgaon)">जळगाव</option>
                    <option value="कोल्हापूर (Kolhapur)">कोल्हापूर</option>
                    <option value="सोलापूर (Solapur)">सोलापूर</option>
                    <option value="छत्रपती संभाजीनगर">संभाजीनगर</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    गाव (Village)
                  </label>
                  <input
                    type="text"
                    value={regVillage}
                    onChange={(e) => setRegVillage(e.target.value)}
                    placeholder="उदा. बारामती"
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    जमीन (एकर)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={regLand}
                    onChange={(e) => setRegLand(e.target.value)}
                    placeholder="उदा. 3.5"
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    पासवर्ड सेट करा *
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••"
                    required
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1 text-xs text-gray-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>आपली शेती माहिती १००% सुरक्षित ठेवली जाईल.</span>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm py-3.5 rounded-2xl shadow-md transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>खाते तयार करा</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>

              <div className="text-center">
                <span className="text-xs text-gray-500">आधीच खाते आहे? </span>
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className="text-xs font-bold text-[#1B5E20] hover:underline cursor-pointer"
                >
                  येथे लॉगिन करा
                </button>
              </div>
            </form>
          )}

          {/* 3. FORGOT PASSWORD VIEW */}
          {authMode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div className="text-center py-2">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-2">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-sm text-gray-800">पासवर्ड रीसेट करा</h3>
                <p className="text-xs text-gray-500 mt-0.5">आपल्या नोंदणीकृत मोबाईल नंबरवर OTP पाठवला जाईल.</p>
              </div>

              {resetSuccess ? (
                <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 text-center text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>पासवर्ड यशस्वीरित्या बदलला आहे! लॉगिन करत आहे...</span>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">
                      नोंदणीकृत मोबाईल नंबर
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={forgotPhone}
                        onChange={(e) => setForgotPhone(e.target.value)}
                        placeholder="उदा. 9823456789"
                        required
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {otpSent && (
                    <div className="space-y-3 animate-in fade-in">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          OTP कोड (SMS द्वारे आलेला 4-अंकी कोड)
                        </label>
                        <input
                          type="text"
                          value={otpVal}
                          onChange={(e) => setOtpVal(e.target.value)}
                          placeholder="1234"
                          maxLength={6}
                          required
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-center text-lg tracking-widest font-black"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          नवीन पासवर्ड
                        </label>
                        <input
                          type="password"
                          value={newPass}
                          onChange={(e) => setNewPass(e.target.value)}
                          placeholder="नवीन पासवर्ड टाका"
                          required
                          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-sm py-3 rounded-2xl shadow-md transition-all"
                  >
                    {otpSent ? 'पासवर्ड सेव्ह करा' : 'OTP पाठवा'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="w-full text-xs text-gray-500 font-bold hover:underline py-1 text-center"
                  >
                    ← लॉगिन पृष्ठावर परत जा
                  </button>
                </>
              )}
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
