import React, { useState } from 'react';
import {
  Sprout,
  Mic,
  Bell,
  Globe,
  User as UserIcon,
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  FileText,
  ShoppingBag,
  Wrench,
  FlaskConical,
  Activity,
  Award,
  Stethoscope,
  ShoppingCart,
  LogIn,
  LogOut,
  Package
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Language, UserRole } from '../types';

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    user,
    isAuthenticated,
    logoutUser,
    setIsAuthModalOpen,
    setAuthMode,
    switchUserRole,
    activeTab,
    setActiveTab,
    openVoiceAssistant,
    setIsEligibilityOpen,
    setIsTrackAppOpen,
    cartItemCount,
    setIsCartDrawerOpen
  } = useApp();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.home, icon: Sprout },
    { id: 'cropHealth', label: t.cropHealth, icon: Activity },
    { id: 'marketplace', label: t.buyProducts, icon: ShoppingBag },
    { id: 'orders', label: t.myOrders, icon: Package },
    { id: 'equipment', label: t.equipmentRental, icon: Wrench },
    { id: 'soil', label: t.soilTesting, icon: FlaskConical },
    { id: 'schemes', label: t.schemes, icon: FileText, badge: 'MahaDBT' },
    { id: 'experts', label: t.expertConsultation, icon: Stethoscope, badge: 'KVK' },
    { id: 'myActivity', label: t.profile, icon: UserIcon }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      {/* Top Banner with Emergency Toll Free & Govt Verification */}
      <div className="bg-[#0E3D12] text-emerald-100 text-xs px-4 sm:px-8 py-1.5 flex items-center justify-between font-medium">
        <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap">
          <span className="bg-amber-400 text-[#0E3D12] font-black text-[10px] px-2 py-0.5 rounded-full shadow-xs">
            महाराष्ट्र शासन व केंद्र अधिकृत
          </span>
          <span className="text-emerald-200">📞 किसान हेल्पलाइन (Kisan Call Center): 1800-180-1551 (टोल फ्री)</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-xs text-emerald-200 font-medium">
          <span>MahaDBT • PM-KISAN • १ रु. पीक विमा</span>
        </div>
      </div>

      {/* Main Rich Green Top Bar */}
      <div className="bg-[#1B5E20] text-white px-4 sm:px-8 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#1B5E20] font-black text-xl shadow-md border-2 border-emerald-200 group-hover:scale-105 transition-transform">
              कृ
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                  कृषिरक्षक AI
                </span>
                <span className="bg-white/15 text-emerald-100 text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/20 hidden sm:inline-block">
                  AI शेतकरी मित्र
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-200 opacity-90">
                KrushiRakshak AI • महाराष्ट्र
              </span>
            </div>
          </div>

          {/* Center Voice AI Action Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => openVoiceAssistant()}
              className="flex items-center gap-2.5 bg-[#2E7D32] hover:bg-[#388E3C] text-white font-bold text-sm px-5 py-2 rounded-2xl shadow-md border border-white/20 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Mic className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>🎤 {t.speakToAI}</span>
            </button>
          </div>

          {/* Right Action Controls: Language, Cart, Profile/Auth */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Language Switcher Pill Container */}
            <div className="flex bg-[#2E7D32] rounded-2xl p-1 border border-emerald-600/50 shadow-inner">
              <button
                onClick={() => setLanguage('mr')}
                className={`px-2.5 sm:px-3.5 py-1 rounded-xl text-xs transition-all ${
                  language === 'mr'
                    ? 'bg-white text-[#1B5E20] font-extrabold shadow-sm'
                    : 'text-white/90 hover:text-white font-semibold'
                }`}
              >
                मराठी
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`px-2.5 sm:px-3.5 py-1 rounded-xl text-xs transition-all ${
                  language === 'hi'
                    ? 'bg-white text-[#1B5E20] font-extrabold shadow-sm'
                    : 'text-white/90 hover:text-white font-semibold'
                }`}
              >
                हिंदी
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 sm:px-3.5 py-1 rounded-xl text-xs transition-all ${
                  language === 'en'
                    ? 'bg-white text-[#1B5E20] font-extrabold shadow-sm'
                    : 'text-white/90 hover:text-white font-semibold'
                }`}
              >
                ENG
              </button>
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative w-10 h-10 rounded-2xl bg-[#2E7D32] hover:bg-[#388E3C] flex items-center justify-center text-white transition-transform active:scale-95 shadow-sm border border-white/20 cursor-pointer"
              title="माझी खरेदी कार्ट"
            >
              <ShoppingCart className="w-5 h-5 text-amber-300" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-[#0E3D12] text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#1B5E20] shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Profile / Auth Avatar */}
            <div className="relative">
              {isAuthenticated ? (
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 group cursor-pointer bg-white/10 hover:bg-white/20 px-2.5 py-1.5 rounded-2xl border border-white/15 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-400 border-2 border-white flex items-center justify-center text-[#1B5E20] font-black text-xs shadow-xs">
                    {user.name ? user.name.charAt(0) : 'श'}
                  </div>
                  <div className="hidden xl:flex flex-col text-left">
                    <span className="text-xs font-bold text-white truncate max-w-[100px]">
                      {user.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-emerald-200">{user.district || 'पुणे'}</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-200 hidden sm:block opacity-75" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setIsAuthModalOpen(true);
                  }}
                  className="bg-amber-400 hover:bg-amber-300 text-[#0E3D12] font-black text-xs px-3.5 py-2 rounded-2xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>लॉगिन करा</span>
                </button>
              )}

              {/* Profile Dropdown Menu */}
              {isProfileMenuOpen && isAuthenticated && (
                <div className="absolute right-0 top-12 w-60 bg-white rounded-3xl shadow-2xl border border-gray-200 py-3 z-50 text-gray-900 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2 border-b border-gray-100 mb-1">
                    <div className="text-xs font-black text-gray-900">{user.name}</div>
                    <div className="text-[11px] text-gray-500">{user.village}, {user.district}</div>
                    <div className="text-[11px] text-[#1B5E20] font-bold mt-0.5">🌾 {user.landSizeAcres} एकर शेतजमीन</div>
                  </div>

                  <div className="px-2 space-y-1">
                    <button
                      onClick={() => {
                        setActiveTab('myActivity');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold rounded-xl text-gray-700 hover:bg-[#F1F8E9] hover:text-[#1B5E20] flex items-center gap-2"
                    >
                      <UserIcon className="w-4 h-4 text-[#1B5E20]" />
                      <span>माझी प्रोफाइल (Profile)</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('orders');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold rounded-xl text-gray-700 hover:bg-[#F1F8E9] hover:text-[#1B5E20] flex items-center gap-2"
                    >
                      <Package className="w-4 h-4 text-[#1B5E20]" />
                      <span>माझ्या ऑर्डर्स (My Orders)</span>
                    </button>
                  </div>

                  <div className="px-3.5 py-1.5 text-[10px] uppercase font-black text-gray-400 tracking-wider border-t border-gray-100 mt-2">
                    भूमिका (Role):
                  </div>
                  <div className="px-2 space-y-0.5">
                    {(['farmer', 'expert', 'buyer', 'admin'] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        onClick={() => {
                          switchUserRole(r);
                          setIsProfileMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-bold rounded-xl flex items-center justify-between ${
                          user.role === r ? 'bg-[#F1F8E9] text-[#1B5E20]' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <span>{t[r]}</span>
                        {user.role === r && <ShieldCheck className="w-4 h-4 text-[#1B5E20]" />}
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 mt-2 pt-1 px-2">
                    <button
                      onClick={() => {
                        logoutUser();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold rounded-xl text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>लॉगआउट करा (Logout)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="lg:hidden w-9 h-9 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Secondary Desktop Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="hidden lg:flex items-center gap-1 py-2 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#1B5E20] text-white shadow-xs'
                    : 'text-gray-700 hover:bg-[#F1F8E9] hover:text-[#1B5E20]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-[#1B5E20]'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-md ${
                    isActive ? 'bg-amber-400 text-[#1B5E20]' : 'bg-[#F1F8E9] text-[#1B5E20] border border-[#C8E6C9]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="ml-auto flex items-center gap-2 pl-2">
            <button
              onClick={() => setIsEligibilityOpen(true)}
              className="bg-amber-400 hover:bg-amber-500 text-[#0E3D12] font-black text-xs px-3.5 py-2 rounded-2xl shadow-xs transition-all transform hover:scale-105 active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>🌾</span>
              <span>{t.checkEligibilityBtn}</span>
            </button>
            <button
              onClick={() => setIsTrackAppOpen(true)}
              className="bg-[#F1F8E9] hover:bg-[#E8F5E9] text-[#1B5E20] border border-[#C8E6C9] font-bold text-xs px-3.5 py-2 rounded-2xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>🔍</span>
              <span>{t.trackApplicationBtn}</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileNavOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-2 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setIsEligibilityOpen(true);
                setIsMobileNavOpen(false);
              }}
              className="bg-amber-400 text-[#0E3D12] font-black text-xs p-3 rounded-2xl text-center shadow-xs"
            >
              🌾 {t.checkEligibilityBtn}
            </button>
            <button
              onClick={() => {
                setIsTrackAppOpen(true);
                setIsMobileNavOpen(false);
              }}
              className="bg-[#F1F8E9] text-[#1B5E20] border border-[#C8E6C9] font-bold text-xs p-3 rounded-2xl text-center"
            >
              🔍 {t.trackApplicationBtn}
            </button>
          </div>

          <div className="pt-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl font-bold text-xs sm:text-sm ${
                    isActive ? 'bg-[#1B5E20] text-white' : 'text-gray-800 hover:bg-[#F1F8E9]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-bold bg-amber-400 text-[#1B5E20] px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
