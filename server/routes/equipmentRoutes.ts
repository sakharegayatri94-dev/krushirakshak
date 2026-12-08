import { Router, Request, Response } from 'express';
import { db } from '../db';
import { EquipmentBooking } from '../../src/types';

export const equipmentRouter = Router();

// GET /api/equipment - List farm machinery & equipment
equipmentRouter.get('/', (req: Request, res: Response) => {
  const { category, district, search } = req.query;
  let items = Array.from(db.equipment.values());

  if (category && category !== 'all') {
    items = items.filter(e => e.category === category);
  }
  if (district && district !== 'all') {
    items = items.filter(e => e.district.toLowerCase().includes(String(district).toLowerCase()));
  }
  if (search) {
    const q = String(search).toLowerCase();
    items = items.filter(e =>
      e.name.mr.toLowerCase().includes(q) ||
      e.name.hi.toLowerCase().includes(q) ||
      e.name.en.toLowerCase().includes(q) ||
      (e.description?.mr && e.description.mr.toLowerCase().includes(q)) ||
      (e.description?.hi && e.description.hi.toLowerCase().includes(q)) ||
      (e.description?.en && e.description.en.toLowerCase().includes(q)) ||
      (e.specifications && e.specifications.toLowerCase().includes(q)) ||
      e.ownerName.toLowerCase().includes(q) ||
      e.district.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, equipment: items });
});

// GET /api/equipment/:id - Get specific equipment details
equipmentRouter.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const eq = db.equipment.get(id);
  if (!eq) {
    return res.status(404).json({ success: false, message: 'Equipment not found' });
  }
  res.json({ success: true, equipment: eq });
});

// GET /api/equipment/:id/availability - Check if equipment is available for given dates
equipmentRouter.get('/:id/availability', (req: Request, res: Response) => {
  const { id } = req.params;
  const { startDate, endDate } = req.query;

  const eq = db.equipment.get(id);
  if (!eq) {
    return res.status(404).json({ success: false, message: 'Equipment not found' });
  }

  if (!startDate) {
    return res.json({ success: true, available: eq.available });
  }

  const reqStart = new Date(String(startDate)).getTime();
  const reqEnd = endDate ? new Date(String(endDate)).getTime() : reqStart;

  // Check against active bookings for this equipment
  const existingBookings = Array.from(db.equipmentBookings.values()).filter(
    b => b.equipmentId === id && (b.bookingStatus === 'confirmed' || b.bookingStatus === 'requested')
  );

  const hasConflict = existingBookings.some(b => {
    const bStart = new Date(b.startDate).getTime();
    const bEnd = b.endDate ? new Date(b.endDate).getTime() : bStart;
    return (reqStart <= bEnd && reqEnd >= bStart);
  });

  res.json({
    success: true,
    available: !hasConflict && eq.available,
    conflicts: hasConflict ? existingBookings : []
  });
});

// Helper for booking logic
function processBooking(req: Request, res: Response, targetEquipmentId?: string) {
  try {
    const {
      userId = 'usr-farmer-default',
      farmerName = 'ज्ञानेश्वर पाटील',
      farmerPhone = '+91 98234 56789',
      equipmentId = targetEquipmentId,
      startDate,
      endDate,
      durationHoursOrDays,
      rentalType = 'hours', // 'hours' or 'days'
      hoursCount = 4,
      daysCount = 1,
      withDriver = true,
      district = 'पुणे',
      village = 'उरुळी कांचन'
    } = req.body;

    const actualEqId = targetEquipmentId || equipmentId;
    const eq = db.equipment.get(actualEqId);
    if (!eq) {
      return res.status(404).json({ success: false, message: 'Equipment not found' });
    }

    const start = startDate || new Date().toISOString().split('T')[0];
    const end = endDate || start;

    // Check double booking
    const reqStart = new Date(start).getTime();
    const reqEnd = new Date(end).getTime();

    const existingBookings = Array.from(db.equipmentBookings.values()).filter(
      b => b.equipmentId === actualEqId && (b.bookingStatus === 'confirmed' || b.bookingStatus === 'requested')
    );

    const hasConflict = existingBookings.some(b => {
      const bStart = new Date(b.startDate).getTime();
      const bEnd = b.endDate ? new Date(b.endDate).getTime() : bStart;
      return (reqStart <= bEnd && reqEnd >= bStart);
    });

    if (hasConflict) {
      return res.status(409).json({
        success: false,
        message: 'या तारखेला हे अवजार आधीच बुक आहे. कृपया दुसरी तारीख निवडा.'
      });
    }

    // Calculate total cost
    let estimatedCost = 0;
    if (rentalType === 'days' || daysCount > 1) {
      const days = daysCount || Math.max(1, Math.ceil((reqEnd - reqStart) / (1000 * 60 * 60 * 24)) + 1);
      estimatedCost = (eq.ratePerDay || (eq.ratePerHour || 500) * 8) * days;
    } else {
      const hours = Number(hoursCount) || 4;
      estimatedCost = (eq.ratePerHour || 500) * hours;
    }

    const booking: EquipmentBooking = {
      id: `book-${Date.now()}`,
      userId,
      farmerName,
      farmerPhone,
      equipmentId: actualEqId,
      equipmentName: eq.name.mr,
      startDate: start,
      endDate: end,
      durationHoursOrDays: durationHoursOrDays || (rentalType === 'days' ? `${daysCount} दिवस` : `${hoursCount} तास`),
      totalEstimatedCost: estimatedCost,
      bookingStatus: 'confirmed',
      district: district || eq.district,
      village: village || eq.village,
      createdAt: new Date().toISOString()
    };

    db.equipmentBookings.set(booking.id, booking);
    res.json({ success: true, booking, message: 'बुकिंग यशस्वीरित्या नोंदवले गेले!' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// POST /api/equipment/book - Generic booking
equipmentRouter.post('/book', (req: Request, res: Response) => {
  processBooking(req, res);
});

// POST /api/equipment/:id/book - Specific equipment booking
equipmentRouter.post('/:id/book', (req: Request, res: Response) => {
  processBooking(req, res, req.params.id);
});

// GET /api/equipment/bookings/my - Get current user bookings
equipmentRouter.get('/bookings/my', (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || 'usr-farmer-default';
  const myBookings = Array.from(db.equipmentBookings.values()).filter(b => b.userId === userId);
  res.json({ success: true, bookings: myBookings });
});

// GET /api/bookings - Global bookings list / alias
equipmentRouter.get('/bookings', (req: Request, res: Response) => {
  const userId = req.query.userId as string;
  let list = Array.from(db.equipmentBookings.values());
  if (userId) {
    list = list.filter(b => b.userId === userId);
  }
  res.json({ success: true, bookings: list });
});

// GET /api/bookings/:id - Single booking
equipmentRouter.get('/bookings/:id', (req: Request, res: Response) => {
  const booking = db.equipmentBookings.get(req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  res.json({ success: true, booking });
});

// PATCH /api/bookings/:id/cancel - Cancel booking
equipmentRouter.patch('/bookings/:id/cancel', (req: Request, res: Response) => {
  const booking = db.equipmentBookings.get(req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  booking.bookingStatus = 'cancelled';
  db.equipmentBookings.set(booking.id, booking);
  res.json({ success: true, booking, message: 'Booking cancelled successfully' });
});
