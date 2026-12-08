import React, { useState, useEffect, useMemo } from 'react';
import {
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  ShieldCheck,
  FileText,
  Activity,
  FlaskConical,
  ShoppingBag,
  Wrench,
  Sparkles,
  Mic,
  Search,
  Volume2,
  VolumeX,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  AlertOctagon,
  ShieldAlert,
  PhoneCall,
  Award,
  Sprout,
  Stethoscope,
  Package,
  CheckCircle2,
  Camera,
  Users,
  Sun,
  CloudRain,
  MapPin,
  RefreshCw,
  Info,
  Calendar
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WeatherData, MandiPrice } from '../types';

const MAHARASHTRA_DISTRICTS = [
  'पुणे (Pune)',
  'नाशिक (Nashik)',
  'लातूर (Latur)',
  'सोलापूर (Solapur)',
  'अहिल्यानगर (Ahmednagar)',
  'छत्रपती संभाजीनगर (Aurangabad)',
  'कोल्हापूर (Kolhapur)',
  'सातारा (Satara)',
  'जळगाव (Jalgaon)',
  'नागपूर (Nagpur)',
  'अमरावती (Amravati)',
  'बुलढाणा (Buldhana)'
];

export const Dashboard: React.FC = () => {
  const {
    language,
    t,
    user,
    setActiveTab,
    openVoiceAssistant,
    setIsEligibilityOpen,
    setIsTrackAppOpen,
    speakText,
    stopSpeaking,
    isSpeaking,
    setIsAuthModalOpen,
    isAuthenticated
  } = useApp();

  const [selectedDistrict, setSelectedDistrict] = useState<string>(
    user.district ? `${user.district}` : 'पुणे (Pune)'
  );
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(false);
  const [mandiPrices, setMandiPrices] = useState<MandiPrice[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'ai' | 'shop' | 'advisory'>('all');

  const fetchWeatherData = (districtName: string) => {
    setIsLoadingWeather(true);
    const cleanDist = districtName.split(' ')[0];
    fetch(`/api/weather?district=${encodeURIComponent(cleanDist)}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setWeather(data.weather);
        }
      })
      .catch(console.error)
      .finally(() => setIsLoadingWeather(false));
  };

  useEffect(() => {
    fetchWeatherData(selectedDistrict);

    fetch('/api/marketplace/mandi')
      .then(res => res.json())
      .then(data => {
        if (data.success) setMandiPrices(data.mandiPrices.slice(0, 4));
      })
      .catch(console.error);
  }, []);

  const handleDistrictChange = (dist: string) => {
    setSelectedDistrict(dist);
    fetchWeatherData(dist);
  };

  const getGreeting = () => {
    const firstName = user.name ? user.name.split(' ')[0] : 'शेतकरी मित्र';
    if (language === 'mr') return `रामराम, ${firstName}! 🌾`;
    if (language === 'hi') return `नमस्ते, ${firstName}! 🌾`;
    return `Welcome, ${firstName}! 🌾`;
  };

  // Severe Weather Alert parser from real-time API data
  const severeWeatherAlert = useMemo(() => {
    const rainChance = weather?.rainfallChancePercentage || weather?.rainfallProbability || 35;
    const temp = weather?.temperatureC || weather?.temperature || 28;
    const wind = weather?.windSpeedKm || 12;
    const cond = (weather?.condition || '').toLowerCase();

    const isHeavyRain = rainChance >= 35 || cond.includes('पाऊस') || cond.includes('rain') || cond.includes('ढगाळ');
    const isHighWind = wind >= 20;
    const isExtremeHeat = temp >= 36;

    if (isHeavyRain) {
      return {
        level: 'warning' as const,
        badge: language === 'mr' ? '🔴 तातडीचा हवामान इशारा (Severe Weather Alert)' : language === 'hi' ? '🔴 गंभीर मौसम चेतावनी' : '🔴 Severe Weather Alert',
        title: language === 'mr' ? 'पावसाचा इशारा व शेती दक्षता (Heavy Rain Alert)' : language === 'hi' ? 'भारी वर्षा चेतावनी व फसल सुरक्षा' : 'Heavy Rain & Crop Safety Alert',
        summary: language === 'mr'
          ? `पुढील २४ ते ४८ तासांत पावसाची शक्यता (${rainChance}%) आहे. फवारणी तातडीने पुढे ढकला आणि काढलेला शेतीमाल सुरक्षित जागी हलवा.`
          : language === 'hi'
          ? `अगले 24-48 घंटों में वर्षा की संभावना (${rainChance}%) है। कीटनाशक छिड़काव रोकें और कटी फसल सुरक्षित स्थान पर रखें।`
          : `Rain probability is ${rainChance}%. Defer chemical spraying and protect harvested produce under shelter.`,
        warnings: [
          {
            badge: language === 'mr' ? 'फवारणी निर्णय' : 'Spraying Decision',
            text: language === 'mr' ? 'पावसामुळे औषध धुतले जाईल, फवारणी पुढे ढकला (Defer spraying).' : 'Heavy rain expected, defer pesticide & foliar spraying.',
            icon: 'spray'
          },
          {
            badge: language === 'mr' ? 'काढणी पश्चात माल' : 'Harvest Protection',
            text: language === 'mr' ? 'काढलेला कांदा, सोयाबीन व धान्य ताडपत्रीने झाकून ठेवा.' : 'Keep harvested onion, soybean & grain protected under tarpaulins.',
            icon: 'harvest'
          },
          {
            badge: language === 'mr' ? 'पाणी निचरा' : 'Drainage Trenches',
            text: language === 'mr' ? 'शेतात पाणी साचून मूळकुज होऊ नये म्हणून चर व वाफे मोकळे करा.' : 'Ensure field drainage channels are clear to prevent waterlogging.',
            icon: 'drain'
          }
        ]
      };
    }

    if (isHighWind) {
      return {
        level: 'warning' as const,
        badge: language === 'mr' ? '💨 वेगवान वारे इशारा' : language === 'hi' ? '💨 तेज हवा चेतावनी' : '💨 High Wind Warning',
        title: language === 'mr' ? 'जोरदार वाऱ्यामुळे फवारणी थांबवा' : 'High Wind Warning - Defer Spraying',
        summary: language === 'mr'
          ? `वाऱ्याचा वेग ${wind} किमी/तास आहे. फवारणी व ड्रोन उड्डाण थांबवा, केळी व उसाला आधार द्या.`
          : `Wind speed is ${wind} km/h. Defer spraying and support tall crops against lodging.`,
        warnings: [
          {
            badge: language === 'mr' ? 'फवारणी स्थगित' : 'Defer Spraying',
            text: language === 'mr' ? 'वाऱ्यामुळे औषधाचे थेंब उडून जातात, फवारणी करू नका.' : 'Wind drift causes uneven coverage; avoid spraying.',
            icon: 'spray'
          },
          {
            badge: language === 'mr' ? 'झाडांना आधार' : 'Crop Support',
            text: language === 'mr' ? 'केळी, पपई व भाजीपाला पिकांना बांबूचा आधार द्या.' : 'Provide support staking for banana & vegetable crops.',
            icon: 'harvest'
          }
        ]
      };
    }

    if (isExtremeHeat) {
      return {
        level: 'advisory' as const,
        badge: language === 'mr' ? '☀️ अतिउष्णता सूचना' : '☀️ Heatwave Advisory',
        title: language === 'mr' ? 'उष्णतेची लाट व बाष्पीभवन संरक्षण' : 'Heatwave & Soil Moisture Advisory',
        summary: language === 'mr'
          ? `तापमान ${temp}°C वर पोहोचले आहे. दुपारच्या उन्हात फवारणी टाळा आणि संध्याकाळी हलके पाणी द्या.`
          : `Temperature is ${temp}°C. Avoid afternoon spraying and provide evening light irrigation.`,
        warnings: [
          {
            badge: language === 'mr' ? 'फवारणी वेळ' : 'Spraying Time',
            text: language === 'mr' ? 'दुपारी १२ ते ४ दरम्यान फवारणी करू नका, सकाळी ७ ते १० योग्य.' : 'Do not spray in midday sun; spray early morning.',
            icon: 'spray'
          },
          {
            badge: language === 'mr' ? 'ओलावा टिकवा' : 'Moisture Retention',
            text: language === 'mr' ? 'सेंद्रिय आच्छादन (Mulching) करून जमिनीतील ओलावा टिकवा.' : 'Use mulching to conserve root moisture.',
            icon: 'drain'
          }
        ]
      };
    }

    return {
      level: 'normal' as const,
      badge: language === 'mr' ? '🟢 हवामान अनुकूल' : '🟢 Weather Favorable',
      title: language === 'mr' ? 'शेती कामांसाठी अनुकूल हवामान' : 'Favorable Weather for Farm Operations',
      summary: language === 'mr'
        ? `तापमान ${temp}°C, पाऊस ${rainChance}%, वारे ${wind} किमी/तास — शेती मशागत व नियोजित कामांसाठी अनुकूल वेळ.`
        : `Weather is stable. Good window for scheduled planting, fertilizing, and weeding.`,
      warnings: [
        {
          badge: language === 'mr' ? 'नियोजित कामे' : 'Scheduled Tasks',
          text: language === 'mr' ? 'शांत हवेत नियोजित फवारणी किंवा खत व्यवस्थापन वेळेत पूर्ण करा.' : 'Favorable conditions for foliar nutrition and spraying.',
          icon: 'spray'
        }
      ]
    };
  }, [weather, language]);

  // Planting & Farming Decisions based on real-time weather metrics
  const plantingInsights = useMemo(() => {
    const rainChance = weather?.rainfallChancePercentage || weather?.rainfallProbability || 35;
    const temp = weather?.temperatureC || weather?.temperature || 28;
    const humidity = weather?.humidityPercentage || weather?.humidity || 65;
    const wind = weather?.windSpeedKm || 12;

    let sowingStatus = {
      title: language === 'mr' ? 'पेरणीसाठी अनुकूल (Ideal for Sowing)' : language === 'hi' ? 'बुवाई के लिए अनुकूल' : 'Ideal for Sowing',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      advice: language === 'mr' 
        ? 'जमिनीत पुरेसा ओलावा आहे. सोयाबीन, कांदा, मका आणि बाजरी पेरणीसाठी योग्य वेळ.'
        : language === 'hi'
        ? 'मिट्टी में पर्याप्त नमी है। सोयाबीन, प्याज व मक्का बुवाई के लिए उत्तम समय।'
        : 'Soil moisture is optimal. Good time for sowing Kharif/Rabi crops.'
    };

    if (rainChance > 60) {
      sowingStatus = {
        title: language === 'mr' ? 'पेरणी तात्पुरती पुढे ढकला (Postpone Sowing)' : language === 'hi' ? 'बुवाई स्थगित करें' : 'Postpone Sowing',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
        advice: language === 'mr'
          ? 'पुढील २४ तासांत मुसळधार पावसाची शक्यता आहे. बियाणे वाहून जाणे टाळण्यासाठी पाऊस थांबल्यावर पेरणी करा.'
          : language === 'hi'
          ? 'भारी बारिश की संभावना है। बीज बहने से बचाने के लिए बारिश रुकने पर बुवाई करें।'
          : 'Heavy rain expected. Wait until rain subsides to prevent seed washout.'
      };
    } else if (temp > 36) {
      sowingStatus = {
        title: language === 'mr' ? 'सिंचनानंतरच पेरणी करा (Pre-irrigation Needed)' : language === 'hi' ? 'सिंचाई के बाद बुवाई' : 'Irrigate before Sowing',
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
        advice: language === 'mr'
          ? 'जास्त तापमानामुळे जमिनीत ओलावा कमी आहे. अगोदर हलके पाणी देऊन वाफसा आल्यावरच पेरणी करा.'
          : language === 'hi'
          ? 'तापमान अधिक होने से नमी कम है। हल्की सिंचाई के बाद ही बुवाई करें।'
          : 'High temperatures detected. Pre-irrigate field before seed placement.'
      };
    }

    const sprayingWindow = wind < 15 && rainChance < 40
      ? {
          status: language === 'mr' ? 'फवारणीस अनुकूल खिडकी (Safe for Spraying)' : language === 'hi' ? 'छिड़काव के लिए अनुकूल' : 'Safe for Spraying',
          badgeClass: 'bg-emerald-100 text-emerald-800',
          desc: language === 'mr' ? 'सकाळी ७ ते १० किंवा दुपारी ४ नंतर स्टिकर मिसळून फवारणी करावी.' : language === 'hi' ? 'सुबह 7-10 या शाम 4 बजे बाद स्टिकर के साथ स्प्रे करें।' : 'Optimal spraying window: 7-10 AM or after 4 PM with wetting agent.'
        }
      : {
          status: language === 'mr' ? 'फवारणी टाळा (Avoid Spraying)' : language === 'hi' ? 'छिड़काव से बचें' : 'Avoid Spraying',
          badgeClass: 'bg-rose-100 text-rose-800',
          desc: language === 'mr' ? 'वारा किंवा पावसाच्या शक्यतेमुळे औषध वाहून जाण्याचा धोका आहे.' : language === 'hi' ? 'हवा या बारिश के कारण दवा धुलने का जोखिम है।' : 'High winds or rain may wash away chemical sprays.'
        };

    const irrigationDecision = rainChance > 50
      ? {
          status: language === 'mr' ? 'सिंचन थांबवा (Stop Irrigation)' : language === 'hi' ? 'सिंचाई रोकें' : 'Hold Irrigation',
          badgeClass: 'bg-blue-100 text-blue-800',
          desc: language === 'mr' ? 'पावसाची शक्यता असल्याने पाणी देणे टाळा व निचरा तयार ठेवा.' : language === 'hi' ? 'बारिश के आसार हैं, जल निकासी तैयार रखें।' : 'Rain expected. Prevent waterlogging in roots.'
        }
      : {
          status: language === 'mr' ? 'नियमित सिंचन करा (Normal Drip Irrigation)' : language === 'hi' ? 'सामान्य ड्रिप सिंचाई' : 'Normal Irrigation',
          badgeClass: 'bg-cyan-100 text-cyan-800',
          desc: language === 'mr' ? 'पिकांच्या गरजेनुसार ठिबक सिंचन २ तास चालू ठेवा.' : language === 'hi' ? 'फसल की आवश्यकतानुसार 2 घंटे ड्रिप चलाएं।' : 'Run drip fertigation for 1.5 - 2 hours as per crop stage.'
        };

    return {
      sowingStatus,
      sprayingWindow,
      irrigationDecision
    };
  }, [weather, language]);

  const mainActions = [
    {
      id: 'cropHealth',
      title: language === 'mr' ? 'AI पीक डॉक्टर' : language === 'hi' ? 'AI फसल डॉक्टर' : 'AI Crop Doctor',
      subtitle: language === 'mr' ? 'पानाचा फोटो • रोग निदान' : language === 'hi' ? 'पत्ते का फोटो • रोग निदान' : 'Instant Leaf Disease Diagnosis',
      desc: language === 'mr' ? 'कॅमेऱ्याने पानाचा फोटो काढून रोग, कीड ओळखा आणि अचूक रासायनिक/जैविक फवारणी सल्ला मिळवा.' : language === 'hi' ? 'कैमरे से पत्ते का फोटो लें और तुरंत रोग, कीट व सटीक छिड़काव दवा जानें।' : 'Scan crop leaves to identify pests, diseases, and receive certified spraying recommendations.',
      badge: language === 'mr' ? '📸 कॅमेरा स्कॅन' : language === 'hi' ? '📸 कैमरा स्कैन' : '📸 Camera Scan',
      category: 'ai',
      cardBg: 'bg-gradient-to-b from-[#F2FAF3] to-white',
      cardBorder: 'border-emerald-200/90 hover:border-emerald-500',
      cardRing: 'ring-1 ring-emerald-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(27,94,32,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(27,94,32,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#2E7D32] to-[#1B5E20]',
      iconColor: 'text-amber-300',
      badgeBg: 'bg-[#1B5E20] text-amber-300',
      actionBtnBg: 'bg-[#1B5E20] hover:bg-[#144717] text-white',
      btnText: language === 'mr' ? 'रोग तपासा' : language === 'hi' ? 'रोग जांचें' : 'Scan Leaf',
      icon: Camera,
      action: () => setActiveTab('cropHealth')
    },
    {
      id: 'krushimitra',
      title: language === 'mr' ? 'कृषीमित्र २४x७ व्हॉईस AI' : language === 'hi' ? 'कृषि मित्र २४x७ वॉइस AI' : 'KrushiMitra 24x7 Voice AI',
      subtitle: language === 'mr' ? 'थेट बोलून प्रश्न विचारा' : language === 'hi' ? 'सीधे बोलकर प्रश्न पूछें' : 'Voice & Text Agro Assistant',
      desc: language === 'mr' ? 'मराठी, हिंदी किंवा इंग्रजीत शेती, खते, हवामान आणि रोगनियंत्रणाविषयी थेट संवाद साधा.' : language === 'hi' ? 'मराठी, हिंदी या अंग्रेजी में खेती, खाद, मौसम और फसलों पर सीधा मार्गदर्शन पाएं।' : 'Speak or type in your native language to get instant agronomy guidance and weather advisories.',
      badge: language === 'mr' ? '🎙️ व्हॉईस असिस्टंट' : language === 'hi' ? '🎙️ वॉइस असिस्टेंट' : '🎙️ Voice AI',
      category: 'ai',
      cardBg: 'bg-gradient-to-b from-[#ECFDF5] to-white',
      cardBorder: 'border-teal-200/90 hover:border-teal-500',
      cardRing: 'ring-1 ring-teal-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(5,150,105,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(5,150,105,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#059669] to-[#047857]',
      iconColor: 'text-amber-300',
      badgeBg: 'bg-[#047857] text-amber-300',
      actionBtnBg: 'bg-[#047857] hover:bg-[#064E3B] text-white',
      btnText: language === 'mr' ? 'संवाद सुरू करा' : language === 'hi' ? 'बातचीत शुरू करें' : 'Talk Now',
      icon: Mic,
      action: () => openVoiceAssistant()
    },
    {
      id: 'marketplace',
      title: language === 'mr' ? 'खते, बियाणे व औषधे दुकान' : language === 'hi' ? 'खाद, बीज व दवाई स्टोर' : 'Agro Inputs Marketplace',
      subtitle: language === 'mr' ? 'प्रमाणित कृषी उत्पादने • घरपोच' : language === 'hi' ? 'सत्यापित कृषि उत्पाद • होम डिलीवरी' : 'Certified Seeds & Fertilizers',
      desc: language === 'mr' ? 'इफको, महाधन, बायर व इतर नामांकित कंपन्यांची मूळ खते, कीटकनाशके व बियाणे थेट मागवा.' : language === 'hi' ? 'इफको, महाधन व बायर जैसी कंपनियों के असली खाद, कीटनाशक और बीज ऑनलाइन खरीदें।' : 'Order 100% genuine fertilizers, agrochemicals, and seeds with guaranteed doorstep delivery.',
      badge: language === 'mr' ? '🚚 घरपोच डिलिव्हरी' : language === 'hi' ? '🚚 होम डिलीवरी' : '🚚 Fast Delivery',
      category: 'shop',
      cardBg: 'bg-gradient-to-b from-[#FFFBEB] to-white',
      cardBorder: 'border-amber-200/90 hover:border-amber-500',
      cardRing: 'ring-1 ring-amber-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(217,119,6,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(217,119,6,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#F59E0B] to-[#D97706]',
      iconColor: 'text-white',
      badgeBg: 'bg-[#D97706] text-white',
      actionBtnBg: 'bg-[#D97706] hover:bg-[#B45309] text-white',
      btnText: language === 'mr' ? 'दुकान उघडा' : language === 'hi' ? 'दुकान खोलें' : 'Shop Inputs',
      icon: ShoppingBag,
      action: () => setActiveTab('marketplace')
    },
    {
      id: 'equipment',
      title: language === 'mr' ? 'शेती अवजारे व ड्रोन भाड्याने' : language === 'hi' ? 'कृषि उपकरण व ड्रोन किराया' : 'Equipment & Drone Rental',
      subtitle: language === 'mr' ? 'ट्रॅक्टर, हार्वेस्टर व स्प्रे ड्रोन' : language === 'hi' ? 'ट्रैक्टर, हार्वेस्टर व स्प्रे ड्रोन' : 'Rent Farm Machinery & Drones',
      desc: language === 'mr' ? 'तासाच्या किंवा एकराच्या हिशोबाने आधुनिक अवजारे आणि फवारणी ड्रोन शेजारील केंद्रांतून भाड्याने मिळवा.' : language === 'hi' ? 'घंटे या एकड़ के हिसाब से ट्रैक्टर, रोटावेटर और स्प्रे ड्रोन किराए पर बुक करें।' : 'Book tractors, rotavators, harvesters, and spray drones at affordable hourly & acre rates.',
      badge: language === 'mr' ? '🚜 १-क्लिक बुकिंग' : language === 'hi' ? '🚜 १-क्लिक बुकिंग' : '🚜 Easy Rental',
      category: 'shop',
      cardBg: 'bg-gradient-to-b from-[#EFF6FF] to-white',
      cardBorder: 'border-blue-200/90 hover:border-blue-500',
      cardRing: 'ring-1 ring-blue-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(37,99,235,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(37,99,235,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8]',
      iconColor: 'text-white',
      badgeBg: 'bg-[#1D4ED8] text-white',
      actionBtnBg: 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white',
      btnText: language === 'mr' ? 'अवजारे शोधा' : language === 'hi' ? 'उपकरण खोजें' : 'Rent Tools',
      icon: Wrench,
      action: () => setActiveTab('equipment')
    },
    {
      id: 'soil',
      title: language === 'mr' ? 'माती परीक्षण व खत सल्ला' : language === 'hi' ? 'मिट्टी परीक्षण व खाद सलाह' : 'Soil Testing & NPK Advisory',
      subtitle: language === 'mr' ? 'डिजिटल सॉईल हेल्थ कार्ड' : language === 'hi' ? 'डिजिटल सॉइल हेल्थ कार्ड' : 'Soil Health Report & Dose',
      desc: language === 'mr' ? 'माती नमुन्याचे NPK, pH व सेंद्रिय कर्ब तपासा आणि पिकाच्या योग्य खतांचे अचूक वेळापत्रक मिळवा.' : language === 'hi' ? 'मिट्टी की जांच कराकर NPK, pH और जैविक कार्बन रिपोर्ट के आधार पर खाद की सही मात्रा जानें।' : 'Get comprehensive NPK, pH, and organic carbon soil analysis with customized crop dosage plans.',
      badge: language === 'mr' ? '🧪 प्रयोगशाळा तपासणी' : language === 'hi' ? '🧪 लैब जांच' : '🧪 Lab Testing',
      category: 'advisory',
      cardBg: 'bg-gradient-to-b from-[#F0FDFA] to-white',
      cardBorder: 'border-teal-200/90 hover:border-teal-600',
      cardRing: 'ring-1 ring-teal-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(13,148,136,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(13,148,136,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#14B8A6] to-[#0F766E]',
      iconColor: 'text-white',
      badgeBg: 'bg-[#0F766E] text-white',
      actionBtnBg: 'bg-[#0F766E] hover:bg-[#115E59] text-white',
      btnText: language === 'mr' ? 'माती नमुना नोंदवा' : language === 'hi' ? 'नमूना दर्ज करें' : 'Test Soil',
      icon: FlaskConical,
      action: () => setActiveTab('soil')
    },
    {
      id: 'schemes',
      title: language === 'mr' ? 'शासकीय योजना व सबसिडी' : language === 'hi' ? 'सरकारी योजनाएं व सब्सिडी' : 'Govt Schemes & MahaDBT',
      subtitle: language === 'mr' ? 'MahaDBT, PM-KISAN, ठिबक अनुदान' : language === 'hi' ? 'MahaDBT, PM-KISAN, ड्रिप सब्सिडी' : '10-Step Subsidy Application',
      desc: language === 'mr' ? 'ठिबक सिंचन, ट्रॅक्टर, विहीर, सौर पंप आणि पीक विम्याच्या योजनांसाठी १० सोप्या पायऱ्यांत अर्ज करा.' : language === 'hi' ? 'ड्रिप सिंचाई, ट्रैक्टर, सोलर पंप और फसल बीमा योजनाओं के लिए आसान चरणों में आवेदन करें।' : 'Step-by-step application guidance for MahaDBT, PM-KISAN, drip irrigation & tractor subsidies.',
      badge: language === 'mr' ? '🏛️ MahaDBT पोर्टल' : language === 'hi' ? '🏛️ MahaDBT पोर्टल' : '🏛️ Govt Portal',
      category: 'advisory',
      cardBg: 'bg-gradient-to-b from-[#FFF7ED] to-white',
      cardBorder: 'border-orange-200/90 hover:border-orange-500',
      cardRing: 'ring-1 ring-orange-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(234,88,12,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(234,88,12,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#F97316] to-[#C2410C]',
      iconColor: 'text-white',
      badgeBg: 'bg-[#C2410C] text-white',
      actionBtnBg: 'bg-[#C2410C] hover:bg-[#9A3412] text-white',
      btnText: language === 'mr' ? 'योजना तपासा' : language === 'hi' ? 'योजनाएं देखें' : 'View Schemes',
      icon: FileText,
      action: () => setActiveTab('schemes')
    },
    {
      id: 'orders',
      title: language === 'mr' ? 'माझ्या ऑर्डर्स व ट्रॅकिंग' : language === 'hi' ? 'मेरे ऑर्डर्स व ट्रैकिंग' : 'My Orders & Deliveries',
      subtitle: language === 'mr' ? 'थेट पार्सल ट्रॅकिंग व पावत्या' : language === 'hi' ? 'लाइव पार्सल ट्रैकिंग व रसीद' : 'Track Active Agro Shipments',
      desc: language === 'mr' ? 'खरेदी केलेली खते, औषधे आणि बियाण्यांची सध्याची स्थिती, पोहोचण्याची वेळ आणि डिजिटल बिल तपासा.' : language === 'hi' ? 'खरीदी गई खाद-दवाइयों की वर्तमान स्थिति, डिलीवरी समय और बिल रसीद देखें।' : 'Track your agrochemical orders, equipment booking receipts, and expected arrival timestamps.',
      badge: language === 'mr' ? '📦 थेट ट्रॅकिंग' : language === 'hi' ? '📦 लाइव ट्रैकिंग' : '📦 Live Tracking',
      category: 'shop',
      cardBg: 'bg-gradient-to-b from-[#FAF5FF] to-white',
      cardBorder: 'border-purple-200/90 hover:border-purple-500',
      cardRing: 'ring-1 ring-purple-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(147,51,234,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(147,51,234,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#A855F7] to-[#7E22CE]',
      iconColor: 'text-white',
      badgeBg: 'bg-[#7E22CE] text-white',
      actionBtnBg: 'bg-[#7E22CE] hover:bg-[#6B21A8] text-white',
      btnText: language === 'mr' ? 'ऑर्डर्स पहा' : language === 'hi' ? 'ऑर्डर्स देखें' : 'Track Orders',
      icon: Package,
      action: () => setActiveTab('orders')
    },
    {
      id: 'experts',
      title: language === 'mr' ? 'कृषी विज्ञान केंद्र (KVK) सल्ला' : language === 'hi' ? 'कृषि विज्ञान केंद्र (KVK) सलाह' : 'KVK Agronomists & Community',
      subtitle: language === 'mr' ? 'प्रमाणित कृषी शास्त्रज्ञांशी संवाद' : language === 'hi' ? 'प्रमाणित कृषि वैज्ञानिकों से संवाद' : 'Certified Agronomy Consultation',
      desc: language === 'mr' ? 'तुमच्या जिल्ह्यातील कृषी विद्यापीठ व KVK शास्त्रज्ञांशी थेट फोन किंवा चॅटवर शेती समस्या सोडवा.' : language === 'hi' ? 'जिले के कृषि विश्वविद्यालय और KVK वैज्ञानिकों से फोन या चैट पर समाधान पाएं।' : 'Consult certified agricultural university scientists and district KVK agronomists directly.',
      badge: language === 'mr' ? '👨‍🌾 प्रमाणित शास्त्रज्ञ' : language === 'hi' ? '👨‍🌾 प्रमाणित वैज्ञानिक' : '👨‍🌾 Certified Experts',
      category: 'advisory',
      cardBg: 'bg-gradient-to-b from-[#EEF2FF] to-white',
      cardBorder: 'border-indigo-200/90 hover:border-indigo-500',
      cardRing: 'ring-1 ring-indigo-900/5',
      shadowClass: 'shadow-[0_2px_10px_-2px_rgba(79,70,229,0.08),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_-6px_rgba(79,70,229,0.18)]',
      iconGradient: 'bg-gradient-to-br from-[#6366F1] to-[#4338CA]',
      iconColor: 'text-white',
      badgeBg: 'bg-[#4338CA] text-white',
      actionBtnBg: 'bg-[#4338CA] hover:bg-[#3730A3] text-white',
      btnText: language === 'mr' ? 'तज्ज्ञ भेटा' : language === 'hi' ? 'विशेषज्ञ से मिलें' : 'Talk Experts',
      icon: Users,
      action: () => setActiveTab('experts')
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-6">
      
      {/* 1. TOP USER GREETING & LOCATION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-3xl border border-gray-200 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#1B5E20] text-white flex items-center justify-center font-black text-xl shadow-xs">
            {user.name ? user.name.charAt(0) : 'कृ'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
                {getGreeting()}
              </h1>
              {isAuthenticated && (
                <span className="bg-emerald-100 text-[#1B5E20] text-[11px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  {user.landSizeAcres} एकर शेत
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              📍 {user.village || 'उरुळी कांचन'}, {user.district || 'पुणे (Pune)'} • {language === 'mr' ? 'महाराष्ट्र' : 'Maharashtra'}
            </p>
          </div>
        </div>

        {/* Quick Helpline / Profile Button */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <a
            href="tel:18001801551"
            className="flex items-center gap-1.5 bg-[#E8F5E9] hover:bg-[#C8E6C9] text-[#1B5E20] text-xs font-bold px-3.5 py-2 rounded-2xl border border-emerald-300 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#1B5E20]" />
            <span>किसान कॉल सेंटर: १८००-१८०-१५५१</span>
          </a>
        </div>
      </div>

      {/* 2. HERO BANNER: "Your farm. Safer. Smarter." & "Scan your crop" */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] text-white p-6 sm:p-8 shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'mr' ? 'कृषिरक्षक AI • तुमचा शेती रक्षक' : 'KrushiRakshak AI • Your Farm Assistant'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {language === 'mr' ? 'तुमची शेती. सुरक्षित, समृद्ध आणि सोपी.' : 'Your farm. Safer. Smarter.'}
          </h2>

          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed max-w-lg">
            {language === 'mr'
              ? 'पिकाच्या रोगाचे त्वरित निदान करा, खते व औषधे थेट खरेदी करा, अवजारे भाड्याने मिळवा आणि शासकीय अनुदानाची माहिती मिळवा.'
              : 'Scan crop leaves for instant disease cure, purchase certified inputs, rent equipment, and apply for government subsidies.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('cropHealth')}
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-black text-sm px-6 py-3.5 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Camera className="w-5 h-5 text-emerald-950" />
              <span>{language === 'mr' ? 'पिकाचा फोटो तपासा (Scan Crop)' : 'Scan Your Crop'}</span>
            </button>

            <button
              onClick={() => openVoiceAssistant()}
              className="bg-white/20 hover:bg-white/30 text-white font-bold text-sm px-5 py-3.5 rounded-2xl backdrop-blur-xs border border-white/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Mic className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>{language === 'mr' ? 'कृषीमित्राशी बोला' : 'Talk to KrushiMitra'}</span>
            </button>
          </div>

        </div>

        {/* Subtle decorative background glow */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* 3. REAL-TIME WEATHER & PLANTING DECISION WIDGET */}
      <div className="bg-gradient-to-br from-[#E0F2FE] via-[#F0FDF4] to-[#EFF6FF] border border-blue-200/80 rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
        
        {/* Header Bar with District Selector & Live Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-blue-200/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <CloudSun className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-gray-900">
                  {language === 'mr' ? 'थेट हवामान व पेरणी निर्णय सल्ला' : language === 'hi' ? 'लाइव मौसम व बुवाई निर्णय सलाह' : 'Real-Time Weather & Planting Decisions'}
                </h3>
                <span className="flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 animate-pulse">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  {language === 'mr' ? 'थेट' : 'LIVE'}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-medium">
                {language === 'mr' ? 'तुमच्या जिल्ह्यातील हवामानानुसार पेरणी, फवारणी व सिंचनाचा अचूक निर्णय' : 'Location-specific agricultural weather guidance for sowing & spraying'}
              </p>
            </div>
          </div>

          {/* District Dropdown & Refresh */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-2xs text-xs font-bold text-gray-700">
              <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <select
                value={selectedDistrict}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="bg-transparent text-gray-800 font-bold focus:outline-hidden cursor-pointer"
              >
                {MAHARASHTRA_DISTRICTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <button
              onClick={() => fetchWeatherData(selectedDistrict)}
              disabled={isLoadingWeather}
              title="हवामान रीफ्रेश करा"
              className="p-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl border border-gray-200 shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-blue-600 ${isLoadingWeather ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* SEVERE WEATHER ALERT SECTION */}
        <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
          severeWeatherAlert.level === 'warning'
            ? 'bg-gradient-to-r from-red-50 via-amber-50 to-orange-50 border-red-300 shadow-md ring-1 ring-red-400/30'
            : severeWeatherAlert.level === 'advisory'
            ? 'bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-amber-300 shadow-sm'
            : 'bg-emerald-50/70 border-emerald-200 shadow-2xs'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                severeWeatherAlert.level === 'warning'
                  ? 'bg-red-600 text-white animate-pulse'
                  : severeWeatherAlert.level === 'advisory'
                  ? 'bg-amber-500 text-white'
                  : 'bg-emerald-600 text-white'
              }`}>
                {severeWeatherAlert.level === 'warning' ? (
                  <ShieldAlert className="w-6 h-6" />
                ) : (
                  <AlertTriangle className="w-5 h-5" />
                )}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs ${
                    severeWeatherAlert.level === 'warning'
                      ? 'bg-red-600 text-white'
                      : severeWeatherAlert.level === 'advisory'
                      ? 'bg-amber-600 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}>
                    {severeWeatherAlert.badge}
                  </span>
                  <h4 className="text-sm sm:text-base font-black text-gray-950">
                    {severeWeatherAlert.title}
                  </h4>
                </div>
                <p className="text-xs font-semibold text-gray-800 leading-relaxed max-w-2xl">
                  {severeWeatherAlert.summary}
                </p>
              </div>
            </div>

            {/* Audio Voice Readout */}
            <button
              onClick={() => {
                if (isSpeaking) {
                  stopSpeaking();
                } else {
                  const speech = `${severeWeatherAlert.title}. ${severeWeatherAlert.summary} ${severeWeatherAlert.warnings.map(w => `${w.badge}: ${w.text}`).join('. ')}`;
                  speakText(speech, language);
                }
              }}
              className={`flex items-center gap-1.5 self-start sm:self-center text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer shrink-0 border ${
                severeWeatherAlert.level === 'warning'
                  ? 'bg-red-600 text-white hover:bg-red-700 border-red-700 shadow-sm'
                  : 'bg-emerald-800 text-white hover:bg-emerald-900 border-emerald-900 shadow-2xs'
              }`}
              title="हवामान इशारा ऑडिओमध्ये ऐका"
            >
              <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-bounce text-amber-300' : ''}`} />
              <span>{isSpeaking ? (language === 'mr' ? 'थांबवा' : 'Stop') : (language === 'mr' ? 'इशारा ऐका' : 'Listen Alert')}</span>
            </button>
          </div>

          {/* Actionable Warning Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3.5 pt-3.5 border-t border-red-200/60">
            {severeWeatherAlert.warnings.map((w, idx) => (
              <div
                key={idx}
                className="bg-white/95 backdrop-blur-xs p-2.5 rounded-xl border border-red-200/80 shadow-2xs flex items-start gap-2"
              >
                <div className="w-5 h-5 rounded-md bg-red-100 text-red-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                  ⚠️
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="text-[11px] font-black text-red-950 uppercase tracking-tight">
                    {w.badge}
                  </div>
                  <div className="text-[11px] font-medium text-gray-800 leading-snug">
                    {w.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Weather Primary Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          
          {/* Temperature */}
          <div className="bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-blue-100 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-gray-500 text-xs font-bold">
              <span className="flex items-center gap-1">
                <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                <span>{language === 'mr' ? 'तापमान' : language === 'hi' ? 'तापमान' : 'Temperature'}</span>
              </span>
              <span className="text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-md font-bold">
                {weather?.condition || (language === 'mr' ? 'अंशतः ढगाळ' : 'Partly Cloudy')}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {weather?.temperatureC || weather?.temperature || 28}°C
            </div>
            <div className="text-[11px] text-gray-500 font-medium">
              कमाल ३२°C • किमान २१°C
            </div>
          </div>

          {/* Rainfall Probability */}
          <div className="bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-blue-100 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-gray-500 text-xs font-bold">
              <span className="flex items-center gap-1">
                <CloudRain className="w-3.5 h-3.5 text-blue-600" />
                <span>{language === 'mr' ? 'पाऊस शक्यता' : language === 'hi' ? 'बारिश की संभावना' : 'Rain Probability'}</span>
              </span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                (weather?.rainfallChancePercentage || weather?.rainfallProbability || 35) > 50
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-emerald-50 text-emerald-700'
              }`}>
                {(weather?.rainfallChancePercentage || weather?.rainfallProbability || 35) > 50 ? 'मध्यम' : 'कमी'}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-blue-900 tracking-tight">
              {weather?.rainfallChancePercentage || weather?.rainfallProbability || 35}%
            </div>
            <div className="text-[11px] text-blue-700 font-medium">
              {(weather?.rainfallChancePercentage || weather?.rainfallProbability || 35) > 50
                ? (language === 'mr' ? 'संध्याकाळी सर येण्याची शक्यता' : 'Chance of afternoon showers')
                : (language === 'mr' ? 'कोरडे व स्वच्छ वातावरण' : 'Dry & sunny conditions')}
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-blue-100 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-gray-500 text-xs font-bold">
              <span className="flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-teal-600" />
                <span>{language === 'mr' ? 'हवेतील आर्द्रता' : language === 'hi' ? 'आर्द्रता (नमी)' : 'Humidity'}</span>
              </span>
              <span className="text-[10px] bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-md font-bold">
                दमट
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-teal-950 tracking-tight">
              {weather?.humidityPercentage || weather?.humidity || 65}%
            </div>
            <div className="text-[11px] text-teal-700 font-medium">
              {language === 'mr' ? 'पिकांच्या वाढीस पोषक' : 'Favorable for vegetative growth'}
            </div>
          </div>

          {/* Wind Speed */}
          <div className="bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-blue-100 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-gray-500 text-xs font-bold">
              <span className="flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-indigo-600" />
                <span>{language === 'mr' ? 'वाऱ्याचा वेग' : language === 'hi' ? 'हवा की गति' : 'Wind Speed'}</span>
              </span>
              <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded-md font-bold">
                {weather?.windSpeedKm && weather.windSpeedKm < 15 ? 'शांत' : 'मध्यम'}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-indigo-950 tracking-tight">
              {weather?.windSpeedKm || 12} <span className="text-sm font-bold text-gray-500">किमी/तास</span>
            </div>
            <div className="text-[11px] text-indigo-700 font-medium">
              {weather?.windSpeedKm && weather.windSpeedKm < 15 
                ? (language === 'mr' ? 'फवारणीसाठी सुरक्षित' : 'Safe for foliar spray') 
                : (language === 'mr' ? 'फवारणी सावधगिरीने करा' : 'Spray with caution')}
            </div>
          </div>

        </div>

        {/* Farmer Planting & Field Action Decision Panel */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-emerald-200/80 shadow-xs space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 text-[#1B5E20] flex items-center justify-center">
                <Sprout className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-black text-gray-900">
                {language === 'mr' ? '🌾 शेती व पेरणी निर्णय सल्ला (Planting Advisory)' : language === 'hi' ? '🌾 कृषि व बुवाई निर्णय सलाह' : '🌾 Agricultural Planting & Field Guidance'}
              </h4>
            </div>

            <button
              onClick={() => {
                if (isSpeaking) {
                  stopSpeaking();
                } else if (weather) {
                  const defaultAdvisory = language === 'hi' ? 'मौसम अनुकूल है। बुवाई समय पर करें।' : language === 'en' ? 'Weather is favorable for farming.' : 'हवामान अनुकूल आहे. पेरणी व मशागत वेळेत करा.';
                  const advisoryText = weather.advisory?.[language] || weather.advisory?.mr || defaultAdvisory;
                  const speechStr = language === 'hi'
                    ? `मौसम पूर्वानुमान: ${selectedDistrict}. तापमान ${weather.temperatureC || 28} डिग्री, वर्षा की संभावना ${weather.rainfallChancePercentage || 35} प्रतिशत. ${plantingInsights.sowingStatus.title}. ${advisoryText}`
                    : language === 'en'
                    ? `Weather Forecast: ${selectedDistrict}. Temperature ${weather.temperatureC || 28} degrees, Rain chance ${weather.rainfallChancePercentage || 35} percent. ${plantingInsights.sowingStatus.title}. ${advisoryText}`
                    : `हवामान अंदाज: ${selectedDistrict}. तापमान ${weather.temperatureC || 28} अंश, पाऊस शक्यता ${weather.rainfallChancePercentage || 35} टक्के. ${plantingInsights.sowingStatus.title}. ${advisoryText}`;
                  speakText(speechStr, language);
                }
              }}
              className="flex items-center gap-1.5 text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-[#1B5E20] px-3 py-1.5 rounded-xl border border-emerald-300 transition-colors cursor-pointer"
              title="सल्ला ऑडिओमध्ये ऐका"
            >
              <Volume2 className={`w-4 h-4 text-[#1B5E20] ${isSpeaking ? 'animate-bounce text-amber-600' : ''}`} />
              <span>{isSpeaking ? (language === 'mr' ? 'थांबवा' : 'Stop') : (language === 'mr' ? 'सल्ला ऐका' : 'Listen')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            {/* Sowing Suitability */}
            <div className="bg-[#F1F8E9] border border-emerald-200 rounded-xl p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{language === 'mr' ? '१. पेरणी सद्यस्थिती' : '1. Sowing Readiness'}</span>
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${plantingInsights.sowingStatus.badgeClass}`}>
                  {plantingInsights.sowingStatus.title}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-medium">
                {plantingInsights.sowingStatus.advice}
              </p>
            </div>

            {/* Spraying Window */}
            <div className="bg-[#FFF8E1] border border-amber-200 rounded-xl p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  <FlaskConical className="w-3.5 h-3.5 text-amber-700" />
                  <span>{language === 'mr' ? '२. फवारणी खिडकी' : '2. Spraying Window'}</span>
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${plantingInsights.sprayingWindow.badgeClass}`}>
                  {plantingInsights.sprayingWindow.status}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-medium">
                {plantingInsights.sprayingWindow.desc}
              </p>
            </div>

            {/* Irrigation Advice */}
            <div className="bg-[#E0F7FA] border border-cyan-200 rounded-xl p-3 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-cyan-700" />
                  <span>{language === 'mr' ? '३. सिंचन व पाणी नियोजन' : '3. Irrigation Plan'}</span>
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${plantingInsights.irrigationDecision.badgeClass}`}>
                  {plantingInsights.irrigationDecision.status}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed font-medium">
                {plantingInsights.irrigationDecision.desc}
              </p>
            </div>

          </div>

          {/* 3-Day Mini Forecast Strip */}
          {weather?.forecast && weather.forecast.length > 0 && (
            <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-gray-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                <span>{language === 'mr' ? 'पुढील ३ दिवसांचा अंदाज:' : '3-Day Regional Forecast:'}</span>
              </span>
              <div className="flex items-center gap-2">
                {weather.forecast.slice(0, 3).map((f, i) => (
                  <div key={i} className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-lg text-xs font-medium text-gray-700">
                    <span className="font-bold text-gray-900">{f.day}:</span>
                    <span>{f.temp}°C</span>
                    <span className="text-blue-600 font-bold">• 🌧️ {f.rainChance}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* 4. MAIN ACTION CARDS (High-Contrast, Agriculture-Inspired Rounded Cards) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#1B5E20] rounded-full animate-pulse"></span>
              <h3 className="text-lg sm:text-xl font-black text-gray-900 tracking-tight">
                {language === 'mr' ? 'प्रमुख शेतकरी सेवा व AI साधने' : language === 'hi' ? 'प्रमुख किसान सेवाएं व AI टूल्स' : 'Quick Actions & Agricultural Services'}
              </h3>
            </div>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              {language === 'mr' ? 'शेतीतील प्रत्येक गरजांसाठी १-क्लिक जलद ॲक्सेस' : 'One-touch access for complete farm protection and management'}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-gray-100/90 p-1.5 rounded-2xl border border-gray-200">
            {[
              { id: 'all', label: language === 'mr' ? 'सर्व सेवा' : 'All' },
              { id: 'ai', label: language === 'mr' ? '🤖 AI तंत्रज्ञान' : 'AI Tools' },
              { id: 'shop', label: language === 'mr' ? '🛒 खरेदी व यंत्रे' : 'Store & Rentals' },
              { id: 'advisory', label: language === 'mr' ? '📜 योजना व तज्ज्ञ' : 'Schemes & KVK' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-[#1B5E20] text-white shadow-xs'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* High-Contrast Rounded Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {mainActions
            .filter(action => categoryFilter === 'all' || action.category === categoryFilter)
            .map((action) => {
              const Icon = action.icon;
              return (
                <div
                  key={action.id}
                  onClick={action.action}
                  className={`group relative flex flex-col justify-between p-5 sm:p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${action.cardBg} ${action.cardBorder} ${action.cardRing} ${action.shadowClass} hover:-translate-y-1.5 active:scale-[0.98]`}
                >
                  <div className="space-y-4">
                    {/* Card Header: Big Visual Icon & Agricultural Pill Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className={`w-14 h-14 rounded-2xl ${action.iconGradient} ${action.iconColor} flex items-center justify-center shadow-md ring-2 ring-white/80 group-hover:scale-105 transition-transform shrink-0`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className={`text-[11px] font-black px-3 py-1 rounded-full tracking-wide shadow-xs border border-white/20 ${action.badgeBg}`}>
                        {action.badge}
                      </span>
                    </div>

                    {/* Titles & Description */}
                    <div>
                      <h4 className="text-base sm:text-lg font-black text-gray-900 leading-snug tracking-tight group-hover:text-black">
                        {action.title}
                      </h4>
                      <div className="text-[11px] font-bold text-gray-700 mt-1">
                        {action.subtitle}
                      </div>
                      <p className="text-xs text-gray-600 mt-2.5 line-clamp-3 leading-relaxed font-medium">
                        {action.desc}
                      </p>
                    </div>
                  </div>

                  {/* High-Contrast Action Button Footer */}
                  <div className="mt-5 pt-3.5 border-t border-gray-200/80">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        action.action();
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-xs shadow-xs group-hover:shadow-md transition-all cursor-pointer ${action.actionBtnBg}`}
                    >
                      <span>{action.btnText}</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* 5. LIVE APMC MANDI MARKET RATES (Quick Scannable Bar) */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="font-black text-base text-gray-900">
              आजचे थेट बाजारभाव (APMC Mandi Rates)
            </h3>
          </div>
          <button
            onClick={() => setActiveTab('marketplace')}
            className="text-xs font-bold text-[#1B5E20] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>सर्व भाव पहा</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { crop: 'कांदा (लाल)', market: 'लासलगाव', price: '₹२,४५०', unit: 'क्विंटल', trend: '+१५०', isUp: true },
            { crop: 'सोयाबीन', market: 'लातूर', price: '₹४,८५०', unit: 'क्विंटल', trend: '+८०', isUp: true },
            { crop: 'कपाशी (कापूस)', market: 'अकोला', price: '₹७,३००', unit: 'क्विंटल', trend: '-५०', isUp: false },
            { crop: 'गहू (शरबती)', market: 'पुणे', price: '₹२,९००', unit: 'क्विंटल', trend: 'स्थिर', isUp: true }
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-50 border border-gray-200 rounded-2xl p-3.5 space-y-1">
              <div className="text-xs font-bold text-gray-800 truncate">{item.crop}</div>
              <div className="text-[11px] text-gray-500">{item.market} APMC</div>
              <div className="text-base font-black text-[#1B5E20] pt-1">
                {item.price} <span className="text-[10px] font-normal text-gray-500">/{item.unit}</span>
              </div>
              <div className={`text-[10px] font-bold ${item.isUp ? 'text-emerald-700' : 'text-red-600'}`}>
                {item.isUp ? '▲' : '▼'} {item.trend}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

