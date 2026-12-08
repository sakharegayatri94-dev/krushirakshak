import {
  User,
  GovernmentScheme,
  SchemeApplication,
  CropAnalysis,
  FertilizerAnalysis,
  ProduceListing,
  BuyProduct,
  BuyOrder,
  Equipment,
  EquipmentBooking,
  SoilLab,
  SoilTestRequest,
  AppNotification,
  MandiPrice,
  WeatherData
} from '../src/types';

import {
  INITIAL_SCHEMES,
  INITIAL_MANDI_PRICES,
  INITIAL_WEATHER,
  INITIAL_EQUIPMENT,
  INITIAL_PRODUCTS,
  INITIAL_SOIL_LABS,
  INITIAL_NOTIFICATIONS
} from '../src/data/initialData';

class DatabaseStore {
  public users: Map<string, User> = new Map();
  public schemes: Map<string, GovernmentScheme> = new Map();
  public applications: Map<string, SchemeApplication> = new Map();
  public cropAnalyses: Map<string, CropAnalysis> = new Map();
  public fertilizerAnalyses: Map<string, FertilizerAnalysis> = new Map();
  public produceListings: Map<string, ProduceListing> = new Map();
  public buyProducts: Map<string, BuyProduct> = new Map();
  public buyOrders: Map<string, BuyOrder> = new Map();
  public equipment: Map<string, Equipment> = new Map();
  public equipmentBookings: Map<string, EquipmentBooking> = new Map();
  public soilLabs: Map<string, SoilLab> = new Map();
  public soilTestRequests: Map<string, SoilTestRequest> = new Map();
  public notifications: Map<string, AppNotification> = new Map();
  public mandiPrices: MandiPrice[] = [];
  public weather: WeatherData = INITIAL_WEATHER;

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    // Seed default users
    const defaultFarmer: User = {
      id: 'usr-farmer-default',
      name: 'ज्ञानेश्वर तुकाराम पाटील (Dnyaneshwar Patil)',
      phone: '+91 98234 56789',
      role: 'farmer',
      state: 'महाराष्ट्र (Maharashtra)',
      district: 'पुणे (Pune)',
      taluka: 'हवेली (Haveli)',
      village: 'उरुळी कांचन (Uruli Kanchan)',
      landSizeAcres: 3.5,
      primaryCrops: ['कांदा (Onion)', 'सोयाबीन (Soybean)', 'ऊस (Sugarcane)'],
      farmerCategory: 'small',
      aadhaarLinked: true,
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
    };

    const defaultExpert: User = {
      id: 'usr-expert-default',
      name: 'डॉ. आनंद सावंत (कृषी शास्त्रज्ञ)',
      phone: '+91 94220 12345',
      role: 'expert',
      state: 'महाराष्ट्र',
      district: 'पुणे',
      landSizeAcres: 0,
      primaryCrops: ['सर्व पिके व फळबागा'],
      farmerCategory: 'general',
      aadhaarLinked: true
    };

    const defaultBuyer: User = {
      id: 'usr-buyer-default',
      name: 'राजेश शहा (शहा ॲग्रो ट्रेडर्स)',
      phone: '+91 98900 88776',
      role: 'buyer',
      state: 'महाराष्ट्र',
      district: 'नाशिक',
      landSizeAcres: 0,
      primaryCrops: ['कांदा', 'सोयाबीन', 'धान्य'],
      farmerCategory: 'general',
      aadhaarLinked: true
    };

    const defaultAdmin: User = {
      id: 'usr-admin-default',
      name: 'महाराष्ट्र कृषी संचालक (Admin)',
      phone: '+91 98000 00001',
      role: 'admin',
      state: 'महाराष्ट्र',
      district: 'पुणे',
      landSizeAcres: 0,
      primaryCrops: [],
      farmerCategory: 'general',
      aadhaarLinked: true
    };

    this.users.set(defaultFarmer.id, defaultFarmer);
    this.users.set(defaultExpert.id, defaultExpert);
    this.users.set(defaultBuyer.id, defaultBuyer);
    this.users.set(defaultAdmin.id, defaultAdmin);

    // Seed Schemes
    INITIAL_SCHEMES.forEach((scheme) => this.schemes.set(scheme.id, scheme));

    // Seed Mandi & Weather
    this.mandiPrices = [...INITIAL_MANDI_PRICES];
    this.weather = { ...INITIAL_WEATHER };

    // Seed Equipment
    INITIAL_EQUIPMENT.forEach((eq) => this.equipment.set(eq.id, eq));

    // Seed Products
    INITIAL_PRODUCTS.forEach((prod) => this.buyProducts.set(prod.id, prod));

    // Seed Labs
    INITIAL_SOIL_LABS.forEach((lab) => this.soilLabs.set(lab.id, lab));

    // Seed Notifications
    INITIAL_NOTIFICATIONS.forEach((n) => this.notifications.set(n.id, n));

    // Seed an initial application for the default farmer
    const defaultApplication: SchemeApplication = {
      id: 'app-mh-2026-891',
      userId: defaultFarmer.id,
      schemeId: 'scheme-pmkisan-namo',
      schemeName: 'नमो शेतकरी महासन्मान निधी + PM-KISAN योजना',
      applicationNumber: 'MH98472910',
      registrationNumber: 'PMKISAN/MH/2026/4102',
      status: 'submitted_on_portal',
      currentStep: 9,
      savedStepData: {
        district: 'पुणे',
        gatNo: '108/2',
        landAreaHa: '0.80',
        aadhaarVerified: true
      },
      submissionDate: '2026-08-20',
      portalUsed: 'https://pmkisan.gov.in',
      trackingNotes: 'तहसीलदार कार्यालयाकडून पडताळणी पूर्ण झाली आहे. पुढील आठवड्यात हप्ता जमा होण्याची शक्यता आहे.',
      createdAt: '2026-08-20T10:00:00Z',
      updatedAt: '2026-08-24T14:30:00Z'
    };
    this.applications.set(defaultApplication.id, defaultApplication);

    // Seed sample produce listing
    const defaultProduce: ProduceListing = {
      id: 'prod-list-1',
      farmerId: defaultFarmer.id,
      farmerName: defaultFarmer.name,
      farmerPhone: defaultFarmer.phone,
      cropName: 'कांदा (नाशिक लाल)',
      variety: 'फुले समर्थ',
      quantityQuintals: 45,
      expectedPricePerQuintal: 2500,
      harvestDate: '2026-08-25',
      district: 'पुणे',
      village: 'उरुळी कांचन',
      imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80',
      isOrganic: false,
      status: 'available',
      createdAt: new Date().toISOString()
    };
    this.produceListings.set(defaultProduce.id, defaultProduce);

    // Seed sample crop diagnosis
    const defaultDiagnosis: CropAnalysis = {
      id: 'diag-1',
      userId: defaultFarmer.id,
      cropName: 'कांदा (Onion)',
      imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80',
      symptoms: 'पानांवर जांभळे व पिवळे लांबट चट्टे पडत आहेत आणि शेंडे सुकत आहेत.',
      diseaseName: {
        mr: 'कांद्यावरील जांभळा करपा (Purple Blotch / Stemphylium Blight)',
        hi: 'प्याज का बैंगनी धब्बा रोग (Purple Blotch)',
        en: 'Onion Purple Blotch (Alternaria porri)'
      },
      confidence: 'high',
      confidenceScore: 94,
      severity: 'moderate',
      organicTreatment: [
        {
          mr: 'ट्रायकोडर्मा व्हिरीडी ५ ग्रॅम प्रति लिटर पाण्यात मिसळून आळवणी व फवारणी करा.',
          hi: 'ट्राइकोडर्मा विरिडी 5 ग्राम/लीटर का छिड़काव करें।',
          en: 'Spray Trichoderma viride @ 5g/liter.'
        },
        {
          mr: '५% निंबोळी अर्काची फवारणी करा ज्यामुळे बुरशीचा प्रादुर्भाव रोखता येईल.',
          hi: '5% नीम के अर्क का छिड़काव करें।',
          en: 'Apply 5% Neem seed kernel extract (NSKE).'
        }
      ],
      chemicalTreatment: [
        {
          mr: 'मॅन्कोझेब ७५% WP (Mancozeb) २.५ ग्रॅम प्रति लिटर पाण्यात मिसळून फवारावे.',
          hi: 'मैंकोजेब 75% WP 2.5 ग्राम प्रति लीटर पानी में मिलाकर छिड़कें।',
          en: 'Mancozeb 75% WP @ 2.5 g/liter.'
        },
        {
          mr: 'रोग जास्त असल्यास अझॉक्सीस्ट्रॉबिन १८.२% + डिफेनोकोनाझोल ११.४% SC (Amistar Top) १ मिली प्रति लिटर पाण्यात स्टिकरसह फवारावे.',
          hi: 'अमीस्टार टॉप 1 मिली प्रति लीटर पानी में स्टीकर के साथ छिड़कें।',
          en: 'Azoxystrobin + Difenoconazole @ 1 ml/liter with sticking agent.'
        }
      ],
      dosageInstructions: {
        mr: '१५ लिटरच्या पंपासाठी: ३५ ते ४० ग्रॅम बुरशीनाशक + १० मिली स्टिकर. फवारणी नेहमी सकाळी ९ च्या आधी किंवा संध्याकाळी ४ नंतर करावी.',
        hi: '15 लीटर पंप के लिए: 35-40 ग्राम फफूंदनाशक + 10 मिली स्टीकर। सुबह या शाम छिड़कें।',
        en: 'For 15L Knapsack Pump: 35-40g fungicide + 10ml wetting agent. Spray early morning or evening.'
      },
      preventiveMeasures: [
        {
          mr: 'शेतात पाणी साचू देऊ नका, पाण्याचा निचरा योग्य ठेवा.',
          hi: 'खेत में जलभराव न होने दें।',
          en: 'Ensure proper soil drainage.'
        },
        {
          mr: 'नत्रयुक्त (युरिया) खतांचा अतिवापर टाळावा, यामुळे पाने मऊ होऊन रोगाचा प्रादुर्भाव वाढतो.',
          hi: 'यूरिया का अत्यधिक उपयोग न करें।',
          en: 'Avoid excessive urea application.'
        }
      ],
      expertWarning: {
        mr: 'रासायनिक औषध फवारताना तोंडाला मास्क लावा. काढणीच्या १५ दिवस आधी कोणतीही विषारी फवारणी करू नका.',
        hi: 'छिड़काव के समय मास्क लगाएं। कटाई से 15 दिन पूर्व छिड़काव बंद करें।',
        en: 'Wear face mask & gloves while spraying. Maintain mandatory pre-harvest interval.'
      },
      createdAt: new Date().toISOString()
    };
    this.cropAnalyses.set(defaultDiagnosis.id, defaultDiagnosis);
  }
}

export const db = new DatabaseStore();
