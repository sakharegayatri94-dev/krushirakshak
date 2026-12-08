export type Language = 'mr' | 'hi' | 'en';

export type UserRole = 'farmer' | 'expert' | 'buyer' | 'admin';

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  password?: string;
  location?: string;
  role: UserRole;
  state: string;
  district: string;
  taluka?: string;
  village?: string;
  landSizeAcres: number;
  primaryCrops: string[];
  farmerCategory: 'marginal' | 'small' | 'medium' | 'large' | 'women_farmer' | 'general';
  aadhaarLinked?: boolean;
  avatarUrl?: string;
  preferredLanguage?: Language;
}

export interface WeatherData {
  district: string;
  state: string;
  temperature?: number;
  temperatureC?: number;
  condition: string;
  conditionIcon: string;
  humidity?: number;
  humidityPercentage?: number;
  rainfallProbability?: number;
  rainfallChancePercentage?: number;
  windSpeedKm: number;
  forecast: {
    day: string;
    temp: number;
    condition: string;
    rainChance: number;
  }[];
  agriculturalAdvisory?: {
    mr: string;
    hi: string;
    en: string;
  };
  advisory?: {
    mr: string;
    hi: string;
    en: string;
  };
}

export interface MandiPrice {
  id?: string;
  crop?: string;
  commodity?: { mr: string; hi: string; en: string };
  cropMarathi?: string;
  cropHindi?: string;
  variety?: string;
  market?: string;
  marketName?: { mr: string; hi: string; en: string };
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  modalPrice?: number;
  minPricePerQuintal?: number;
  maxPricePerQuintal?: number;
  modalPricePerQuintal?: number;
  arrivalQuantityQuintals?: number;
  unit?: string;
  trend: 'up' | 'down' | 'stable';
  lastUpdated?: string;
  date?: string;
}

export interface SchemeDocument {
  id: string;
  name: { mr: string; hi: string; en: string };
  isRequired: boolean;
  whereToGet: { mr: string; hi: string; en: string };
  sampleOrFormat?: string;
}

export interface SchemeStep {
  stepNumber: number;
  title: { mr: string; hi: string; en: string };
  whatToDo?: { mr: string; hi: string; en: string };
  actionDescription?: { mr: string; hi: string; en: string };
  requiredInfo?: any;
  requiredDocumentNames?: string[];
  documentsRequired?: any;
  whereToGetDocuments?: any;
  whereToFindInfo?: { mr: string; hi: string; en: string };
  exampleInput?: { mr: string; hi: string; en: string };
  exampleValues?: { mr: string; hi: string; en: string };
  commonMistakes?: { mr: string; hi: string; en: string };
  commonMistakesToAvoid?: any;
  afterCompletion?: { mr: string; hi: string; en: string };
}

export type FormStepGuide = SchemeStep;

export interface EligibilityCheckResult {
  schemeId: string;
  schemeName: { mr: string; hi: string; en: string };
  department: { mr: string; hi: string; en: string };
  subsidyAmount: string;
  status: 'eligible' | 'possibly_eligible' | 'not_eligible';
  reasons: { mr: string; hi: string; en: string };
}

export interface GovernmentScheme {
  id: string;
  name: { mr: string; hi: string; en: string };
  department: { mr: string; hi: string; en: string };
  level: 'central' | 'maharashtra' | 'state';
  shortDescription: { mr: string; hi: string; en: string };
  longDescription: { mr: string; hi: string; en: string };
  whoCanApply: { mr: string; hi: string; en: string };
  eligibilityCriteria: {
    maxLandAcres?: number;
    minLandAcres?: number;
    farmerCategories: string[];
    applicableCrops: string[];
    districts: string[];
    irrigationRequired?: boolean;
    womenOnly?: boolean;
    ageMin?: number;
    ageMax?: number;
    otherCriteria: { mr: string; hi: string; en: string }[];
  };
  eligibilityRules?: any;
  requiredDocuments: SchemeDocument[];
  benefits: { mr: string; hi: string; en: string } | string;
  subsidyAmountOrPercentage: string;
  subsidyHighlight?: { mr: string; hi: string; en: string };
  applicationDeadline: string;
  applicationStatus: 'active' | 'upcoming' | 'closed';
  officialSourceUrl: string;
  officialPortalUrl?: string;
  officialPortalName: string;
  verificationStatus: 'verified' | 'verification_required';
  lastUpdatedDate: string;
  categories: string[];
  steps: SchemeStep[];
  stepByStepGuide?: SchemeStep[];
  officialHelpline?: string;
}

export interface SchemeApplication {
  id: string;
  userId: string;
  schemeId: string;
  schemeName: string;
  applicationNumber?: string;
  registrationNumber?: string;
  status: 'draft' | 'in_progress' | 'submitted_on_portal' | 'approved' | 'under_review' | 'rejected';
  currentStep: number;
  savedStepData: Record<string, any>;
  submissionDate?: string;
  portalUsed: string;
  trackingNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImageInputPart {
  imageBase64: string;
  mimeType?: string;
  partType?: 'leaf' | 'stem' | 'fruit' | 'root' | 'whole_plant' | string;
}

export interface FollowUpQuestion {
  id: string;
  question: { mr: string; hi: string; en: string };
  placeholder: { mr: string; hi: string; en: string };
}

export interface CropAnalysis {
  id: string;
  userId: string;
  cropName: string;
  cropNameConfidence?: 'high' | 'medium' | 'low';
  cropNameConfidencePercent?: number;
  imageUrls?: string[];
  imageUrl?: string;
  symptoms: string;
  observedSymptoms?: { mr: string[]; hi: string[]; en: string[] };
  possibleCause?: { mr: string; hi: string; en: string };
  diseaseName: { mr: string; hi: string; en: string };
  confidence: 'high' | 'medium' | 'low';
  confidenceScore: number;
  confidenceExplanation?: { mr: string; hi: string; en: string };
  severity: 'low' | 'moderate' | 'high' | 'critical';
  whatToDoNow?: { mr: string[]; hi: string[]; en: string[] };
  organicTreatment: { mr: string; hi: string; en: string }[];
  chemicalTreatment: { mr: string; hi: string; en: string }[];
  dosageInstructions: { mr: string; hi: string; en: string };
  preventiveMeasures: { mr: string; hi: string; en: string }[];
  expertWarning: { mr: string; hi: string; en: string };
  whenToContactExpert?: { mr: string; hi: string; en: string };
  isImageQualitySufficient?: boolean;
  imageQualityNote?: { mr: string; hi: string; en: string };
  followUpQuestions?: FollowUpQuestion[];
  preliminaryAssessmentDisclaimer?: { mr: string; hi: string; en: string };
  createdAt: string;
}

export interface FertilizerAnalysis {
  id: string;
  userId: string;
  productName: string;
  brand?: string;
  manufacturer?: string;
  category?: string;
  imageUrl?: string;
  npkRatio?: string;
  activeIngredients?: string;
  type: 'fertilizer' | 'pesticide' | 'bio_fertilizer' | 'growth_promoter' | 'fungicide' | 'insecticide' | 'water_soluble_fertilizer' | 'micronutrient';
  purpose: { mr: string; hi: string; en: string };
  howItWorks?: { mr: string; hi: string; en: string };
  mainBenefits?: { mr: string[]; hi: string[]; en: string[] };
  possibleLimitations?: { mr: string[]; hi: string[]; en: string[] };
  generalUsageInfo?: { mr: string; hi: string; en: string };
  suitableCrops: string[];
  recommendedDosage: { mr: string; hi: string; en: string };
  applicationMethod: { mr: string; hi: string; en: string };
  safetyPrecautions: { mr: string; hi: string; en: string }[];
  storageInstructions?: { mr: string; hi: string; en: string };
  incompatibleMixings: { mr: string; hi: string; en: string }[];
  verifiedOfficialLabel: boolean;
  verificationSource?: string;
  labelReadable?: boolean;
  unverifiedWarning?: { mr: string; hi: string; en: string };
  createdAt: string;
}

export interface CombinedCropFertilizerAnalysis {
  id: string;
  userId: string;
  cropPhotoUrl?: string;
  fertilizerPhotoUrl?: string;
  cropName: string;
  productName: string;
  compatibilityAssessment: 'safe_recommended' | 'caution_conditional' | 'unsafe_incompatible';
  detailedAdvice: { mr: string; hi: string; en: string };
  dosageForCrop: { mr: string; hi: string; en: string };
  timingAndMethod: { mr: string; hi: string; en: string };
  phytotoxicityWarning?: { mr: string; hi: string; en: string };
  alternativeRecommendation?: { mr: string; hi: string; en: string };
  createdAt: string;
}

export interface ProduceListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  cropName: string;
  variety?: string;
  quantityQuintals: number;
  expectedPricePerQuintal: number;
  harvestDate: string;
  district: string;
  village: string;
  imageUrl?: string;
  isOrganic?: boolean;
  status: 'available' | 'sold' | 'reserved';
  createdAt: string;
}

export interface BuyProduct {
  id: string;
  title: { mr: string; hi: string; en: string };
  category:
    | 'drip_irrigation'
    | 'sprinkler'
    | 'farm_tools'
    | 'spraying_equipment'
    | 'irrigation_equipment'
    | 'seeds'
    | 'fertilizer'
    | 'crop_protection'
    | 'organic_pesticide'
    | 'tools'
    | 'irrigation'
    | string;
  brand: string;
  price: number;
  originalPrice?: number;
  unit: string;
  imageUrl: string;
  inStock: boolean;
  rating: number;
  govtCertified: boolean;
  description: { mr: string; hi: string; en: string };
}

export interface BuyOrder {
  id: string;
  userId: string;
  productId: string;
  productTitle: string;
  quantity: number;
  totalPrice: number;
  shippingAddress: string;
  paymentMode: 'cod' | 'online' | 'upi' | 'kcc';
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface Equipment {
  id: string;
  name: { mr: string; hi: string; en: string };
  category: 'tractor' | 'harvester' | 'sprayer' | 'rotavator' | 'tiller' | 'drone_spray' | 'drone' | 'machinery' | string;
  description?: { mr: string; hi: string; en: string };
  ownerName: string;
  ownerPhone: string;
  district: string;
  village?: string;
  availableVillages?: string[];
  ratePerHour?: number;
  ratePerDay?: number;
  includesDriver: boolean;
  available: boolean;
  imageUrl: string;
  specifications?: string;
}

export interface EquipmentBooking {
  id: string;
  userId: string;
  farmerName: string;
  farmerPhone: string;
  equipmentId: string;
  equipmentName?: string;
  startDate: string;
  endDate?: string;
  durationHoursOrDays: string;
  totalEstimatedCost?: number;
  bookingStatus?: 'requested' | 'confirmed' | 'completed' | 'cancelled';
  status?: string;
  district?: string;
  village?: string;
  createdAt?: string;
}

export interface SoilLab {
  id: string;
  name: string;
  district: string;
  address: string;
  contactNumber?: string;
  phone?: string;
  govtRecognized?: boolean;
  isGovernmentApproved?: boolean;
  testFee?: number;
  turnaroundDays?: number;
  reportDeliveryDays?: string;
}

export interface SoilTestRequest {
  id: string;
  userId: string;
  farmerName: string;
  farmerPhone: string;
  district: string;
  village: string;
  landSurveyNo?: string;
  labId?: string;
  labName?: string;
  status: 'sample_pickup_requested' | 'sample_collected' | 'testing' | 'report_ready';
  reportUrl?: string;
  npkResults?: {
    nitrogenKgPerHa: number;
    phosphorusKgPerHa: number;
    potassiumKgPerHa: number;
    phLevel: number;
    organicCarbonPercent: number;
    overallHealth: 'poor' | 'medium' | 'good' | 'optimal';
    recommendedCrops: string[];
    fertilizerRecommendation: { mr: string; hi: string; en: string };
  };
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: { mr: string; hi: string; en: string };
  message: { mr: string; hi: string; en: string };
  type: 'scheme_deadline' | 'weather_warning' | 'market_price' | 'application_update' | 'pest_alert';
  linkTab?: string;
  date: string;
  read?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  language?: Language;
  imageUrl?: string;
  audioUrl?: string;
  audioBase64?: string;
  suggestedActions?: { label: string; action: string; payload?: any }[];
  timestamp: string;
}

export type ExpertSpecialization =
  | 'crop_protection'
  | 'soil_nutrition'
  | 'horticulture'
  | 'organic_farming'
  | 'irrigation_fertigation'
  | 'sugarcane_cash_crops'
  | 'greenhouse_polyhouse'
  | 'plant_pathology'
  | 'dairy_animal_husbandry'
  | 'agri_machinery';

export interface AgricultureExpert {
  id: string;
  name: string;
  title: { mr: string; hi: string; en: string };
  specializations: string[];
  district: string;
  taluka?: string;
  state: string;
  languages: Language[];
  experienceYears: number;
  qualification: { mr: string; hi: string; en: string };
  institutionOrKVK: { mr: string; hi: string; en: string };
  rating: number;
  totalReviews: number;
  totalConsultations: number;
  verifiedGovtOrKVK: boolean;
  avatarUrl: string;
  phone: string;
  email?: string;
  availableFor: ('text' | 'voice' | 'field_visit')[];
  availabilityStatus: 'available' | 'busy' | 'offline';
  bio: { mr: string; hi: string; en: string };
  consultationFee: number; // 0 for Free Govt/KVK
  badges: string[];
}

export interface ConsultationPrescription {
  diagnosis: { mr: string; hi: string; en: string };
  recommendedSpraysOrInputs: string[];
  dosageInstructions: { mr: string; hi: string; en: string };
  precautions: { mr: string; hi: string; en: string };
  followUpDays?: number;
}

export interface ConsultationMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'farmer' | 'expert' | 'system';
  text: string;
  audioUrl?: string;
  audioDurationSeconds?: number;
  imageUrl?: string;
  prescription?: ConsultationPrescription;
  timestamp: string;
}

export interface ConsultationRequest {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  farmerDistrict: string;
  farmerVillage?: string;
  expertId: string;
  expertName: string;
  cropName: string;
  subject: string;
  issueCategory: string;
  initialQuery: string;
  initialAudioUrl?: string;
  initialImageUrl?: string;
  urgency: 'normal' | 'high' | 'urgent';
  language: Language;
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  messages: ConsultationMessage[];
  rating?: {
    score: number;
    feedback: string;
    tags: string[];
    ratedAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ExpertReview {
  id: string;
  expertId: string;
  farmerName: string;
  farmerDistrict: string;
  rating: number;
  comment: string;
  tags: string[];
  date: string;
}
