import { Router, Request, Response } from 'express';
import { db } from '../db';

export const weatherRouter = Router();

// GET /api/weather - Get weather forecast & agricultural advisory
weatherRouter.get('/', (req: Request, res: Response) => {
  const { district } = req.query;
  
  if (district) {
    // Return district-specific advisory
    const customWeather = {
      ...db.weather,
      district: `${district} / Maharashtra`
    };
    return res.json({ success: true, weather: customWeather });
  }

  res.json({ success: true, weather: db.weather });
});

// GET /api/notifications - Get agricultural alerts & notifications
weatherRouter.get('/notifications', (req: Request, res: Response) => {
  const notifs = Array.from(db.notifications.values());
  res.json({ success: true, notifications: notifs });
});
