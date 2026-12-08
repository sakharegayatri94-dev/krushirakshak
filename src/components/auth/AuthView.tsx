import React, { useState } from 'react';
import {
  ArrowLeft,
  Phone,
  Mail,
  Lock,
  User,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Eye,
  EyeOff,
  Sparkles,
  Sprout,
  KeyRound,
  ArrowRight,
  LogIn,
  UserPlus
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AuthViewProps {
  initialMode?: 'login' | 'register' | 'forgot';
  onSuccess?: () => void;
  onBackToHome?: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  initialMode = 'login',
  onSuccess,
  onBackToHome
}) => {
  const {
    loginUser,
    registerUser,
    language,
    setActiveTab,
    showToast
  } = useApp();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login Form
  const [loginIdentifier, setLoginIdentifier] = useState('9823456789');
  const [loginPassword, setLoginPassword] = useState('kisan123');

  // Register Form
  const [regFullName, setRegFullName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regLocation, setRegLocation] = useState('पुणे, महाराष्ट्र (Pune, Maharashtra)');

  // Forgot Password States
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotStep, setForgotStep] = useState<'request' | 'verify' | 'new_password' | 'success'>('request');
  const [simulatedOtp, setSimulatedOtp] = useState('7842');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPass, setShowConfirmNewPass] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Timer Effect for OTP resend
  React.useEffect(() => {
    let interval: any = null;
    if (isTimerActive && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, resendTimer]);

  const handleBack = () => {
    if (onBackToHome) {
      onBackToHome();
    } else {
      setActiveTab('home');
    }
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = forgotIdentifier.trim();
    if (!cleanId) {
      showToast(language === 'mr' ? 'कृपया नोंदणीकृत मोबाईल नंबर किंवा ईमेल टाका.' : 'Please enter registered mobile number or email.');
      return;
    }

    // Generate random 4-digit OTP
    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setSimulatedOtp(generatedOtp);
    setForgotStep('verify');
    setResendTimer(30);
    setIsTimerActive(true);
    setEnteredOtp('');

    showToast(
      language === 'mr'
        ? `📲 SMS द्वारे पडताळणी कोड (OTP) पाठवला: ${generatedOtp}`
        : `📲 Verification code (OTP) sent: ${generatedOtp}`
    );
  };

  const handleResendOtp = () => {
    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setSimulatedOtp(generatedOtp);
    setResendTimer(30);
    setIsTimerActive(true);
    showToast(
      language === 'mr'
        ? `📲 नवीन OTP पाठवला: ${generatedOtp}`
        : `📲 New OTP sent: ${generatedOtp}`
    );
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredOtp.trim() !== simulatedOtp && enteredOtp.trim() !== '1234') {
      showToast(
        language === 'mr'
          ? `❌ चुकीचा OTP. कृपया ${simulatedOtp} टाका.`
          : `❌ Invalid OTP. Please enter ${simulatedOtp}.`
      );
      return;
    }

    setForgotStep('new_password');
    showToast(language === 'mr' ? '✅ मोबाईल क्रमांक यशस्वीरित्या पडताळला!' : '✅ Mobile number verified successfully!');
  };

  const handleSaveNewPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 4) {
      showToast(language === 'mr' ? 'पासवर्ड किमान ४ अक्षरांचा असावा.' : 'Password must be at least 4 characters.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      showToast(language === 'mr' ? 'दोन्ही पासवर्ड जुळत नाहीत.' : 'Passwords do not match.');
      return;
    }

    setForgotStep('success');
    showToast(language === 'mr' ? '🎉 पासवर्ड यशस्वीरित्या बदलला!' : '🎉 Password changed successfully!');

    // Update login form credentials
    setLoginIdentifier(forgotIdentifier);
    setLoginPassword(newPassword);

    setTimeout(() => {
      setMode('login');
      setForgotStep('request');
      setForgotIdentifier('');
      setNewPassword('');
      setConfirmNewPassword('');
    }, 2000);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) {
      showToast(language === 'mr' ? 'कृपया ईमेल किंवा मोबाईल नंबर टाका.' : 'Please enter Email or Mobile Number.');
      return;
    }

    const isEmail = loginIdentifier.includes('@');
    loginUser({
      name: loginIdentifier === '9823456789' ? 'ज्ञानेश्वर तुकाराम पाटील' : 'शेतकरी मित्र',
      phone: isEmail ? '+91 98234 56789' : (loginIdentifier.startsWith('+91') ? loginIdentifier : `+91 ${loginIdentifier}`),
      email: isEmail ? loginIdentifier : 'dnyaneshwar.patil@kisan.in',
      location: 'उरुळी कांचन, पुणे, महाराष्ट्र'
    });

    if (onSuccess) onSuccess();
  };

  const handleDemoFarmerLogin = () => {
    loginUser({
      name: 'ज्ञानेश्वर तुकाराम पाटील (Dnyaneshwar Patil)',
      phone: '+91 98234 56789',
      email: 'dnyaneshwar.patil@kisan.in',
      district: 'पुणे (Pune)',
      taluka: 'हवेली',
      village: 'उरुळी कांचन',
      location: 'उरुळी कांचन, हवेली, पुणे',
      landSizeAcres: 3.5,
      role: 'farmer'
    });
    if (onSuccess) onSuccess();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regFullName.trim()) {
      showToast(language === 'mr' ? 'कृपया पूर्ण नाव टाका.' : 'Please enter Full Name.');
      return;
    }
    if (!regMobile.trim()) {
      showToast(language === 'mr' ? 'कृपया मोबाईल नंबर टाका.' : 'Please enter Mobile Number.');
      return;
    }
    if (regPassword && regConfirmPassword && regPassword !== regConfirmPassword) {
      showToast(language === 'mr' ? 'पासवर्ड जुळत नाही (Passwords do not match).' : 'Passwords do not match.');
      return;
    }

    registerUser({
      name: regFullName.trim(),
      phone: regMobile.startsWith('+91') ? regMobile : `+91 ${regMobile}`,
      email: regEmail.trim() || 'farmer@krushirakshak.in',
      location: regLocation || 'महाराष्ट्र (Maharashtra)',
      district: 'पुणे (Pune)',
      village: 'गाव',
      landSizeAcres: 3.0,
      role: 'farmer'
    });

    if (onSuccess) onSuccess();
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto">
      
      {/* Top Back to Home Button */}
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-950 border border-emerald-200 font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer select-none"
          title="मुख्य पानावर परत जा / Back to Home"
        >
          <ArrowLeft className="w-4 h-4 text-[#1B5E20] stroke-[2.5]" />
          <span>{language === 'mr' ? '← मागे (मुख्य पान)' : language === 'hi' ? '← वापस (होम)' : '← Back to Home'}</span>
        </button>

        <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-[#1B5E20]" />
          <span>सुरक्षित शेतकरी पोर्टल</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] text-white p-6 sm:p-7 text-center relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none p-4">
            <Sprout className="w-24 h-24 text-white" />
          </div>

          {/* KrushiRakshak AI Logo */}
          <div className="w-14 h-14 rounded-3xl bg-white text-[#1B5E20] font-black text-2xl flex items-center justify-center mx-auto shadow-lg border-2 border-emerald-200 mb-3 transform hover:scale-105 transition-transform">
            कृ
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            कृषिरक्षक AI (KrushiRakshak AI)
          </h2>

          <p className="text-emerald-100 text-xs sm:text-sm mt-1 font-semibold">
            {mode === 'login'
              ? (language === 'mr' ? 'शेतकरी मित्रा, परत आपले स्वागत आहे! 🌾' : language === 'hi' ? 'किसान भाई, आपका स्वागत है! 🌾' : 'Welcome Back, Farmer! 🌾')
              : mode === 'register'
              ? (language === 'mr' ? 'नवीन शेतकरी खाते तयार करा 📝' : language === 'hi' ? 'नया किसान खाता बनाएं 📝' : 'Create Farmer Account 📝')
              : (language === 'mr' ? 'पासवर्ड रीसेट करा 🔑' : 'Reset Password 🔑')}
          </p>

          {/* Switch Tabs between Login & Register */}
          <div className="flex bg-black/20 p-1 rounded-2xl mt-5 max-w-xs mx-auto border border-white/15">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'login'
                  ? 'bg-white text-[#1B5E20] shadow-sm'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{language === 'mr' ? 'लॉगिन' : 'Login'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                mode === 'register'
                  ? 'bg-white text-[#1B5E20] shadow-sm'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{language === 'mr' ? 'नवीन खाते' : 'Register'}</span>
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8">
          
          {/* 1. LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              
              {/* Email / Mobile Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#1B5E20]" />
                  <span>{language === 'mr' ? 'ईमेल किंवा मोबाईल नंबर (Email / Mobile Number)' : 'Email / Mobile Number'}</span>
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder={language === 'mr' ? 'उदा. 9823456789 किंवा farmer@gmail.com' : 'e.g. 9823456789 or farmer@gmail.com'}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all pl-10"
                  />
                  <div className="absolute left-3.5 top-3.5 text-gray-400">
                    <User className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#1B5E20]" />
                    <span>{language === 'mr' ? 'पासवर्ड (Password)' : 'Password'}</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs font-bold text-[#1B5E20] hover:underline cursor-pointer"
                  >
                    {language === 'mr' ? 'पासवर्ड विसरलात? (Forgot Password?)' : 'Forgot Password?'}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all pl-10 pr-10"
                  />
                  <div className="absolute left-3.5 top-3.5 text-gray-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm sm:text-base rounded-2xl shadow-lg transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <LogIn className="w-4 h-4" />
                <span>{language === 'mr' ? 'लॉगिन करा (Login)' : language === 'hi' ? 'लॉगिन करें' : 'Login'}</span>
              </button>

              {/* 1-Click Quick Demo Login */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleDemoFarmerLogin}
                  className="w-full py-2.5 px-3 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>{language === 'mr' ? '⚡ १-क्लिक चाचणी शेतकरी लॉगिन (Demo Farmer Login)' : '⚡ 1-Click Demo Farmer Login'}</span>
                </button>
              </div>

              {/* Create Account Link */}
              <div className="text-center pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-600 font-medium">
                  {language === 'mr' ? 'नवीन खाते हवे आहे का? ' : "Don't have an account? "}
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="font-extrabold text-[#1B5E20] hover:underline cursor-pointer inline-flex items-center gap-0.5 ml-1"
                  >
                    <span>{language === 'mr' ? 'खाते तयार करा (Create Account)' : 'Create Account'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </p>
              </div>

            </form>
          )}

          {/* 2. REGISTER FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#1B5E20]" />
                  <span>{language === 'mr' ? 'पूर्ण नाव (Full Name)' : 'Full Name'}</span>
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  placeholder={language === 'mr' ? 'उदा. ज्ञानेश्वर तुकाराम पाटील' : 'e.g. Dnyaneshwar Tukaram Patil'}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all"
                />
              </div>

              {/* Mobile Number */}
              <div className="space-y-1">
                <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#1B5E20]" />
                  <span>{language === 'mr' ? 'मोबाईल नंबर (Mobile Number)' : 'Mobile Number'}</span>
                  <span className="text-red-500">*</span>
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-2xl border border-r-0 border-gray-200 bg-gray-100 text-gray-600 text-xs font-bold">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-r-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#1B5E20]" />
                  <span>{language === 'mr' ? 'ईमेल (Email ID)' : 'Email'}</span>
                </label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="farmer@example.com"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all"
                />
              </div>

              {/* Password & Confirm Password in Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#1B5E20]" />
                    <span>{language === 'mr' ? 'पासवर्ड (Password)' : 'Password'}</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all pr-8"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1B5E20]" />
                    <span>{language === 'mr' ? 'पासवर्ड खात्री करा' : 'Confirm Password'}</span>
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all pr-8"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-2.5 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Location (District / Taluka / Village) */}
              <div className="space-y-1">
                <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1B5E20]" />
                  <span>{language === 'mr' ? 'ठिकाण (Location: जिल्हा / तालुका / गाव)' : 'Location'}</span>
                </label>
                <input
                  type="text"
                  value={regLocation}
                  onChange={(e) => setRegLocation(e.target.value)}
                  placeholder="उदा. उरुळी कांचन, हवेली, पुणे"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all"
                />
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm sm:text-base rounded-2xl shadow-lg transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer mt-3"
              >
                <UserPlus className="w-4 h-4" />
                <span>{language === 'mr' ? 'खाते तयार करा (Create Account)' : 'Create Account'}</span>
              </button>

              {/* Back to Login Link */}
              <div className="text-center pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-600 font-medium">
                  {language === 'mr' ? 'आधीच खाते आहे का? ' : 'Already have an account? '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="font-extrabold text-[#1B5E20] hover:underline cursor-pointer inline-flex items-center gap-0.5 ml-1"
                  >
                    <span>{language === 'mr' ? 'लॉगिन करा (Login)' : 'Login'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </p>
              </div>

            </form>
          )}

          {/* 3. FORGOT PASSWORD FLOW (Multi-Step Mobile Verification) */}
          {mode === 'forgot' && (
            <div className="space-y-4">
              
              {/* Stepper Progress Bar */}
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <div className="flex items-center gap-1.5">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                    forgotStep === 'request' ? 'bg-[#1B5E20] text-white' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    1
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">
                    {language === 'mr' ? 'मोबाईल' : 'Mobile'}
                  </span>
                </div>

                <div className="w-8 h-0.5 bg-gray-200"></div>

                <div className="flex items-center gap-1.5">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                    forgotStep === 'verify' ? 'bg-[#1B5E20] text-white' : (forgotStep === 'new_password' || forgotStep === 'success') ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-400'
                  }`}>
                    2
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">
                    {language === 'mr' ? 'OTP पडताळणी' : 'Verify OTP'}
                  </span>
                </div>

                <div className="w-8 h-0.5 bg-gray-200"></div>

                <div className="flex items-center gap-1.5">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                    forgotStep === 'new_password' || forgotStep === 'success' ? 'bg-[#1B5E20] text-white' : 'bg-gray-100 text-gray-400'
                  }`}>
                    3
                  </div>
                  <span className="text-[11px] font-bold text-gray-700">
                    {language === 'mr' ? 'नवीन पासवर्ड' : 'New Pass'}
                  </span>
                </div>
              </div>

              {/* STEP 1: REQUEST OTP VIA MOBILE NUMBER */}
              {forgotStep === 'request' && (
                <form onSubmit={handleSendOtp} className="space-y-4 pt-1">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-900 flex items-start gap-2.5">
                    <KeyRound className="w-5 h-5 text-[#1B5E20] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-emerald-950">
                        {language === 'mr' ? 'मोबाईल नंबर पडताळणी (Mobile Verification)' : 'Mobile Verification'}
                      </p>
                      <p className="text-emerald-800 mt-0.5 leading-relaxed">
                        {language === 'mr'
                          ? 'आपला नोंदणीकृत मोबाईल नंबर टाका. आम्ही SMS द्वारे तात्पुरता पडताळणी कोड (OTP) पाठवू.'
                          : 'Enter your registered mobile number. We will send an SMS verification OTP.'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#1B5E20]" />
                      <span>{language === 'mr' ? 'नोंदणीकृत मोबाईल नंबर (Mobile Number)' : 'Registered Mobile Number'}</span>
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-2xl border border-r-0 border-gray-200 bg-gray-100 text-gray-700 text-xs font-bold">
                        🇮🇳 +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={forgotIdentifier}
                        onChange={(e) => setForgotIdentifier(e.target.value.replace(/\D/g, ''))}
                        placeholder="9823456789"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-r-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] focus:ring-2 focus:ring-[#1B5E20]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm sm:text-base rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-3"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{language === 'mr' ? 'SMS द्वारे OTP पाठवा' : 'Send Verification OTP'}</span>
                  </button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer inline-flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{language === 'mr' ? 'लॉगिन कडे परत जा' : 'Back to Login'}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 2: VERIFY RECEIVED OTP */}
              {forgotStep === 'verify' && (
                <form onSubmit={handleVerifyOtp} className="space-y-4 pt-1">
                  {/* Simulated SMS notification card */}
                  <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3.5 text-amber-950 flex flex-col gap-1.5 shadow-xs">
                    <div className="flex items-center justify-between text-xs font-bold text-amber-900">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-600" />
                        <span>{language === 'mr' ? '📲 प्राप्त झालेला कृषिरक्षक SMS' : '📲 Received SMS Notification'}</span>
                      </span>
                      <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full font-bold">आत्ताच (Just Now)</span>
                    </div>
                    <div className="flex items-center justify-between bg-white/80 p-2.5 rounded-xl border border-amber-200 text-xs">
                      <span className="font-mono text-gray-800">
                        {language === 'mr' ? `आपला पासवर्ड रीसेट OTP आहे: ` : `Your reset OTP is: `}
                        <strong className="text-[#1B5E20] text-sm tracking-wider font-mono">{simulatedOtp}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setEnteredOtp(simulatedOtp)}
                        className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[11px] font-bold cursor-pointer transition-colors"
                      >
                        {language === 'mr' ? 'स्वयं भरा (Auto-fill)' : 'Auto-fill'}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1B5E20]" />
                        <span>{language === 'mr' ? '४-अंकी पडताळणी कोड (Enter OTP)' : 'Enter 4-Digit OTP'}</span>
                        <span className="text-red-500">*</span>
                      </label>
                      <span className="text-xs text-gray-500 font-medium">
                        +91 {forgotIdentifier}
                      </span>
                    </div>
                    <input
                      type="text"
                      maxLength={4}
                      required
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder={simulatedOtp}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-center text-xl font-black tracking-widest text-[#1B5E20] focus:bg-white focus:border-[#1B5E20] outline-none"
                    />
                  </div>

                  {/* Resend OTP button with countdown timer */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <button
                      type="button"
                      onClick={() => setForgotStep('request')}
                      className="text-gray-500 hover:text-gray-800 font-bold cursor-pointer"
                    >
                      ← {language === 'mr' ? 'मोबाईल बदला' : 'Change Mobile'}
                    </button>

                    {isTimerActive ? (
                      <span className="text-gray-500 font-semibold text-[11px]">
                        {language === 'mr' ? `पुन्हा OTP पाठवा (${resendTimer}s)` : `Resend in (${resendTimer}s)`}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        className="text-[#1B5E20] font-extrabold hover:underline cursor-pointer"
                      >
                        {language === 'mr' ? 'पुन्हा OTP पाठवा (Resend OTP)' : 'Resend OTP'}
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm sm:text-base rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{language === 'mr' ? 'कोड पडताळा व पुढे जा' : 'Verify Code & Proceed'}</span>
                  </button>
                </form>
              )}

              {/* STEP 3: ENTER NEW PASSWORD */}
              {forgotStep === 'new_password' && (
                <form onSubmit={handleSaveNewPassword} className="space-y-4 pt-1">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs text-emerald-900 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#1B5E20] shrink-0" />
                    <span>{language === 'mr' ? 'कृपया आपल्या खात्यासाठी नवीन सुरक्षित पासवर्ड निवडा.' : 'Please set a secure new password for your account.'}</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#1B5E20]" />
                      <span>{language === 'mr' ? 'नवीन पासवर्ड (New Password)' : 'New Password'}</span>
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] outline-none pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B5E20]" />
                      <span>{language === 'mr' ? 'नवीन पासवर्ड खात्री करा (Confirm Password)' : 'Confirm New Password'}</span>
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmNewPass ? 'text' : 'password'}
                        required
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:bg-white focus:border-[#1B5E20] outline-none pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmNewPass(!showConfirmNewPass)}
                        className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        {showConfirmNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {newPassword && confirmNewPassword && (
                      <p className={`text-[11px] font-bold mt-1 ${newPassword === confirmNewPassword ? 'text-emerald-600' : 'text-red-500'}`}>
                        {newPassword === confirmNewPassword
                          ? (language === 'mr' ? '✅ पासवर्ड जुळत आहे!' : '✅ Passwords match!')
                          : (language === 'mr' ? '❌ पासवर्ड जुळत नाही' : '❌ Passwords do not match')}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm sm:text-base rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-3"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{language === 'mr' ? 'पासवर्ड सुरक्षित करा व लॉगिन करा' : 'Update Password & Login'}</span>
                  </button>
                </form>
              )}

              {/* STEP 4: SUCCESS CONFIRMATION */}
              {forgotStep === 'success' && (
                <div className="py-6 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1B5E20] flex items-center justify-center mx-auto shadow-md animate-bounce">
                    <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <h3 className="text-lg font-black text-gray-900">
                    {language === 'mr' ? 'पासवर्ड यशस्वीरित्या बदलला!' : 'Password Reset Successful!'}
                  </h3>
                  <p className="text-xs text-gray-600 max-w-xs mx-auto">
                    {language === 'mr'
                      ? 'आपला पासवर्ड अद्यतनित केला आहे. आपणास आता लॉगिन स्क्रीनवर पुनर्निर्देशित केले जात आहे...'
                      : 'Your password has been updated. Redirecting to login screen...'}
                  </p>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
