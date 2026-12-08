import React from 'react';
import {
  Home,
  Activity,
  ShoppingBag,
  Package,
  User,
  Mic,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MobileBottomNav: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    openVoiceAssistant,
    cartItemCount,
    language,
    isAuthenticated,
    setIsAuthModalOpen
  } = useApp();

  const navTabs = [
    {
      id: 'home',
      label: language === 'mr' ? 'मुख्य पान' : language === 'hi' ? 'होम' : 'Home',
      icon: Home
    },
    {
      id: 'cropHealth',
      label: language === 'mr' ? 'AI डॉक्टर' : language === 'hi' ? 'AI डॉक्टर' : 'Doctor',
      icon: Activity
    },
    {
      id: 'marketplace',
      label: language === 'mr' ? 'खरेदी' : language === 'hi' ? 'दुकान' : 'Shop',
      icon: ShoppingBag,
      badge: cartItemCount > 0 ? cartItemCount : undefined
    },
    {
      id: 'orders',
      label: language === 'mr' ? 'ऑर्डर्स' : language === 'hi' ? 'ऑर्डर' : 'Orders',
      icon: Package
    },
    {
      id: 'myActivity',
      label: language === 'mr' ? 'माझे खाते' : language === 'hi' ? 'प्रोफाइल' : 'Profile',
      icon: User
    }
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl safe-area-pb">
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-1">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'myActivity' && !isAuthenticated) {
                  setIsAuthModalOpen(true);
                } else {
                  setActiveTab(tab.id);
                }
              }}
              className={`relative flex flex-col items-center justify-center h-full py-1 transition-all select-none cursor-pointer ${
                isActive
                  ? 'text-[#1B5E20] font-black scale-105'
                  : 'text-gray-500 hover:text-gray-900 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                {tab.badge && (
                  <span className="absolute -top-1.5 -right-2 bg-amber-500 text-white font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] mt-1 truncate ${isActive ? 'text-[#1B5E20] font-bold' : 'text-gray-600'}`}>
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-6 h-1 bg-[#1B5E20] rounded-full"></span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
