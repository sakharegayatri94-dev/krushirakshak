import { Router, Request, Response } from 'express';
import { db } from '../db';
import { ProduceListing, BuyOrder } from '../../src/types';

export const marketRouter = Router();

// GET /api/marketplace/mandi - Get live APMC Mandi Prices
marketRouter.get('/mandi', (req: Request, res: Response) => {
  res.json({ success: true, mandiPrices: db.mandiPrices });
});

// GET /api/marketplace/produce - List available produce from farmers
marketRouter.get('/produce', (req: Request, res: Response) => {
  const { district, crop, status = 'available' } = req.query;
  let listings = Array.from(db.produceListings.values());

  if (status) {
    listings = listings.filter(l => l.status === status);
  }
  if (district) {
    listings = listings.filter(l => l.district.includes(String(district)));
  }
  if (crop) {
    listings = listings.filter(l => l.cropName.toLowerCase().includes(String(crop).toLowerCase()));
  }

  res.json({ success: true, produceListings: listings });
});

// POST /api/marketplace/produce - Farmer posts new produce for sale
marketRouter.post('/produce', (req: Request, res: Response) => {
  try {
    const {
      farmerId = 'usr-farmer-default',
      farmerName = 'शेतकरी',
      farmerPhone = '+91 98234 56789',
      cropName,
      variety,
      quantityQuintals,
      expectedPricePerQuintal,
      harvestDate,
      district = 'पुणे',
      village = 'उरुळी कांचन',
      imageUrl,
      isOrganic = false
    } = req.body;

    if (!cropName || !quantityQuintals || !expectedPricePerQuintal) {
      return res.status(400).json({ success: false, message: 'Crop name, quantity, and price are required' });
    }

    const newListing: ProduceListing = {
      id: `prod-list-${Date.now()}`,
      farmerId,
      farmerName,
      farmerPhone,
      cropName,
      variety,
      quantityQuintals: parseFloat(quantityQuintals),
      expectedPricePerQuintal: parseFloat(expectedPricePerQuintal),
      harvestDate: harvestDate || new Date().toISOString().split('T')[0],
      district,
      village,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80',
      isOrganic: Boolean(isOrganic),
      status: 'available',
      createdAt: new Date().toISOString()
    };

    db.produceListings.set(newListing.id, newListing);
    res.json({ success: true, listing: newListing });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/marketplace/products - Buy certified seeds, fertilizers, tools
marketRouter.get('/products', (req: Request, res: Response) => {
  const { category } = req.query;
  let products = Array.from(db.buyProducts.values());
  if (category) {
    products = products.filter(p => p.category === category);
  }
  res.json({ success: true, products });
});

// POST /api/marketplace/orders - Place order for agri product
marketRouter.post('/orders', (req: Request, res: Response) => {
  try {
    const {
      userId = 'usr-farmer-default',
      productId,
      quantity = 1,
      shippingAddress = 'गाव, तालुका, जिल्हा',
      paymentMode = 'cod'
    } = req.body;

    const product = db.buyProducts.get(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const order: BuyOrder = {
      id: `order-${Date.now()}`,
      userId,
      productId,
      productTitle: product.title.mr,
      quantity: parseInt(String(quantity), 10),
      totalPrice: product.price * parseInt(String(quantity), 10),
      shippingAddress,
      paymentMode,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    db.buyOrders.set(order.id, order);
    res.json({ success: true, order });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/marketplace/orders/my - List user orders
marketRouter.get('/orders/my', (req: Request, res: Response) => {
  const userId = (req.query.userId as string) || 'usr-farmer-default';
  const orders = Array.from(db.buyOrders.values()).filter(o => o.userId === userId);
  res.json({ success: true, orders });
});
