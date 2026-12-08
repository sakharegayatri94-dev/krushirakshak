import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Calendar,
  Clock,
  Phone,
  ShieldCheck,
  CheckCircle,
  MapPin,
  Search,
  Check,
  AlertCircle,
  Tractor,
  Sparkles,
  Plane,
  Cog,
  Wheat,
  Zap,
  Tag,
  CheckCircle2,
  ChevronRight,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Equipment, EquipmentBooking } from '../../types';

// Verified fallback image in case of network glitch
const FALLBACK_EQUIPMENT_IMAGE = 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=800&auto=format&fit=crop&q=80';

export const EquipmentRentalView: React.FC = () => {
  const { language, t, user, showToast } = useApp();

  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [selectedEq, setSelectedEq] = useState<Equipment | null>(null);
  const [detailModalEq, setDetailModalEq] = useState<Equipment | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [viewMyBookings, setViewMyBookings] = useState<boolean>(false);
  const [myBookings, setMyBookings] = useState<EquipmentBooking[]>([]);

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Booking Form states
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [rentalType, setRentalType] = useState<'hours' | 'days'>('days');
  const [hoursCount, setHoursCount] = useState<number>(4);
  const [daysCount, setDaysCount] = useState<number>(1);
  const [withDriver, setWithDriver] = useState<boolean>(true);
  const [isCheckingAvailability, setIsCheckingAvailability] = useState<boolean>(false);
  const [availabilityStatus, setAvailabilityStatus] = useState<'available' | 'unavailable' | 'unchecked'>('unchecked');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // 6 Primary Rental Categories requested by user
  const categories = [
    {
      id: 'all',
      label: language === 'mr' ? 'सर्व शेती अवजारे' : language === 'hi' ? 'सभी कृषि उपकरण' : 'All Machinery',
      icon: Tractor
    },
    {
      id: 'tractor',
      label: language === 'mr' ? '🚜 ट्रॅक्टर' : language === 'hi' ? '🚜 ट्रैक्टर' : '🚜 Tractor Rental',
      icon: Tractor
    },
    {
      id: 'drone_spray',
      label: language === 'mr' ? '🛸 ड्रोन फवारणी' : language === 'hi' ? '🛸 ड्रोन छिड़काव' : '🛸 Drone Spraying',
      icon: Plane
    },
    {
      id: 'machinery',
      label: language === 'mr' ? '⚙️ शेती यंत्रसामग्री' : language === 'hi' ? '⚙️ कृषि मशीनरी' : '⚙️ Farm Machinery',
      icon: Cog
    },
    {
      id: 'harvester',
      label: language === 'mr' ? '🌾 काढणी यंत्र' : language === 'hi' ? '🌾 हार्वेस्टर' : '🌾 Harvesting Machines',
      icon: Wheat
    },
    {
      id: 'rotavator',
      label: language === 'mr' ? '🌱 रोटाव्हेटर व कल्टीव्हेटर' : language === 'hi' ? '🌱 रोटावेटर व कल्टीवेटर' : '🌱 Rotavator & Cultivator',
      icon: Cog
    },
    {
      id: 'sprayer',
      label: language === 'mr' ? '💨 पॉवर स्प्रेअर' : language === 'hi' ? '💨 पावर स्प्रेयर' : '💨 Sprayer Rental',
      icon: Zap
    },
  ];

  const fetchEquipment = async () => {
    try {
      let url = `/api/equipment?`;
      if (selectedCategory !== 'all') url += `category=${selectedCategory}&`;
      if (selectedDistrict !== 'all') url += `district=${selectedDistrict}&`;
      if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setEquipmentList(data.equipment);
      }
    } catch (err) {
      console.error('Error fetching equipment:', err);
    }
  };

  const fetchMyBookings = async () => {
    try {
      const res = await fetch(`/api/equipment/bookings/my?userId=${user.id}`);
      const data = await res.json();
      if (data.success) {
        setMyBookings(data.bookings);
      }
    } catch (err) {
      console.error('Error fetching my bookings:', err);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, [selectedCategory, selectedDistrict, searchQuery]);

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const handleOpenBooking = (eq: Equipment) => {
    setSelectedEq(eq);
    setWithDriver(eq.includesDriver);
    setAvailabilityStatus('unchecked');
    setBookingModalOpen(true);
  };

  const checkDatesAvailability = async () => {
    if (!selectedEq) return;
    setIsCheckingAvailability(true);
    try {
      const res = await fetch(`/api/equipment/${selectedEq.id}/availability?startDate=${startDate}&endDate=${endDate}`);
      const data = await res.json();
      if (data.success) {
        setAvailabilityStatus(data.available ? 'available' : 'unavailable');
        if (!data.available) {
          showToast(language === 'mr' ? 'हे अवजार या तारखेला आधीच बुक आहे.' : 'This equipment is already booked for these dates.');
        }
      }
    } catch (err) {
      console.error('Error checking availability:', err);
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  const calculateEstimatedCost = (): number => {
    if (!selectedEq) return 0;
    if (rentalType === 'days') {
      const rate = selectedEq.ratePerDay || (selectedEq.ratePerHour ? selectedEq.ratePerHour * 8 : 2500);
      return rate * (daysCount || 1);
    } else {
      const rate = selectedEq.ratePerHour || (selectedEq.ratePerDay ? Math.round(selectedEq.ratePerDay / 8) : 500);
      return rate * (hoursCount || 4);
    }
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEq) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/equipment/${selectedEq.id}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          farmerName: user.name,
          farmerPhone: user.phone,
          equipmentId: selectedEq.id,
          startDate,
          endDate: rentalType === 'days' ? endDate : startDate,
          rentalType,
          hoursCount,
          daysCount,
          withDriver,
          district: user.district || selectedEq.district,
          village: user.village || selectedEq.village || 'उरुळी कांचन'
        })
      });

      const data = await res.json();
      if (data.success) {
        showToast(language === 'mr' ? '🚜 अवजार भाडेतत्त्वावर यशस्वीरित्या बुक झाले! मालक लवकरच संपर्क करेल.' : '🚜 Machinery booked successfully!');
        setBookingModalOpen(false);
        fetchMyBookings();
        fetchEquipment();
      } else {
        showToast(data.message || 'बुकिंग करताना अडचण आली.');
      }
    } catch (err: any) {
      showToast(err.message || 'बुकिंग करताना अडचण आली.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}/cancel`, {
        method: 'PATCH'
      });
      const data = await res.json();
      if (data.success) {
        showToast(language === 'mr' ? 'बुकिंग रद्द करण्यात आले.' : 'Booking cancelled.');
        fetchMyBookings();
      }
    } catch (err) {
      showToast('Error cancelling booking');
    }
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'tractor':
        return { label: language === 'mr' ? '🚜 ट्रॅक्टर भाडेतत्वावर' : '🚜 Tractor Rental', bg: 'bg-emerald-800 text-white' };
      case 'drone_spray':
      case 'drone':
        return { label: language === 'mr' ? '🛸 ड्रोन फवारणी' : '🛸 Drone Spraying', bg: 'bg-indigo-700 text-white' };
      case 'machinery':
        return { label: language === 'mr' ? '⚙️ शेती यंत्रसामग्री' : '⚙️ Farm Machinery', bg: 'bg-amber-700 text-white' };
      case 'harvester':
        return { label: language === 'mr' ? '🌾 काढणी यंत्र / हार्वेस्टर' : '🌾 Harvesting Machine', bg: 'bg-orange-700 text-white' };
      case 'rotavator':
        return { label: language === 'mr' ? '🌱 रोटाव्हेटर व कल्टीव्हेटर' : '🌱 Rotavator & Cultivator', bg: 'bg-teal-800 text-white' };
      case 'sprayer':
        return { label: language === 'mr' ? '💨 पॉवर स्प्रेअर फवारणी' : '💨 Power Sprayer', bg: 'bg-blue-800 text-white' };
      default:
        return { label: language === 'mr' ? '🚜 कृषी अवजार' : '🚜 Farm Equipment', bg: 'bg-emerald-800 text-white' };
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Hero Header Banner */}
      <div className="bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#14532D] rounded-3xl text-white p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 text-xs font-black text-amber-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>महाराष्ट्र शेतकरी अवजारे भाडे महा-नेटवर्क</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            {language === 'mr'
              ? 'कृषी अवजारे, ट्रॅक्टर व ड्रोन फवारणी भाडेतत्वावर'
              : language === 'hi'
              ? 'कृषि उपकरण, ट्रैक्टर एवं ड्रोन किराये पर'
              : 'Farm Machinery, Tractors & Drone Spray Rentals'}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            {language === 'mr'
              ? 'शक्तिशाली ट्रॅक्टर, आधुनिक ड्रोन फवारणी, रोटाव्हेटर, हार्वेस्टर व स्प्रेअर थेट जवळच्या शेतकऱ्यांकडून रास्त ताशी/दैनिक दरात मिळवा.'
              : language === 'hi'
              ? 'ट्रैक्टर, आधुनिक ड्रोन छिड़काव, रोटावेटर, हार्वेस्टर और पावर स्प्रेयर वाजिब दरों पर बुक करें।'
              : 'Rent verified tractors, precision spraying drones, rotavators, combine harvesters and power sprayers at transparent rates.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={() => setViewMyBookings(!viewMyBookings)}
            className={`px-5 py-3.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2.5 shadow-lg transition-all cursor-pointer ${
              viewMyBookings
                ? 'bg-amber-400 text-emerald-950 scale-105'
                : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{language === 'mr' ? `माझी नोंदवलेली बुकिंग्ज (${myBookings.length})` : `My Bookings (${myBookings.length})`}</span>
          </button>
        </div>
      </div>

      {/* My Bookings Accordion Drawer */}
      {viewMyBookings && (
        <div className="bg-white rounded-3xl border-2 border-emerald-200 p-6 shadow-xl space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-black text-emerald-950">
                  {language === 'mr' ? 'माझी नोंदवलेली अवजार बुकिंग्ज' : 'My Equipment Bookings'}
                </h2>
                <p className="text-xs text-gray-500">बुकिंगची सद्यस्थिती व मालकाचा संपर्क</p>
              </div>
            </div>
            <button
              onClick={() => setViewMyBookings(false)}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              ✕ {t.close}
            </button>
          </div>

          {myBookings.length === 0 ? (
            <div className="text-center py-10 text-gray-500 space-y-2">
              <Tractor className="w-10 h-10 mx-auto text-gray-300" />
              <p className="font-bold text-sm">{language === 'mr' ? 'तुम्ही अद्याप कोणतेही अवजार बुक केलेले नाही.' : 'No active bookings found.'}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-3 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-black text-emerald-950 line-clamp-1">{b.equipmentName}</span>
                      <span
                        className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                          b.bookingStatus === 'confirmed'
                            ? 'bg-emerald-200 text-emerald-900 border border-emerald-300'
                            : b.bookingStatus === 'cancelled'
                            ? 'bg-red-100 text-red-700 border border-red-200'
                            : 'bg-amber-100 text-amber-900 border border-amber-200'
                        }`}
                      >
                        {b.bookingStatus === 'confirmed' ? t.statusConfirmed : b.bookingStatus === 'cancelled' ? t.statusCancelled : t.statusPending}
                      </span>
                    </div>

                    <div className="text-xs text-gray-600 space-y-1 bg-white p-3 rounded-xl border border-emerald-100">
                      <div>तारीख: <span className="font-bold text-gray-900">{b.startDate} {b.endDate && b.endDate !== b.startDate ? `ते ${b.endDate}` : ''}</span></div>
                      <div>कालावधी: <span className="font-bold text-gray-900">{b.durationHoursOrDays}</span></div>
                      {b.totalEstimatedCost && (
                        <div>अंदाजे रक्कम: <span className="font-black text-[#1B5E20]">₹{b.totalEstimatedCost}</span></div>
                      )}
                    </div>
                  </div>

                  {b.bookingStatus !== 'cancelled' && (
                    <button
                      onClick={() => handleCancelBooking(b.id)}
                      className="w-full text-xs font-bold text-red-600 hover:text-red-800 py-2 border border-red-200 hover:bg-red-50 rounded-xl transition cursor-pointer"
                    >
                      {language === 'mr' ? 'बुकिंग रद्द करा' : 'Cancel Booking'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Categories & Search Bar */}
      <div className="bg-white rounded-3xl border border-gray-200 p-4 sm:p-5 shadow-sm space-y-4">
        
        {/* Search & District Row */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'mr' ? 'ट्रॅक्टर, रोटाव्हेटर, हार्वेस्टर, ड्रोन किंवा गाव शोधा...' : 'Search tractor, rotavator, harvester, drone...'}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-medium focus:bg-white focus:border-[#1B5E20] outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-2xl border border-emerald-200 w-full sm:w-auto justify-center sm:justify-start">
            <ShieldCheck className="w-4 h-4 text-[#1B5E20] shrink-0" />
            <span>१००% पडताळणी झालेले शेतकरी मालक व चालक</span>
          </div>
        </div>

        {/* 6 Category Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-2xl transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#1B5E20] text-white shadow-md font-black scale-105'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Equipment Responsive Grid: 3 cards desktop (lg:grid-cols-3), 2 cards tablet (md:grid-cols-2), 1 card mobile (grid-cols-1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipmentList.map((item) => {
          const nameStr = item.name?.[language] || item.name?.mr || item.name?.en || '';
          const descStr = item.description?.[language] || item.description?.mr || item.description?.en || '';
          const badge = getCategoryBadge(item.category);

          return (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Image Container with Badges */}
                <div className="relative aspect-16/10 bg-gray-900 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={nameStr}
                    onError={(e) => {
                      // Fallback to verified image if network glitch occurs
                      const target = e.currentTarget;
                      if (target.src !== FALLBACK_EQUIPMENT_IMAGE) {
                        target.src = FALLBACK_EQUIPMENT_IMAGE;
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill */}
                  <span className={`absolute top-3 left-3 ${badge.bg} backdrop-blur-md font-black text-[11px] px-3 py-1 rounded-full shadow-md flex items-center gap-1`}>
                    <span>{badge.label}</span>
                  </span>

                  {/* Driver / Operator Badge */}
                  <span className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-xl shadow flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-amber-300" />
                    <span>{item.includesDriver ? (language === 'mr' ? 'चालकासह उपलब्ध' : 'With Driver') : (language === 'mr' ? 'चालक स्वतंत्र' : 'Without Driver')}</span>
                  </span>

                  {/* Availability Badge */}
                  <span className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    <span>उपलब्ध</span>
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  
                  {/* Equipment Name */}
                  <h3 className="font-black text-lg text-emerald-950 line-clamp-1 leading-snug group-hover:text-[#1B5E20] transition-colors">
                    {nameStr}
                  </h3>

                  {/* Short Description */}
                  {descStr && (
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {descStr}
                    </p>
                  )}

                  {/* Pricing Box */}
                  <div className="bg-[#F4F9F4] p-3.5 rounded-2xl border border-emerald-100 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase font-black text-emerald-800 tracking-wider">
                        {language === 'mr' ? 'भाडे दर' : 'Rental Rate'}
                      </div>
                      <div className="font-black text-base text-[#1B5E20]">
                        {item.ratePerHour ? `₹${item.ratePerHour} / तास` : `₹${item.ratePerDay} / दिवस`}
                      </div>
                    </div>
                    {item.ratePerDay && item.ratePerHour && (
                      <div className="text-right">
                        <div className="text-[10px] text-gray-500 font-bold">दैनिक दर</div>
                        <div className="text-xs font-black text-gray-800">₹{item.ratePerDay} / दिवस</div>
                      </div>
                    )}
                  </div>

                  {/* Specifications Snippet */}
                  {item.specifications && (
                    <div className="text-[11px] text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100 line-clamp-2">
                      <span className="font-bold text-gray-800">वैशिष्ट्ये: </span>
                      <span>{item.specifications}</span>
                    </div>
                  )}

                  {/* Owner & Location Details */}
                  <div className="pt-1 flex items-center justify-between text-xs text-gray-600">
                    <div className="flex items-center gap-1 font-bold text-gray-800">
                      <MapPin className="w-3.5 h-3.5 text-[#1B5E20] shrink-0" />
                      <span className="line-clamp-1">{item.district} {item.village ? `• ${item.village}` : ''}</span>
                    </div>
                    <a
                      href={`tel:${item.ownerPhone}`}
                      className="text-[#1B5E20] hover:text-[#2E7D32] font-black flex items-center gap-1 shrink-0"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{item.ownerPhone}</span>
                    </a>
                  </div>

                </div>
              </div>

              {/* Action Buttons: View Details & Rent Now */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => setDetailModalEq(item)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-black text-xs py-3 px-3 rounded-2xl transition cursor-pointer"
                >
                  {language === 'mr' ? 'तपशील पहा' : language === 'hi' ? 'विवरण देखें' : 'View Details'}
                </button>
                <button
                  onClick={() => handleOpenBooking(item)}
                  className="bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-xs py-3 px-3 rounded-2xl flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all transform active:scale-95 cursor-pointer"
                >
                  <Tractor className="w-4 h-4 text-amber-300" />
                  <span>{language === 'mr' ? 'आता भाड्याने घ्या' : language === 'hi' ? 'किराये पर लें' : 'Rent Now'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {equipmentList.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 space-y-3">
          <Tractor className="w-12 h-12 mx-auto text-gray-300" />
          <h3 className="font-black text-base text-gray-800">कोणतेही अवजार सापडले नाही</h3>
          <p className="text-xs text-gray-500">कृपया वेगळी वर्गवारी किंवा शोध शब्द वापरून पहा.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="px-4 py-2 bg-[#1B5E20] text-white text-xs font-bold rounded-xl"
          >
            सर्व अवजारे दाखवा
          </button>
        </div>
      )}

      {/* Details Modal */}
      {detailModalEq && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-emerald-100">
            <div className="relative aspect-16/10 bg-gray-900">
              <img
                src={detailModalEq.imageUrl}
                alt={detailModalEq.name?.[language] || detailModalEq.name?.mr || ''}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_EQUIPMENT_IMAGE;
                }}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setDetailModalEq(null)}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center font-bold hover:bg-black transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="text-[11px] font-black text-[#1B5E20] uppercase tracking-wider">
                  {getCategoryBadge(detailModalEq.category).label}
                </span>
                <h3 className="text-xl font-black text-emerald-950">
                  {detailModalEq.name?.[language] || detailModalEq.name?.mr || ''}
                </h3>
                <p className="text-xs text-gray-500">{detailModalEq.district} • {detailModalEq.village || 'महाराष्ट्र'}</p>
              </div>

              {detailModalEq.description && (
                <p className="text-xs text-gray-700 bg-emerald-50 p-3 rounded-2xl border border-emerald-100">
                  {detailModalEq.description[language] || detailModalEq.description.mr || detailModalEq.description.en}
                </p>
              )}

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200">
                  <span className="text-gray-500 font-bold block">{t.ratePerHour}</span>
                  <span className="text-base font-black text-[#1B5E20]">₹{detailModalEq.ratePerHour || '-'}/तास</span>
                </div>
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200">
                  <span className="text-gray-500 font-bold block">{t.ratePerDay}</span>
                  <span className="text-base font-black text-[#1B5E20]">₹{detailModalEq.ratePerDay || '-'}/दिवस</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-gray-700 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div><span className="font-bold text-gray-900">मालक:</span> {detailModalEq.ownerName} ({detailModalEq.ownerPhone})</div>
                <div><span className="font-bold text-gray-900">चालक स्थिती:</span> {detailModalEq.includesDriver ? 'चालकासह उपलब्ध (Operator Included)' : 'चालक स्वतंत्र'}</div>
                {detailModalEq.specifications && (
                  <div><span className="font-bold text-gray-900">वैशिष्ट्ये:</span> {detailModalEq.specifications}</div>
                )}
                {detailModalEq.availableVillages && (
                  <div><span className="font-bold text-gray-900">उपलब्ध गावे:</span> {detailModalEq.availableVillages.join(', ')}</div>
                )}
              </div>

              <button
                onClick={() => {
                  const eq = detailModalEq;
                  setDetailModalEq(null);
                  handleOpenBooking(eq);
                }}
                className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm py-3.5 rounded-2xl shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Tractor className="w-4 h-4 text-amber-300" />
                <span>{language === 'mr' ? 'आता भाड्याने बुक करा' : 'Book Equipment Now'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Form Modal */}
      {bookingModalOpen && selectedEq && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 animate-in fade-in zoom-in-95">
            <div className="bg-[#1B5E20] text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-black text-base">🚜 {language === 'mr' ? 'अवजार भाडे बुकिंग फॉर्म' : 'Equipment Rental Booking'}</h3>
                <p className="text-xs text-emerald-200">{selectedEq?.name?.[language] || selectedEq?.name?.mr || ''}</p>
              </div>
              <button
                onClick={() => setBookingModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="p-6 space-y-4">
              
              {/* Type Switcher: Hours vs Days */}
              <div className="flex bg-gray-100 p-1.5 rounded-2xl">
                <button
                  type="button"
                  onClick={() => { setRentalType('days'); setAvailabilityStatus('unchecked'); }}
                  className={`flex-1 py-2 text-xs font-black rounded-xl transition cursor-pointer ${
                    rentalType === 'days' ? 'bg-white shadow-sm text-[#1B5E20]' : 'text-gray-600'
                  }`}
                >
                  दिवस पद्धत (Daily Rental)
                </button>
                <button
                  type="button"
                  onClick={() => { setRentalType('hours'); setAvailabilityStatus('unchecked'); }}
                  className={`flex-1 py-2 text-xs font-black rounded-xl transition cursor-pointer ${
                    rentalType === 'hours' ? 'bg-white shadow-sm text-[#1B5E20]' : 'text-gray-600'
                  }`}
                >
                  ताशी पद्धत (Hourly Rental)
                </button>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-1">{t.startDate}</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => { setStartDate(e.target.value); setAvailabilityStatus('unchecked'); }}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-bold outline-none focus:border-[#1B5E20]"
                    required
                  />
                </div>

                {rentalType === 'days' ? (
                  <div>
                    <label className="block text-xs font-black text-gray-700 mb-1">{t.endDate}</label>
                    <input
                      type="date"
                      value={endDate}
                      min={startDate}
                      onChange={(e) => { setEndDate(e.target.value); setAvailabilityStatus('unchecked'); }}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-bold outline-none focus:border-[#1B5E20]"
                      required
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-black text-gray-700 mb-1">तास (Hours)</label>
                    <select
                      value={hoursCount}
                      onChange={(e) => setHoursCount(Number(e.target.value))}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-bold outline-none focus:border-[#1B5E20]"
                    >
                      <option value={2}>२ तास (लहान शेती काम)</option>
                      <option value={4}>४ तास (अर्धा दिवस)</option>
                      <option value={6}>६ तास</option>
                      <option value={8}>८ तास (पूर्ण दिवस)</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Availability check button */}
              <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl border border-gray-200">
                <button
                  type="button"
                  onClick={checkDatesAvailability}
                  disabled={isCheckingAvailability}
                  className="text-xs font-black text-[#1B5E20] hover:text-[#2E7D32] flex items-center gap-1.5 cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{isCheckingAvailability ? t.loading : t.checkAvailability}</span>
                </button>
                {availabilityStatus === 'available' && (
                  <span className="text-xs font-black text-emerald-700 flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    <Check className="w-3.5 h-3.5" /> {t.availableStatus}
                  </span>
                )}
                {availabilityStatus === 'unavailable' && (
                  <span className="text-xs font-black text-red-600 flex items-center gap-1 bg-red-50 px-2.5 py-1 rounded-lg border border-red-200">
                    <AlertCircle className="w-3.5 h-3.5" /> {t.bookedStatus}
                  </span>
                )}
              </div>

              {/* Driver Option */}
              <label className="flex items-center gap-2.5 cursor-pointer bg-gray-50 p-3.5 rounded-2xl border border-gray-200 text-xs">
                <input
                  type="checkbox"
                  checked={withDriver}
                  onChange={(e) => setWithDriver(e.target.checked)}
                  className="rounded text-[#1B5E20] w-4 h-4 cursor-pointer"
                />
                <span className="font-black text-gray-800">
                  {selectedEq.includesDriver ? 'चालक/ऑपरेटर समाविष्ट (Driver Included)' : 'स्वतः चालक आणणार आहे'}
                </span>
              </label>

              {/* Price Calculation Summary */}
              <div className="bg-[#F4F9F4] p-4 rounded-2xl border border-emerald-200 text-xs text-emerald-950 font-medium space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-bold">अंदाजे एकूण भाडे:</span>
                  <span className="text-lg font-black text-[#1B5E20]">₹{calculateEstimatedCost()}</span>
                </div>
                <div className="flex justify-between items-center text-gray-600 text-[11px]">
                  <span>मालकाचा संपर्क:</span>
                  <span className="font-bold text-gray-900">{selectedEq.ownerPhone}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || availabilityStatus === 'unavailable'}
                className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] disabled:opacity-50 text-white font-black text-sm py-3.5 px-4 rounded-2xl shadow-lg transition transform active:scale-95 cursor-pointer"
              >
                {isSubmitting ? t.loading : '🚜 बुकिंग निश्चित करा (Confirm Booking)'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
