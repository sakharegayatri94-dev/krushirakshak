import { Router, Request, Response } from 'express';
import { db } from '../db';
import { SchemeApplication, GovernmentScheme } from '../../src/types';

export const schemeRouter = Router();

// GET /api/schemes - List schemes with multi-criteria filters
schemeRouter.get('/', (req: Request, res: Response) => {
  try {
    const {
      crop,
      farmerCategory,
      district,
      landSize,
      irrigation,
      womenOnly,
      search,
      status
    } = req.query;

    let schemes = Array.from(db.schemes.values());

    if (search) {
      const searchStr = String(search).toLowerCase();
      schemes = schemes.filter(s =>
        s.name.mr.toLowerCase().includes(searchStr) ||
        s.name.en.toLowerCase().includes(searchStr) ||
        s.name.hi.toLowerCase().includes(searchStr) ||
        s.shortDescription.mr.toLowerCase().includes(searchStr) ||
        s.department.mr.toLowerCase().includes(searchStr)
      );
    }

    if (crop) {
      const cropStr = String(crop).toLowerCase();
      schemes = schemes.filter(s =>
        s.eligibilityCriteria.applicableCrops.some(c => c.toLowerCase().includes(cropStr) || c.includes('All') || c.includes('सर्व'))
      );
    }

    if (farmerCategory) {
      const cat = String(farmerCategory);
      schemes = schemes.filter(s =>
        s.eligibilityCriteria.farmerCategories.includes(cat) || s.eligibilityCriteria.farmerCategories.includes('general')
      );
    }

    if (district) {
      const dist = String(district);
      schemes = schemes.filter(s =>
        s.eligibilityCriteria.districts.some(d => d.includes(dist) || d.includes('All') || d.includes('सर्व'))
      );
    }

    if (landSize) {
      const acres = parseFloat(String(landSize));
      if (!isNaN(acres)) {
        schemes = schemes.filter(s => {
          if (s.eligibilityCriteria.maxLandAcres && acres > s.eligibilityCriteria.maxLandAcres) return false;
          if (s.eligibilityCriteria.minLandAcres && acres < s.eligibilityCriteria.minLandAcres) return false;
          return true;
        });
      }
    }

    if (womenOnly === 'true') {
      schemes = schemes.filter(s => s.eligibilityCriteria.womenOnly || s.eligibilityCriteria.farmerCategories.includes('women_farmer'));
    }

    if (status) {
      schemes = schemes.filter(s => s.applicationStatus === status);
    }

    res.json({ success: true, count: schemes.length, schemes });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/schemes/:id - Get scheme details by ID
schemeRouter.get('/:id', (req: Request, res: Response) => {
  const scheme = db.schemes.get(req.params.id);
  if (!scheme) {
    return res.status(404).json({ success: false, message: 'Scheme not found' });
  }
  res.json({ success: true, scheme });
});

// POST /api/schemes/eligibility-check - Evaluate eligibility with clear reasoning
schemeRouter.post('/eligibility-check', (req: Request, res: Response) => {
  try {
    const {
      state,
      district,
      age,
      landOwnership,
      landSizeAcres,
      crops,
      farmerCategory,
      irrigationAvailable,
      previousBenefits
    } = req.body;

    const parsedLand = parseFloat(landSizeAcres) || 0;
    const allSchemes = Array.from(db.schemes.values());

    const results = allSchemes.map(scheme => {
      let isEligible = true;
      const reasonsMr: string[] = [];
      const reasonsHi: string[] = [];
      const reasonsEn: string[] = [];

      // Land size check
      if (scheme.eligibilityCriteria.maxLandAcres && parsedLand > scheme.eligibilityCriteria.maxLandAcres) {
        isEligible = false;
        reasonsMr.push(`तुमची जमीन (${parsedLand} एकर) या योजनेच्या कमाल मर्यादेपेक्षा (${scheme.eligibilityCriteria.maxLandAcres} एकर) जास्त आहे.`);
        reasonsEn.push(`Land size exceeds scheme maximum limit of ${scheme.eligibilityCriteria.maxLandAcres} acres.`);
      }

      if (scheme.eligibilityCriteria.minLandAcres && parsedLand < scheme.eligibilityCriteria.minLandAcres) {
        isEligible = false;
        reasonsMr.push(`या योजनेसाठी किमान ${scheme.eligibilityCriteria.minLandAcres} एकर जमीन असणे आवश्यक आहे.`);
        reasonsEn.push(`Minimum ${scheme.eligibilityCriteria.minLandAcres} acres required.`);
      }

      // Land ownership
      if (landOwnership === 'none' && scheme.id !== 'scheme-pmfby-1rupee') {
        isEligible = false;
        reasonsMr.push('या योजनेसाठी ७/१२ वर शेतजमीन नोंद असणे बंधनकारक आहे.');
        reasonsEn.push('Land title extract (7/12) is mandatory.');
      }

      // Irrigation
      if (scheme.eligibilityCriteria.irrigationRequired && !irrigationAvailable && scheme.id === 'scheme-mahadbt-drip') {
        reasonsMr.push('ठिबक अनुदानासाठी शेतात विहीर/बोअरवेल/कॅनॉल पाणी स्त्रोत पुरावा आवश्यक आहे.');
        reasonsEn.push('Water source proof is needed for micro-irrigation.');
      }

      // District check for PoCRA
      if (scheme.id === 'scheme-pocra-nanaji-deshmukh') {
        const isPocraDist = district && scheme.eligibilityCriteria.districts.some(d => d.includes(district));
        if (!isPocraDist) {
          isEligible = false;
          reasonsMr.push('हा प्रकल्प केवळ विदर्भ व मराठवाड्यातील दुष्काळी निवडक ५,००० गावांमध्ये लागू आहे.');
          reasonsEn.push('PoCRA is active only in notified drought-prone villages of Vidarbha & Marathwada.');
        }
      }

      if (isEligible && reasonsMr.length === 0) {
        reasonsMr.push('तुम्ही या योजनेच्या सर्व प्राथमिक निकषांची पूर्तता करता (पात्र). आवश्यक कागदपत्रांची पूर्तता करून अर्ज करा.');
        reasonsHi.push('आप इस योजना के सभी प्राथमिक मानदंडों को पूरा करते हैं (पात्र)।');
        reasonsEn.push('You fulfill all primary criteria (Eligible). Apply with valid documents.');
      }

      const status = isEligible
        ? 'eligible'
        : reasonsMr.length === 1 && reasonsMr[0].includes('कागदपत्र')
        ? 'possibly_eligible'
        : 'not_eligible';

      return {
        schemeId: scheme.id,
        schemeName: scheme.name,
        department: scheme.department,
        subsidyAmount: scheme.subsidyAmountOrPercentage,
        status,
        reasons: {
          mr: reasonsMr.join(' '),
          hi: reasonsHi.join(' ') || reasonsMr.join(' '),
          en: reasonsEn.join(' ')
        }
      };
    });

    res.json({ success: true, results });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/schemes/applications/my - Get applications of logged-in user
schemeRouter.get('/applications/my', (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || 'usr-farmer-default';
  const myApps = Array.from(db.applications.values()).filter(a => a.userId === userId);
  res.json({ success: true, applications: myApps });
});

// POST /api/schemes/applications - Create or save scheme application progress
schemeRouter.post('/applications', (req: Request, res: Response) => {
  try {
    const {
      userId = 'usr-farmer-default',
      schemeId,
      schemeName,
      applicationNumber,
      registrationNumber,
      status = 'in_progress',
      currentStep = 1,
      savedStepData = {},
      portalUsed,
      trackingNotes
    } = req.body;

    const newApp: SchemeApplication = {
      id: `app-${Date.now()}`,
      userId,
      schemeId,
      schemeName: schemeName || 'Government Scheme',
      applicationNumber,
      registrationNumber,
      status,
      currentStep,
      savedStepData,
      submissionDate: status === 'submitted_on_portal' ? new Date().toISOString().split('T')[0] : undefined,
      portalUsed: portalUsed || 'https://mahadbt.maharashtra.gov.in',
      trackingNotes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.applications.set(newApp.id, newApp);
    res.json({ success: true, application: newApp });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/schemes/applications/:id - Update application step/details
schemeRouter.put('/applications/:id', (req: Request, res: Response) => {
  const app = db.applications.get(req.params.id);
  if (!app) {
    return res.status(404).json({ success: false, message: 'Application not found' });
  }

  const updated: SchemeApplication = {
    ...app,
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  db.applications.set(app.id, updated);
  res.json({ success: true, application: updated });
});
