import { Router, Request, Response } from 'express';
import { db } from '../db';
import { User, UserRole } from '../../src/types';

export const userRouter = Router();

// GET /api/users/me - Get current user profile
userRouter.get('/me', (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || 'usr-farmer-default';
  const user = db.users.get(userId) || db.users.get('usr-farmer-default');
  res.json({ success: true, user });
});

// POST /api/users/login - Quick switch or phone login
userRouter.post('/login', (req: Request, res: Response) => {
  const { phone, role = 'farmer' } = req.body;
  
  // Find matching user or role
  let user = Array.from(db.users.values()).find(u => u.role === role);
  if (!user) {
    user = db.users.get('usr-farmer-default');
  }

  res.json({ success: true, user });
});

// PUT /api/users/profile - Update profile
userRouter.put('/profile', (req: Request, res: Response) => {
  const { id = 'usr-farmer-default' } = req.body;
  const existing = db.users.get(id) || db.users.get('usr-farmer-default')!;

  const updated: User = {
    ...existing,
    ...req.body
  };

  db.users.set(updated.id, updated);
  res.json({ success: true, user: updated });
});

// GET /api/users/all - List all users (for admin)
userRouter.get('/all', (req: Request, res: Response) => {
  res.json({ success: true, users: Array.from(db.users.values()) });
});
