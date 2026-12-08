import React, { useState, useRef } from 'react';
import {
  Camera,
  Upload,
  Activity,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Volume2,
  VolumeX,
  Sparkles,
  RefreshCw,
  HelpCircle,
  Plus,
  Trash2,
  Info,
  ChevronRight,
  Layers,
  PhoneCall,
  CheckCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CropAnalysis, ImageInputPart } from '../../types';

// Maximum allowed file size per photo (15 MB)
const MAX_IMAGE_FILE_SIZE_BYTES = 15 * 1024 * 1024;
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
  'image/bmp'
];

// Helper to convert and optimize images into clean Base64 JPEG strings
const processImageFile = (file: File): Promise<{ base64: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    // Check MIME type
    const isImageMime = file.type.startsWith('image/') || ALLOWED_MIME_TYPES.some((t) => file.type.toLowerCase().includes(t));
    if (!isImageMime) {
      reject(new Error(`INVALID_MIME_TYPE: ${file.type || 'unknown'}`));
      return;
    }

    if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
      reject(new Error(`FILE_TOO_LARGE: ${(file.size / (1024 * 1024)).toFixed(1)}MB`));
      return;
    }

    const reader = new FileReader();
    reader.onerror = (err) => {
      console.error('[processImageFile] FileReader error:', err);
      reject(err);
    };

    reader.onload = () => {
      const rawDataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => {
        // Fallback to raw data url if Image decode fails
        resolve({
          base64: rawDataUrl,
          mimeType: file.type || 'image/jpeg'
        });
      };

      img.onload = () => {
        try {
          const maxDimension = 1600;
          let width = img.width;
          let height = img.height;

          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.85);
            resolve({
              base64: compressedBase64,
              mimeType: 'image/jpeg'
            });
          } else {
            resolve({
              base64: rawDataUrl,
              mimeType: file.type || 'image/jpeg'
            });
          }
        } catch (e) {
          console.warn('[processImageFile] Canvas compression fallback:', e);
          resolve({
            base64: rawDataUrl,
            mimeType: file.type || 'image/jpeg'
          });
        }
      };
      img.src = rawDataUrl;
    };

    reader.readAsDataURL(file);
  });
};

export const CropHealthView: React.FC = () => {
  const { language, t, user, speakText, stopSpeaking, isSpeaking, openVoiceAssistant, showToast } = useApp();

  const [selectedCrop, setSelectedCrop] = useState<string>('कांदा (Onion)');
  const [symptoms, setSymptoms] = useState<string>('');
  const [imagesList, setImagesList] = useState<ImageInputPart[]>([]);
  const [selectedPartType, setSelectedPartType] = useState<'leaf' | 'stem' | 'fruit' | 'whole_plant'>('leaf');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [diagnosis, setDiagnosis] = useState<CropAnalysis | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const sampleDiagnoses = [
    {
      title: 'कांदा जांभळा करपा (Purple Blotch)',
      crop: 'कांदा (Onion)',
      image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80',
      partType: 'leaf' as const,
      symptom: 'पानांवर जांभळट तपकिरी डाग पडले आहेत आणि शेंडे सुकत आहेत.'
    },
    {
      title: 'सोयाबीन पिवळा मोझॅक (Yellow Mosaic)',
      crop: 'सोयाबीन (Soybean)',
      image: 'https://images.unsplash.com/photo-1599818818588-e2ebae0239cf?w=600&auto=format&fit=crop&q=80',
      partType: 'leaf' as const,
      symptom: 'पाने पिवळी पडली असून शिरा हिरव्या दिसत आहेत.'
    },
    {
      title: 'कपाशी बोंडअळी प्रादुर्भाव (Bollworm)',
      crop: 'कपाशी (Cotton)',
      image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&auto=format&fit=crop&q=80',
      partType: 'fruit' as const,
      symptom: 'बोंडांना छिद्रे पडली आहेत आणि पाते गळत आहेत.'
    }
  ];

  const handleFiles = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;
    setErrorMessage(null);

    const newItems: ImageInputPart[] = [];
    let rejectedTypeCount = 0;
    let rejectedSizeCount = 0;

    for (const file of Array.from(files)) {
      try {
        const { base64, mimeType } = await processImageFile(file);
        if (base64) {
          newItems.push({
            imageBase64: base64,
            mimeType,
            partType: selectedPartType
          });
        }
      } catch (err: any) {
        console.warn('File rejected during crop photo upload:', file.name, err?.message);
        if (err?.message?.startsWith('INVALID_MIME_TYPE')) {
          rejectedTypeCount++;
        } else if (err?.message?.startsWith('FILE_TOO_LARGE')) {
          rejectedSizeCount++;
        }
      }
    }

    if (rejectedTypeCount > 0) {
      showToast(
        language === 'mr'
          ? `${rejectedTypeCount} फाइल अयोग्य प्रकारची (फक्त JPG, PNG, WebP चालेल) असल्याने वगळली.`
          : language === 'hi'
          ? `${rejectedTypeCount} फाइल अमान्य प्रकार (केवल JPG, PNG, WebP) होने के कारण छोड़ दी गई।`
          : `${rejectedTypeCount} file(s) skipped due to unsupported format (only JPG/PNG/WebP).`
      );
    }

    if (rejectedSizeCount > 0) {
      showToast(
        language === 'mr'
          ? `${rejectedSizeCount} फोटोचा आकार 15MB पेक्षा मोठा असल्याने वगळला.`
          : language === 'hi'
          ? `${rejectedSizeCount} फोटो 15MB से बड़ा होने के कारण छोड़ दिया गया।`
          : `${rejectedSizeCount} photo(s) exceeded 15MB limit.`
      );
    }

    if (newItems.length > 0) {
      setImagesList((prev) => [...prev, ...newItems]);
      showToast(
        language === 'mr'
          ? `${newItems.length} फोटो यशस्वीरित्या जोडले गेले.`
          : language === 'hi'
          ? `${newItems.length} फोटो सफलतापूर्वक जोड़े गए।`
          : `${newItems.length} photo(s) loaded for preview.`
      );
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await handleFiles(files);
      // Reset input value so the same file can be re-selected if needed
      e.target.value = '';
    }
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await handleFiles(e.dataTransfer.files);
    }
  };

  const removeImage = (index: number) => {
    setImagesList((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleDiagnose = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (imagesList.length === 0) {
      showToast(language === 'mr' ? 'कृपया किमान १ फोटो जोडा.' : 'Please add at least 1 image.');
      return;
    }

    stopSpeaking();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      console.log('Sending crop analysis request to /api/ai/crop-health...', {
        crop: selectedCrop,
        imagesCount: imagesList.length,
        language
      });

      const res = await fetch('/api/ai/crop-health', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          cropName: selectedCrop,
          symptoms,
          images: imagesList,
          imageBase64: imagesList[0]?.imageBase64,
          imageMimeType: imagesList[0]?.mimeType || 'image/jpeg',
          language
        })
      });

      const data = await res.json();
      if (data.success && data.diagnosis) {
        setDiagnosis(data.diagnosis);
        setErrorMessage(null);

        // Smooth scroll to diagnosis result
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);

        // Announce primary diagnosis
        const diseaseStr =
          data.diagnosis.diseaseName?.[language] ||
          data.diagnosis.diseaseName?.mr ||
          (typeof data.diagnosis.diseaseName === 'string' ? data.diagnosis.diseaseName : '');
        const sprayStr =
          data.diagnosis.dosageInstructions?.[language] ||
          data.diagnosis.dosageInstructions?.mr ||
          (typeof data.diagnosis.dosageInstructions === 'string' ? data.diagnosis.dosageInstructions : '');

        if (diseaseStr) {
          const speechStr = language === 'hi'
            ? `प्राथमिक रोग निदान: ${diseaseStr}. छिड़काव: ${sprayStr}`
            : language === 'en'
            ? `Primary diagnosis: ${diseaseStr}. Recommended treatment: ${sprayStr}`
            : `प्राथमिक रोग निदान: ${diseaseStr}. फवारणी: ${sprayStr}`;
          speakText(speechStr, language);
        }
      } else {
        const errorDetail = data.message || 'AI diagnosis failed';
        console.error('AI Crop Doctor API returned error:', errorDetail, data);
        setErrorMessage(
          language === 'mr'
            ? 'सध्या फोटोचे विश्लेषण करणे शक्य झाले नाही. कृपया पुन्हा प्रयत्न करा.'
            : language === 'hi'
            ? 'वर्तमान में फोटो का विश्लेषण संभव नहीं है। कृपया पुन: प्रयास करें।'
            : 'Unable to analyze the image right now. Please try again.'
        );
      }
    } catch (err: any) {
      console.error('AI Crop Doctor technical error:', err);
      setErrorMessage(
        language === 'mr'
          ? 'सध्या फोटोचे विश्लेषण करणे शक्य झाले नाही. कृपया पुन्हा प्रयत्न करा.'
          : language === 'hi'
          ? 'वर्तमान में फोटो का विश्लेषण संभव नहीं है। कृपया पुन: प्रयास करें।'
          : 'Unable to analyze the image right now. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = (sample: typeof sampleDiagnoses[0]) => {
    setSelectedCrop(sample.crop);
    setSymptoms(sample.symptom);
    setImagesList([
      {
        imageBase64: sample.image,
        mimeType: 'image/jpeg',
        partType: sample.partType
      }
    ]);
    setDiagnosis(null);
    setErrorMessage(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Error Alert Banner */}
      {errorMessage && (
        <div className="bg-amber-50 border border-amber-300 text-amber-950 p-4 rounded-2xl flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span className="text-sm font-bold">{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-amber-800 hover:text-amber-950 text-xs font-bold px-2 py-1 bg-amber-200/60 rounded-lg"
          >
            {t.close}
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl text-white p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold shadow">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black">{t.cropHealthTitle}</h1>
            <p className="text-emerald-200 text-xs sm:text-sm">
              {language === 'mr'
                ? 'पाने, खोड किंवा फळांचे एकाधिक फोटो जोडून अचूक प्राथमिक रोगनिदान व शास्त्रीय फवारणी सल्ला मिळवा'
                : language === 'hi'
                ? 'पत्ते, तने या फल के कई फोटो जोड़कर सटीक प्राथमिक रोग निदान और सुरक्षित छिड़काव सलाह प्राप्त करें'
                : 'Upload multi-angle crop photos for accuracy-first disease diagnosis and verified spray dosages'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Diagnostic Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Multi-Photo Upload & Details */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-4">
            
            {/* Multi-Image Upload Area */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-gray-700 uppercase">
                  १. पिकाचे फोटो जोडा (Multi-Angle Photos):
                </label>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {imagesList.length} फोटो जोडले
                </span>
              </div>

              {/* Hidden file input */}
              <input
                type="file"
                ref={fileInputRef}
                accept="image/jpeg,image/png,image/webp,image/jpg,image/*"
                multiple
                className="hidden"
                onChange={handleImageChange}
              />

              {/* Photo thumbnails grid */}
              {imagesList.length > 0 ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {imagesList.map((img, idx) => (
                      <div key={idx} className="relative rounded-2xl overflow-hidden border border-emerald-200 aspect-video bg-black group">
                        <img
                          src={img.imageBase64}
                          alt={`Uploaded crop ${idx + 1}`}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-1.5 left-1.5 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                          {img.partType === 'leaf' ? 'पान (Leaf)' : img.partType === 'stem' ? 'खोड (Stem)' : img.partType === 'fruit' ? 'फळ (Fruit)' : 'पूर्ण झाड'}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute top-1.5 right-1.5 bg-red-600/90 text-white p-1 rounded-lg opacity-90 hover:opacity-100 transition shadow"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add more button & Part Selector */}
                  <div className="flex items-center gap-2 pt-1">
                    <select
                      value={selectedPartType}
                      onChange={(e) => setSelectedPartType(e.target.value as any)}
                      className="bg-emerald-50 border border-emerald-200 text-xs font-semibold rounded-xl px-2.5 py-2 text-emerald-950 outline-none"
                    >
                      <option value="leaf">पान (Leaf)</option>
                      <option value="stem">खोड (Stem)</option>
                      <option value="fruit">फळ / बोंड (Fruit)</option>
                      <option value="whole_plant">पूर्ण झाड (Whole)</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-950 font-bold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.addMorePhotos}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed ${
                    isDragging ? 'border-emerald-600 bg-emerald-100/60' : 'border-emerald-300 hover:border-emerald-500 bg-emerald-50/40'
                  } rounded-2xl p-6 text-center cursor-pointer transition-colors space-y-2`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div className="font-bold text-sm text-emerald-950">
                    {t.takePhotoOrUpload}
                  </div>
                  <p className="text-xs text-gray-500">
                    {language === 'mr'
                      ? 'पाने, खोड व फळांचा स्वच्छ फोटो निवडा किंवा येथे ड्रॅग करा (एकाधिक फोटो जोडता येतात)'
                      : language === 'hi'
                      ? 'पत्ते, तने या फल का साफ फोटो चुनें या यहाँ खींचकर लाएँ'
                      : 'Upload or drag-and-drop clear photos of leaves, stems, or fruits'}
                  </p>
                </div>
              )}

              {/* Photo Quality Guideline */}
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200 text-[11px] text-gray-600 flex items-center gap-2">
                <Info className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>टीप: सूर्यप्रकाशात काढलेला स्पष्ट, जवळचा (Close-up) फोटो दिल्यास निदान अधिक अचूक होते.</span>
              </div>
            </div>

            {/* Crop Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                २. पिकाचे नाव (Crop Name):
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {['कांदा (Onion)', 'सोयाबीन (Soybean)', 'कपाशी / कापूस (Cotton)', 'ऊस (Sugarcane)', 'डाळिंब (Pomegranate)', 'टोमॅटो (Tomato)', 'द्राक्षे (Grapes)', 'मका (Maize)', 'तूर / हरभरा (Pulses)', 'भाजीपाला (Vegetables)'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Symptoms Description */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                ३. तुम्हाला दिसलेली लक्षणे (Observed Symptoms):
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={2}
                placeholder="उदा. पानांवर तपकिरी चट्टे आहेत, शेंडे पिवळे पडत आहेत, आतील भाग सुकतो आहे..."
                className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 text-xs font-medium text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Action button */}
            <button
              onClick={handleDiagnose}
              disabled={imagesList.length === 0 || isLoading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-base py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-700/20 transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>
                    {language === 'mr'
                      ? 'पिकाचे विश्लेषण करत आहे...'
                      : language === 'hi'
                      ? 'फसल का विश्लेषण किया जा रहा है...'
                      : 'Analyzing your crop...'}
                  </span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span>{t.diagnoseDisease}</span>
                </>
              )}
            </button>

          </div>

          {/* Sample quick presets */}
          <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm space-y-2">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              उदाहरणासाठी नमुना फोटो निवडा:
            </div>
            <div className="grid grid-cols-3 gap-2">
              {sampleDiagnoses.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLoadSample(s)}
                  className="p-2 rounded-xl border border-emerald-100 hover:bg-emerald-50 text-left transition-colors"
                >
                  <img src={s.image} alt={s.title} className="w-full h-12 object-cover rounded-lg mb-1" referrerPolicy="no-referrer" />
                  <div className="text-[10px] font-bold text-emerald-950 truncate">{s.title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Accuracy-First Diagnosis Result Card */}
        <div className="lg:col-span-7" ref={resultRef}>
          {isLoading ? (
            <div className="bg-white p-10 rounded-3xl border border-emerald-200 shadow-lg text-center space-y-4 h-full flex flex-col items-center justify-center min-h-[400px] animate-in fade-in">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin" />
                <Activity className="w-8 h-8 text-emerald-600 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-black text-xl text-emerald-950">
                  {language === 'mr'
                    ? 'पिकाचे विश्लेषण करत आहे...'
                    : language === 'hi'
                    ? 'फसल का विश्लेषण किया जा रहा है...'
                    : 'Analyzing your crop...'}
                </h3>
                <p className="text-xs text-emerald-800 font-medium max-w-md mx-auto leading-relaxed">
                  {language === 'mr'
                    ? 'कृषी AI फोटोमधील पाने, खोड, कीड व डागांचे सूक्ष्म विश्लेषण करून शास्त्रीय निदान व फवारणी प्रमाण तयार करत आहे...'
                    : language === 'hi'
                    ? 'कृषि AI फोटो में पत्ती, तना, कीट व धब्बों का सूक्ष्म विश्लेषण कर रहा है...'
                    : 'AI plant pathologist is analyzing visual symptoms to provide accurate diagnosis and verified spray dosages...'}
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>कृषी शास्त्रज्ञ प्रणाली कार्यरत</span>
              </div>
            </div>
          ) : diagnosis ? (
            <div className="bg-white p-6 rounded-3xl border border-emerald-200 shadow-lg space-y-5 animate-in fade-in zoom-in-95">
              
              {/* Mandatory Preliminary Disclaimer */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-bold">⚠️ AI प्राथमिक रोगनिदान अहवाल (Preliminary Assessment)</div>
                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    {diagnosis.preliminaryAssessmentDisclaimer?.[language] ||
                      diagnosis.preliminaryAssessmentDisclaimer?.mr ||
                      'हा AI-आधारित प्राथमिक सल्ला आहे. गंभीर नुकसान टाळण्यासाठी मोठ्या क्षेत्रावर फवारणीपूर्वी स्थानिक कृषी तज्ञांचा सल्ला घ्या.'}
                  </p>
                </div>
              </div>

              {/* Diagnosis Header with Confidence Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-1 rounded-full">
                      विश्वासार्हता: {diagnosis.confidenceScore}% ({diagnosis.confidence === 'high' ? 'उच्च' : diagnosis.confidence === 'medium' ? 'मध्यम' : 'सावधगिरी आवश्यक'})
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      diagnosis.severity === 'high' ? 'bg-red-100 text-red-700' : diagnosis.severity === 'moderate' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      तीव्रता: {diagnosis.severity}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-emerald-950 mt-1.5">
                    {diagnosis.diseaseName?.[language] || diagnosis.diseaseName?.mr}
                  </h3>
                  
                  {diagnosis.cropName && (
                    <div className="text-xs text-gray-500 font-medium mt-0.5">
                      ओळखलेले पीक: <span className="font-bold text-gray-800">{diagnosis.cropName}</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (isSpeaking) {
                      stopSpeaking();
                    } else {
                      const diseaseStr = diagnosis.diseaseName?.[language] || diagnosis.diseaseName?.mr || '';
                      const chemStr = diagnosis.chemicalTreatment?.[0]?.[language] || diagnosis.chemicalTreatment?.[0]?.mr || '';
                      const doseStr = diagnosis.dosageInstructions?.[language] || diagnosis.dosageInstructions?.mr || '';
                      const speechStr = language === 'hi'
                        ? `रोग का नाम: ${diseaseStr}. उपाय: ${chemStr}. छिड़काव की मात्रा: ${doseStr}`
                        : language === 'en'
                        ? `Disease: ${diseaseStr}. Remedy: ${chemStr}. Spray dosage: ${doseStr}`
                        : `रोगाचे नाव: ${diseaseStr}. उपाय: ${chemStr}. फवारणीचे प्रमाण: ${doseStr}`;
                      speakText(speechStr, language);
                    }
                  }}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-emerald-200"
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4 text-emerald-700" />}
                  <span>{isSpeaking ? t.stopAnswer : t.listenAudio}</span>
                </button>
              </div>

              {/* Observed Symptoms */}
              {diagnosis.observedSymptoms && (
                <div className="space-y-1.5 text-xs">
                  <div className="font-bold text-gray-700 uppercase tracking-wider">{t.symptomsObserved}:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {((diagnosis.observedSymptoms as any)[language] || (diagnosis.observedSymptoms as any).mr || []).map((sym: string, i: number) => (
                      <span key={i} className="bg-gray-100 text-gray-800 font-medium px-2.5 py-1 rounded-lg">
                        • {sym}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Immediate Step: What To Do Now */}
              {diagnosis.whatToDoNow && (
                <div className="bg-emerald-900 text-white p-4 rounded-2xl space-y-1">
                  <div className="text-[11px] font-bold uppercase text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.whatToDoNow} (तात्काळ कृती)</span>
                  </div>
                  <p className="text-xs font-medium leading-relaxed">
                    {diagnosis.whatToDoNow[language] || diagnosis.whatToDoNow.mr}
                  </p>
                </div>
              )}

              {/* Chemical Treatment with Exact Dosage */}
              <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 space-y-2">
                <h4 className="font-bold text-sm text-blue-950 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  <span>{t.chemicalTreatment}</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-800">
                  {diagnosis.chemicalTreatment?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="font-medium">{item?.[language] || item?.mr}</span>
                    </li>
                  ))}
                </ul>

                {/* Dosage */}
                <div className="mt-3 bg-white p-3 rounded-xl border border-blue-200 text-xs">
                  <div className="font-bold text-blue-900 uppercase text-[10px] tracking-wider mb-0.5">
                    💧 {t.dosageInstructions} (१५ लिटर पंपासाठी):
                  </div>
                  <div className="text-gray-900 font-bold">
                    {diagnosis.dosageInstructions?.[language] || diagnosis.dosageInstructions?.mr}
                  </div>
                </div>
              </div>

              {/* Organic Treatment */}
              <div className="bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100 space-y-2">
                <h4 className="font-bold text-sm text-emerald-950 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>{t.organicTreatment}</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-800">
                  {diagnosis.organicTreatment?.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">🌱</span>
                      <span>{item?.[language] || item?.mr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preventive Measures */}
              {diagnosis.preventiveMeasures && diagnosis.preventiveMeasures.length > 0 && (
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2">
                  <h4 className="font-bold text-xs uppercase text-gray-700 tracking-wider">
                    🛡️ {t.preventiveMeasures}
                  </h4>
                  <ul className="space-y-1 text-xs text-gray-700">
                    {diagnosis.preventiveMeasures.map((pm, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{pm?.[language] || pm?.mr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* When to contact agronomist / KVK */}
              {diagnosis.whenToContactExpert && (
                <div className="bg-rose-50 border border-rose-200 p-3.5 rounded-2xl text-xs text-rose-950 space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-rose-900">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{t.whenToContactExpert}</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    {diagnosis.whenToContactExpert[language] || diagnosis.whenToContactExpert.mr}
                  </p>
                </div>
              )}

              {/* Ask Voice AI about this diagnosis */}
              <button
                onClick={() => {
                  const dName = diagnosis.diseaseName?.[language] || diagnosis.diseaseName?.mr || '';
                  openVoiceAssistant({
                    cropName: selectedCrop,
                    initialPrompt: `माझ्या ${selectedCrop} वरील ${dName} या रोगाविषयी अधिक माहिती व फवारणी सल्ला द्या.`
                  });
                }}
                className="w-full bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>या रोगाबद्दल AI असिस्टंटशी बोलून अधिक जाणून घ्या</span>
              </button>

            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-emerald-100 shadow-sm text-center space-y-3 h-full flex flex-col items-center justify-center min-h-[350px]">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl">
                🔬
              </div>
              <h3 className="font-bold text-lg text-gray-900">
                पिकाचा फोटो जोडून अचूक निदान करा
              </h3>
              <p className="text-xs text-gray-500 max-w-sm">
                डाव्या बाजूला पाने किंवा किडीचे फोटो जोडा आणि "रोग निदान करा" बटनावर दाबा. AI तुम्हाला सेंद्रिय व रासायनिक सुरक्षित औषधांचे अचूक प्रमाण सांगेल.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
