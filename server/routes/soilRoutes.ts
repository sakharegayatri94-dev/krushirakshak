import { Router, Request, Response } from 'express';
import { db } from '../db';
import { SoilTestRequest } from '../../src/types';

export const soilRouter = Router();

// GET /api/soil/labs - List certified soil testing laboratories
soilRouter.get('/labs', (req: Request, res: Response) => {
  const { district } = req.query;
  let labs = Array.from(db.soilLabs.values());
  if (district) {
    labs = labs.filter(l => l.district.includes(String(district)));
  }
  res.json({ success: true, labs });
});

// POST /api/soil/requests - Request soil sample pickup
soilRouter.post('/requests', (req: Request, res: Response) => {
  try {
    const {
      userId = 'usr-farmer-default',
      farmerName = 'शेतकरी',
      farmerPhone = '+91 98234 56789',
      district = 'पुणे',
      village = 'उरुळी कांचन',
      landSurveyNo = '१०८/२',
      labId
    } = req.body;

    const lab = labId ? db.soilLabs.get(labId) : Array.from(db.soilLabs.values())[0];

    const testReq: SoilTestRequest = {
      id: `soil-${Date.now()}`,
      userId,
      farmerName,
      farmerPhone,
      district,
      village,
      landSurveyNo,
      labId: lab?.id,
      labName: lab?.name || 'शासकीय विभागीय माती परीक्षण प्रयोगशाळा',
      status: 'sample_pickup_requested',
      createdAt: new Date().toISOString()
    };

    db.soilTestRequests.set(testReq.id, testReq);
    res.json({ success: true, soilRequest: testReq });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/soil/requests/my - List user's soil tests
soilRouter.get('/requests/my', (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || 'usr-farmer-default';
  const requests = Array.from(db.soilTestRequests.values()).filter(r => r.userId === userId);
  res.json({ success: true, requests });
});
