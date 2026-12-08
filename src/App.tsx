import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { GovernmentSchemesView } from './components/schemes/GovernmentSchemesView';
import { SchemeDetailModal } from './components/schemes/SchemeDetailModal';
import { StepByStepFormAssistant } from './components/schemes/StepByStepFormAssistant';
import { EligibilityCheckerModal } from './components/schemes/EligibilityCheckerModal';
import { TrackApplicationModal } from './components/schemes/TrackApplicationModal';
import { CropHealthView } from './components/ai/CropHealthView';
import { FertilizerAssistantView } from './components/ai/FertilizerAssistantView';
import { MarketPlaceView } from './components/marketplace/MarketPlaceView';
import { OrdersView } from './components/marketplace/OrdersView';
import { CartDrawer } from './components/marketplace/CartDrawer';
import { EquipmentRentalView } from './components/equipment/EquipmentRentalView';
import { SoilTestingView } from './components/soil/SoilTestingView';
import { ExpertConsultationView } from './components/experts/ExpertConsultationView';
import { MyActivityView } from './components/profile/MyActivityView';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { GlobalFloatingVoiceBtn } from './components/GlobalFloatingVoiceBtn';
import { NetworkStatusNotifier } from './components/common/NetworkStatusNotifier';
import { AuthModal } from './components/auth/AuthModal';
import { AuthView } from './components/auth/AuthView';
import { MobileBottomNav } from './components/navigation/MobileBottomNav';
import { ShieldCheck, Phone, Heart } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab, isAuthenticated } = useApp();

  const protectedTabs = ['cropHealth', 'marketplace', 'orders', 'equipment', 'soil', 'myActivity'];
  const isProtectedTab = protectedTabs.includes(activeTab);

  return (
    <div className="min-h-screen bg-[#F0F4F2] flex flex-col font-sans text-gray-900 selection:bg-emerald-200">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Network Connectivity Status Checker & Notification */}
      <NetworkStatusNotifier />

      {/* Main Content Area */}
      <main className="flex-1 pb-24 lg:pb-12">
        {activeTab === 'login' ? (
          <AuthView initialMode="login" onBackToHome={() => setActiveTab('home')} />
        ) : activeTab === 'register' ? (
          <AuthView initialMode="register" onBackToHome={() => setActiveTab('home')} />
        ) : (!isAuthenticated && isProtectedTab) ? (
          <AuthView initialMode="login" onBackToHome={() => setActiveTab('home')} />
        ) : (
          <>
            {activeTab === 'home' && <Dashboard />}
            {activeTab === 'cropHealth' && <CropHealthView />}
            {activeTab === 'marketplace' && <MarketPlaceView />}
            {activeTab === 'orders' && <OrdersView />}
            {activeTab === 'equipment' && <EquipmentRentalView />}
            {activeTab === 'soil' && <SoilTestingView />}
            {activeTab === 'schemes' && <GovernmentSchemesView />}
            {activeTab === 'fertilizer' && <FertilizerAssistantView />}
            {activeTab === 'experts' && <ExpertConsultationView />}
            {activeTab === 'myActivity' && <MyActivityView />}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation (Persistent 5 Tabs) */}
      <MobileBottomNav />

      {/* Global Modals & Drawers */}
      <AuthModal />
      <CartDrawer />
      <VoiceAssistantModal />
      <SchemeDetailModal />
      <StepByStepFormAssistant />
      <EligibilityCheckerModal />
      <TrackApplicationModal />

      {/* Global Floating AI Mic Button */}
      <GlobalFloatingVoiceBtn />

      {/* Clean Farmer-Friendly Footer */}
      <footer className="bg-[#0E3D12] text-emerald-100 border-t border-emerald-900 pt-10 pb-28 lg:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Brand */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1B5E20] font-black text-xl border border-amber-300 shadow-sm">
                  कृ
                </div>
                <span className="font-extrabold text-xl text-white tracking-tight">
                  कृषिरक्षक AI
                </span>
              </div>
              <p className="text-emerald-200 text-xs sm:text-sm max-w-md leading-relaxed">
                महाराष्ट्र व भारतीय शेतकऱ्यांसाठी सोपा, सुटसुटीत आणि विश्वासू डिजिटल कृषी साथीदार. पिकांचे आजार निदान, प्रमाणित खते खरेदी, शेती अवजारे आणि थेट तज्ज्ञ सल्ला एकाच ठिकाणी.
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-300 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>MahaDBT • PM-KISAN • कृषी विभाग महाराष्ट्र शासन मार्गदर्शक</span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-2 text-xs">
              <div className="font-bold text-white uppercase tracking-wider mb-2">महत्त्वाचे विभाग</div>
              <ul className="space-y-2 text-emerald-200">
                <li><button onClick={() => setActiveTab('cropHealth')} className="hover:text-white cursor-pointer">🌱 AI पीक डॉक्टर</button></li>
                <li><button onClick={() => setActiveTab('marketplace')} className="hover:text-white cursor-pointer">🛒 खते व औषधे खरेदी</button></li>
                <li><button onClick={() => setActiveTab('orders')} className="hover:text-white cursor-pointer">📦 माझ्या ऑर्डर्स ट्रॅकिंग</button></li>
                <li><button onClick={() => setActiveTab('equipment')} className="hover:text-white cursor-pointer">🚜 शेती अवजारे भाड्याने</button></li>
                <li><button onClick={() => setActiveTab('soil')} className="hover:text-white cursor-pointer">🧪 माती परीक्षण</button></li>
                <li><button onClick={() => setActiveTab('schemes')} className="hover:text-white cursor-pointer">📜 शासकीय योजना सूची</button></li>
              </ul>
            </div>

            {/* Column 3: Helplines */}
            <div className="space-y-2 text-xs">
              <div className="font-bold text-white uppercase tracking-wider mb-2">शेतकरी हेल्पलाइन</div>
              <div className="space-y-2 text-emerald-100">
                <div className="bg-[#1B5E20] p-2.5 rounded-xl border border-emerald-700 shadow-xs">
                  <div className="text-[10px] text-emerald-300 font-bold">किसान कॉल सेंटर (Toll Free)</div>
                  <a href="tel:18001801551" className="font-bold text-white hover:underline flex items-center gap-1 mt-0.5">
                    <Phone className="w-3.5 h-3.5 text-amber-300" />
                    <span>1800-180-1551</span>
                  </a>
                </div>
                <div className="bg-[#1B5E20] p-2.5 rounded-xl border border-emerald-700 shadow-xs">
                  <div className="text-[10px] text-emerald-300 font-bold">MahaDBT हेल्पलाइन</div>
                  <div className="font-bold text-white">022-49150800</div>
                </div>
              </div>
            </div>

          </div>

          <div className="border-t border-emerald-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300 gap-4">
            <div>
              © 2026 KrushiRakshak AI (कृषीरक्षक). शेतकरी हितासाठी समर्पित.
            </div>
            <div className="flex items-center gap-1">
              <span>भारतीय बळीराजाच्या सेवेत सदैव तत्पर</span>
              <Heart className="w-3.5 h-3.5 text-red-400 fill-current" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
