import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Award,
  FileText,
  ShoppingBag,
  Wrench,
  FlaskConical,
  User,
  CheckCircle2,
  Clock,
  MapPin,
  Save,
  ShieldCheck,
  Package,
  Heart,
  Settings,
  Globe,
  LogOut,
  Bell,
  Phone,
  Mail,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Leaf
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SchemeApplication, ProduceListing, EquipmentBooking, SoilTestRequest, Language } from '../../types';

export const MyActivityView: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    user,
    setUser,
    showToast,
    setIsTrackAppOpen,
    setActiveTab,
    logoutUser
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'orders' | 'schemes' | 'wishlist' | 'settings'>('profile');
  const [applications, setApplications] = useState<SchemeApplication[]>([]);
  const [produceListings, setProduceListings] = useState<ProduceListing[]>([]);
  const [bookings, setBookings] = useState<EquipmentBooking[]>([]);

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: user.name || 'ज्ञानेश्वर तुकाराम पाटील',
    phone: user.phone || '+91 98234 56789',
    email: 'dnyaneshwar.patil@kisan.in',
    district: user.district || 'पुणे (Pune)',
    taluka: user.taluka || 'हवेली',
    village: user.village || 'उरुळी कांचन',
    landSizeAcres: user.landSizeAcres?.toString() || '3.5',
    primaryCrop: 'सोयाबीन, कांदा व ऊस (Soybean, Onion, Sugarcane)'
  });

  // Settings State
  const [settings, setSettings] = useState({
    whatsappAlerts: true,
    weatherSms: true,
    mandiPriceNotifications: true,
    pmKisanSms: true
  });

  // Wishlist Demo Items
  const [wishlist, setWishlist] = useState([
    {
      id: 'w1',
      title: 'इफको नॅनो युरिया (५०० मिली)',
      category: 'खते व पोषकतत्वे',
      price: '₹२२५',
      originalPrice: '₹२४०',
      rating: 4.8,
      inStock: true
    },
    {
      id: 'w2',
      title: 'कोराजेन कीटकनाशक (१५० मिली)',
      category: 'कीटकनाशक व बुरशीनाशक',
      price: '₹१,७५०',
      originalPrice: '₹१,८९०',
      rating: 4.9,
      inStock: true
    },
    {
      id: 'w3',
      title: '१० एचपी डिझेल पॉवर टिलर (भाड्याने)',
      category: 'शेती अवजारे',
      price: '₹३५० / तास',
      originalPrice: '₹४००',
      rating: 4.7,
      inStock: true
    }
  ]);

  const fetchData = async () => {
    try {
      const [appRes, prodRes, eqRes] = await Promise.all([
        fetch(`/api/schemes/applications/my?userId=${user.id}`),
        fetch(`/api/marketplace/produce`),
        fetch(`/api/equipment/bookings/my?userId=${user.id}`)
      ]);

      const [appData, prodData, eqData] = await Promise.all([
        appRes.json(),
        prodRes.json(),
        eqRes.json()
      ]);

      if (appData.success) setApplications(appData.applications);
      if (prodData.success) {
        const myProd = prodData.produceListings.filter((p: any) => p.farmerId === user.id);
        setProduceListings(myProd);
      }
      if (eqData.success) setBookings(eqData.bookings);
    } catch (err) {
      console.error('Error fetching user activity:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user.id,
          ...profileForm,
          landSizeAcres: parseFloat(profileForm.landSizeAcres) || 0
        })
      });

      const data = await res.json();
      if (data.success && data.user) {
        setUser(data.user);
        showToast(language === 'mr' ? '✅ शेतकरी प्रोफाइल यशस्वीरित्या सेव्ह केले!' : 'Profile updated successfully!');
      } else {
        // Fallback local update
        setUser({
          ...user,
          name: profileForm.name,
          phone: profileForm.phone,
          district: profileForm.district,
          taluka: profileForm.taluka,
          village: profileForm.village,
          landSizeAcres: parseFloat(profileForm.landSizeAcres) || 3.5
        });
        showToast(language === 'mr' ? '✅ शेतकरी प्रोफाइल सेव्ह झाले!' : 'Profile saved successfully!');
      }
    } catch (err) {
      setUser({
        ...user,
        name: profileForm.name,
        phone: profileForm.phone,
        district: profileForm.district,
        taluka: profileForm.taluka,
        village: profileForm.village,
        landSizeAcres: parseFloat(profileForm.landSizeAcres) || 3.5
      });
      showToast(language === 'mr' ? '✅ शेतकरी प्रोफाइल सेव्ह झाले!' : 'Profile saved successfully!');
    }
  };

  const handleRemoveWishlist = (id: string) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
    showToast(language === 'mr' ? 'आयटम विशलिस्ट मधून काढला' : 'Item removed from wishlist');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-950 border border-emerald-200 font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer select-none"
          title="मुख्य पानावर परत जा / Back to Home"
        >
          <ArrowLeft className="w-4 h-4 text-[#1B5E20] stroke-[2.5]" />
          <span>{language === 'mr' ? 'मागे (मुख्य पान)' : language === 'hi' ? 'वापस (होम)' : 'Back to Home'}</span>
        </button>

        <button
          onClick={logoutUser}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer select-none"
          title="खात्यातून बाहेर पडा / Logout"
        >
          <LogOut className="w-4 h-4" />
          <span>{language === 'mr' ? 'लॉगआउट (Logout)' : 'Logout'}</span>
        </button>
      </div>

      {/* 1. USER PROFILE BANNER (SIH-Grade Clean Tech Header) */}
      <div className="bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] rounded-3xl text-white p-6 sm:p-8 shadow-xl border border-emerald-500/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-3xl bg-amber-400 text-[#0E3D12] font-black text-2xl sm:text-3xl flex items-center justify-center border-4 border-white/20 shadow-lg">
                {user.name ? user.name.charAt(0) : 'कृ'}
              </div>
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full border-2 border-[#1B5E20]">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight">{user.name || 'ज्ञानेश्वर तुकाराम पाटील'}</h1>
                <span className="bg-amber-400 text-[#0E3D12] font-black text-[11px] px-2.5 py-0.5 rounded-full shadow-xs">
                  🌾 अधिकृत शेतकरी (Verified)
                </span>
              </div>
              <div className="text-xs sm:text-sm text-emerald-100 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-amber-300" /> {user.phone || '+91 98234 56789'}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-amber-300" /> {user.email || profileForm.email || 'dnyaneshwar.patil@kisan.in'}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-amber-300" /> {user.location || `${user.village || 'उरुळी कांचन'}, ${user.district || 'पुणे'}`}</span>
              </div>
              <div className="text-[11px] text-emerald-200 font-medium pt-0.5">
                🌱 शेतजमीन: <span className="font-bold text-white">{user.landSizeAcres || '३.५'} एकर</span> • MahaDBT आयडी: <span className="font-mono font-bold text-amber-300">MH-PUN-2026-8942</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <button
              onClick={() => setIsTrackAppOpen(true)}
              className="flex-1 sm:flex-none bg-amber-400 hover:bg-amber-300 text-[#0E3D12] font-black text-xs px-4 py-3 rounded-2xl shadow transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>🔍</span>
              <span>{t.trackApplicationBtn}</span>
            </button>
            <button
              onClick={logoutUser}
              className="bg-red-500/20 hover:bg-red-500/30 text-white font-bold text-xs px-4 py-3 rounded-2xl border border-red-300/30 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              title="खात्यातून बाहेर पडा"
            >
              <LogOut className="w-4 h-4 text-red-300" />
              <span>लॉगआउट</span>
            </button>
          </div>

        </div>

        {/* Ambient background blur */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none"></div>
      </div>

      {/* Quick Profile Options Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        <button
          onClick={() => setActiveTab('orders')}
          className="bg-white hover:bg-emerald-50 p-3.5 rounded-2xl border border-gray-200 shadow-2xs flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Package className="w-5 h-5" />
          </div>
          <span className="text-xs font-black text-gray-900">📦 {language === 'mr' ? 'माझ्या ऑर्डर्स' : 'My Orders'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('wishlist')}
          className={`p-3.5 rounded-2xl border shadow-2xs flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer group ${
            activeSubTab === 'wishlist' ? 'bg-[#1B5E20] text-white border-[#1B5E20]' : 'bg-white hover:bg-emerald-50 text-gray-900 border-gray-200'
          }`}
        >
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
            activeSubTab === 'wishlist' ? 'bg-white/20 text-white' : 'bg-rose-100 text-rose-700'
          }`}>
            <Heart className="w-5 h-5" />
          </div>
          <span className="text-xs font-black">❤️ {language === 'mr' ? 'विशलिस्ट' : 'Wishlist'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('settings')}
          className={`p-3.5 rounded-2xl border shadow-2xs flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer group ${
            activeSubTab === 'settings' ? 'bg-[#1B5E20] text-white border-[#1B5E20]' : 'bg-white hover:bg-emerald-50 text-gray-900 border-gray-200'
          }`}
        >
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
            activeSubTab === 'settings' ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-700'
          }`}>
            <Globe className="w-5 h-5" />
          </div>
          <span className="text-xs font-black">🌐 {language === 'mr' ? 'भाषा (Language)' : 'Language'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('settings')}
          className={`p-3.5 rounded-2xl border shadow-2xs flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer group ${
            activeSubTab === 'settings' ? 'bg-[#1B5E20] text-white border-[#1B5E20]' : 'bg-white hover:bg-emerald-50 text-gray-900 border-gray-200'
          }`}
        >
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
            activeSubTab === 'settings' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
          }`}>
            <Settings className="w-5 h-5" />
          </div>
          <span className="text-xs font-black">⚙️ {language === 'mr' ? 'सेटिंग्ज' : 'Settings'}</span>
        </button>

        <button
          onClick={logoutUser}
          className="col-span-2 sm:col-span-1 bg-red-50 hover:bg-red-100 p-3.5 rounded-2xl border border-red-200 shadow-2xs flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-red-200 text-red-800 flex items-center justify-center group-hover:scale-110 transition-transform">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="text-xs font-black text-red-700">🚪 {language === 'mr' ? 'लॉगआउट' : 'Logout'}</span>
        </button>
      </div>

      {/* 2. PROFILE NAVIGATION TABS */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-2xs overflow-x-auto no-scrollbar">
        {[
          { id: 'profile', label: language === 'mr' ? 'शेतकरी प्रोफाइल' : language === 'hi' ? 'किसान प्रोफाइल' : 'Profile Info', icon: User },
          { id: 'orders', label: language === 'mr' ? 'माझ्या ऑर्डर्स' : language === 'hi' ? 'मेरी ऑर्डर्स' : 'My Orders', icon: Package },
          { id: 'schemes', label: language === 'mr' ? `शासकीय अर्ज (${applications.length})` : `सरकारी योजना (${applications.length})`, icon: FileText },
          { id: 'wishlist', label: language === 'mr' ? `विशलिस्ट / सेव्ह (${wishlist.length})` : `विशलिस्ट (${wishlist.length})`, icon: Heart },
          { id: 'settings', label: language === 'mr' ? 'सूचना व सेटिंग्ज' : language === 'hi' ? 'सेटिंग्स व भाषा' : 'Settings & Language', icon: Settings }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#1B5E20] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-emerald-50 hover:text-[#1B5E20]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-gray-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. TAB 1: PROFILE INFO & FARM DETAILS */}
      {activeSubTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Edit Form */}
          <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-black text-lg text-gray-900">
                  {language === 'mr' ? 'शेतकरी माहिती अद्ययावत करा' : 'Update Farmer Profile'}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  शासकीय योजना आणि अचूक कृषी सल्ल्यासाठी तुमची माहिती अचूक ठेवा.
                </p>
              </div>
              <span className="text-[10px] font-bold bg-emerald-50 text-[#1B5E20] px-2.5 py-1 rounded-full border border-emerald-200">
                १००% सुरक्षित
              </span>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    शेतकऱ्याचे पूर्ण नाव (Full Name) *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      required
                      className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    मोबाईल नंबर (Phone Number) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      required
                      className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    ईमेल पत्ता (Email Address)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    जिल्हा (District) *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={profileForm.district}
                      onChange={(e) => setProfileForm({ ...profileForm, district: e.target.value })}
                      required
                      className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    तालुका (Taluka)
                  </label>
                  <input
                    type="text"
                    value={profileForm.taluka}
                    onChange={(e) => setProfileForm({ ...profileForm, taluka: e.target.value })}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    गाव (Village)
                  </label>
                  <input
                    type="text"
                    value={profileForm.village}
                    onChange={(e) => setProfileForm({ ...profileForm, village: e.target.value })}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    शेतजमीन (एकरात / Acres) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={profileForm.landSizeAcres}
                    onChange={(e) => setProfileForm({ ...profileForm, landSizeAcres: e.target.value })}
                    required
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    मुख्य पिके (Primary Crops)
                  </label>
                  <input
                    type="text"
                    value={profileForm.primaryCrop}
                    onChange={(e) => setProfileForm({ ...profileForm, primaryCrop: e.target.value })}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-xs py-3 px-6 rounded-2xl flex items-center gap-2 shadow-md transition-all transform active:scale-95 cursor-pointer"
                >
                  <Save className="w-4 h-4 text-amber-300" />
                  <span>{language === 'mr' ? 'प्रोफाइल माहिती सेव्ह करा' : 'Save Profile Details'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Farm Card & Govt Schemes Status */}
          <div className="space-y-4">
            
            <div className="bg-[#F1F8E9] border border-emerald-200 rounded-3xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#1B5E20] text-white flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-amber-300" />
                </div>
                <h4 className="font-black text-sm text-gray-900">डिजिटल किसान कार्ड (Kisan Card)</h4>
              </div>

              <div className="space-y-2 text-xs text-gray-700">
                <div className="flex justify-between py-1 border-b border-emerald-200/60">
                  <span className="text-gray-500">शेतकरी वर्ग:</span>
                  <span className="font-bold text-[#1B5E20]">लहान व अल्पभूधारक (SF/MF)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-emerald-200/60">
                  <span className="text-gray-500">माती आरोग्य पत्रिका:</span>
                  <span className="font-bold text-emerald-700">✅ प्रमाणित (Valid 2026)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-emerald-200/60">
                  <span className="text-gray-500">PM-KISAN ई-केवायसी:</span>
                  <span className="font-bold text-emerald-700">✅ पूर्ण (Active)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">पीक विमा स्थिती:</span>
                  <span className="font-bold text-[#1B5E20]">१ रु. विमा संरक्षित</span>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('schemes')}
                className="w-full bg-white hover:bg-gray-50 text-[#1B5E20] font-bold text-xs py-2.5 rounded-xl border border-emerald-300 transition-colors shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              >
                <span>अनुदान योजना तपासा</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Helpline Support */}
            <div className="bg-white border border-gray-200 rounded-3xl p-5 space-y-2.5 shadow-2xs">
              <h4 className="font-bold text-xs text-gray-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>शेतकरी तांत्रिक सहाय्यता</span>
              </h4>
              <p className="text-[11px] text-gray-500">
                खाते व्यवस्थापन किंवा शासकीय अर्जात मदत हवी असल्यास संपर्क करा.
              </p>
              <div className="text-xs font-bold text-gray-900 bg-gray-50 p-2.5 rounded-xl flex items-center justify-between">
                <span>📞 हेल्पलाइन:</span>
                <span className="text-blue-700">1800-180-1551</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 4. TAB 2: MY ORDERS QUICK VIEW */}
      {activeSubTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-base text-gray-900">
              {language === 'mr' ? 'माझ्या ताज्या ऑर्डर्स' : 'My Recent Purchases'}
            </h3>
            <button
              onClick={() => setActiveTab('orders')}
              className="text-xs font-bold text-[#1B5E20] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>सर्व ऑर्डर्स ट्रॅक करा</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-gray-500">ORD-894210</span>
                <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                  🚚 मार्गस्थ (In Transit)
                </span>
              </div>
              <h4 className="font-bold text-sm text-gray-900">
                इफको नीम कोटेड युरिया (४५ किलो) (x२), कॉपर ऑक्सिक्लोराईड (x१)
              </h4>
              <div className="text-xs text-gray-600 flex justify-between border-t border-gray-100 pt-2 font-medium">
                <span>एकूण रक्कम: <strong className="text-gray-900">₹१,१४०</strong> (Cash on Delivery)</span>
                <span>अपेक्षित: <strong className="text-emerald-700">उद्या संध्याकाळपर्यंत</strong></span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-gray-500">ORD-762194</span>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                  ✅ वितरीत झाले (Delivered)
                </span>
              </div>
              <h4 className="font-bold text-sm text-gray-900">
                कोराजेन कीटकनाशक (१५० मिली) (x१)
              </h4>
              <div className="text-xs text-gray-600 flex justify-between border-t border-gray-100 pt-2 font-medium">
                <span>एकूण रक्कम: <strong className="text-gray-900">₹१,७५०</strong> (UPI पेड)</span>
                <span className="text-gray-400">४ दिवसांपूर्वी</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. TAB 3: SCHEMES APPLICATIONS */}
      {activeSubTab === 'schemes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-base text-gray-900">
              शासकीय योजना अर्ज स्थिती (MahaDBT & PM-KISAN)
            </h3>
            <button
              onClick={() => setActiveTab('schemes')}
              className="text-xs font-bold text-[#1B5E20] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>नवीन योजनेसाठी अर्ज करा</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-100 text-[#1B5E20] font-bold text-xs px-2.5 py-0.5 rounded-full">
                  🟢 MahaDBT वर अर्ज मंजूर
                </span>
                <span className="text-xs text-gray-400 font-mono font-bold">MH-DRIP-2026-904</span>
              </div>
              <h4 className="font-black text-base text-gray-900">
                मुख्यमंत्री सूक्ष्म सिंचन योजना (८०% ठिबक अनुदान)
              </h4>
              <div className="bg-gray-50 p-3 rounded-2xl text-xs space-y-1 text-gray-600">
                <div>अनुदान रक्कम: <span className="font-bold text-emerald-800">₹३२,०००/- थेट बँक खात्यात</span></div>
                <div>दाखल दिनांक: <span className="font-bold text-gray-800">१२-०२-२०२६</span></div>
                <div className="text-emerald-900 font-medium pt-1">📌 पूर्वसंमती पत्र (Pre-Sanction Letter) प्राप्त झाले आहे.</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-blue-100 text-blue-900 font-bold text-xs px-2.5 py-0.5 rounded-full">
                  🔵 छाननी सुरू (Under Verification)
                </span>
                <span className="text-xs text-gray-400 font-mono font-bold">MH-TRAC-2026-118</span>
              </div>
              <h4 className="font-black text-base text-gray-900">
                कृषी यांत्रिकीकरण उपअभियान (ट्रॅक्टर अवजारे ५०% अनुदान)
              </h4>
              <div className="bg-gray-50 p-3 rounded-2xl text-xs space-y-1 text-gray-600">
                <div>दाखल दिनांक: <span className="font-bold text-gray-800">२४-०२-२०२६</span></div>
                <div>पोर्टल: <span className="font-bold text-emerald-700">MahaDBT Farmer Portal</span></div>
                <div className="text-gray-700 font-medium pt-1">📌 तालुका कृषी अधिकारी कार्यालयात कागदपत्र तपासणी सुरू आहे.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. TAB 4: WISHLIST / SAVED ITEMS */}
      {activeSubTab === 'wishlist' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-base text-gray-900">
              {language === 'mr' ? 'माझी विशलिस्ट (Saved Agro Products)' : 'My Saved Products'}
            </h3>
            <span className="text-xs text-gray-500 font-medium">{wishlist.length} वस्तू सेव्ह केलेल्या आहेत</span>
          </div>

          {wishlist.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-2">
              <div className="text-3xl">❤️</div>
              <h4 className="font-bold text-gray-900">विशलिस्ट रिकामी आहे</h4>
              <p className="text-xs text-gray-500">कृषी दुकानातून तुम्हाला आवडलेली उत्पादने विशलिस्टमध्ये सेव्ह करा.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {wishlist.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-3xl border border-gray-200 shadow-2xs space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      <button
                        onClick={() => handleRemoveWishlist(item.id)}
                        className="text-xs text-red-500 hover:text-red-700 font-bold cursor-pointer"
                        title="काढून टाका"
                      >
                        ✕
                      </button>
                    </div>
                    <h4 className="font-bold text-sm text-gray-900 mt-2">{item.title}</h4>
                    <div className="text-xs text-emerald-700 font-black mt-1">
                      {item.price} <span className="line-through text-gray-400 font-normal">{item.originalPrice}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('marketplace')}
                    className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>आता खरेदी करा</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 7. TAB 5: SETTINGS & LANGUAGE */}
      {activeSubTab === 'settings' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6 max-w-2xl">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="font-black text-lg text-gray-900">
              {language === 'mr' ? 'ॲप सेटिंग्ज व भाषा निवड' : 'App Settings & Preferences'}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              सूचना आणि संवाद प्राधान्ये नियंत्रित करा.
            </p>
          </div>

          {/* Language Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-700">
              ॲपची भाषा बदला (App Language):
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { code: 'mr' as Language, label: 'मराठी', sub: 'मराठी भाषा' },
                { code: 'hi' as Language, label: 'हिंदी', sub: 'हिन्दी भाषा' },
                { code: 'en' as Language, label: 'English', sub: 'English' }
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    showToast(lang.code === 'mr' ? 'भाषा मराठीत बदलली' : lang.code === 'hi' ? 'भाषा हिन्दी में बदली' : 'Language set to English');
                  }}
                  className={`p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    language === lang.code
                      ? 'border-[#1B5E20] bg-emerald-50 text-[#1B5E20] font-black shadow-xs'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700 font-medium'
                  }`}
                >
                  <div className="text-sm font-bold">{lang.label}</div>
                  <div className="text-[10px] opacity-75">{lang.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Alerts & Notifications */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-bold text-gray-700">
              मोबाईल व व्हॉट्सॲप सूचना (Notifications):
            </label>
            
            <div className="space-y-2.5">
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-200 cursor-pointer">
                <span className="text-xs font-bold text-gray-800">📲 व्हॉट्सॲपवर रोग निदान व औषध फवारणी सल्ला</span>
                <input
                  type="checkbox"
                  checked={settings.whatsappAlerts}
                  onChange={(e) => setSettings({ ...settings, whatsappAlerts: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded-md focus:ring-emerald-500"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-200 cursor-pointer">
                <span className="text-xs font-bold text-gray-800">🌧️ दररोज सकाळी हवामान अंदाज व पाऊस इशारा SMS</span>
                <input
                  type="checkbox"
                  checked={settings.weatherSms}
                  onChange={(e) => setSettings({ ...settings, weatherSms: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded-md focus:ring-emerald-500"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-200 cursor-pointer">
                <span className="text-xs font-bold text-gray-800">📈 लासलगाव व लातूर APMC बाजारभाव अलर्ट्स</span>
                <input
                  type="checkbox"
                  checked={settings.mandiPriceNotifications}
                  onChange={(e) => setSettings({ ...settings, mandiPriceNotifications: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded-md focus:ring-emerald-500"
                />
              </label>
            </div>
          </div>

          {/* Logout Button */}
          <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
            <button
              onClick={logoutUser}
              className="bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs py-3 px-5 rounded-2xl border border-red-200 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>खात्यातून बाहेर पडा (Logout)</span>
            </button>
            <span className="text-[11px] text-gray-400 font-medium">KrushiRakshak AI v2.4 (SIH 2026)</span>
          </div>

        </div>
      )}

    </div>
  );
};

