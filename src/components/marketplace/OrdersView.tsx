import React, { useState, useEffect } from 'react';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  ChevronRight,
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BuyOrder } from '../../types';

export const OrdersView: React.FC = () => {
  const { user, setActiveTab, showToast, language } = useApp();

  const [orders, setOrders] = useState<BuyOrder[]>([
    {
      id: 'ORD-894210',
      userId: user.id,
      productId: 'prod-urea-neem',
      productTitle: 'इफको नीम कोटेड युरिया (४५ किलो) (x२), कॉपर ऑक्सिक्लोराईड ५०% WP (x१)',
      quantity: 3,
      totalPrice: 1140,
      shippingAddress: 'शेताचा गट नं. ४२, उरुळी कांचन, हवेली, पुणे',
      paymentMode: 'cod',
      status: 'confirmed',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
    },
    {
      id: 'ORD-762194',
      userId: user.id,
      productId: 'prod-coragen',
      productTitle: 'कोराजेन कीटकनाशक (१५० मिली) (x१)',
      quantity: 1,
      totalPrice: 1750,
      shippingAddress: 'शेताचा गट नं. ४२, उरुळी कांचन, हवेली, पुणे',
      paymentMode: 'upi',
      status: 'delivered',
      createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
    }
  ]);

  const [selectedOrder, setSelectedOrder] = useState<BuyOrder | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('krushi_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setOrders(prev => {
            // merge without duplicates
            const ids = new Set(parsed.map((p: any) => p.id));
            const filtered = prev.filter(o => !ids.has(o.id));
            return [...parsed, ...filtered];
          });
        }
      }
    } catch (e) {}
  }, []);

  const steps = [
    { key: 'placed', label: 'ऑर्डर स्वीकारली (Order Placed)', desc: 'तुमची नोंदणी यशस्वी' },
    { key: 'confirmed', label: 'पुष्टी केली (Confirmed)', desc: 'विक्रेत्याने ऑर्डर तपासली' },
    { key: 'packed', label: 'पॅकिंग पूर्ण (Packed)', desc: 'डिलिव्हरीसाठी तयार' },
    { key: 'out_for_delivery', label: 'रस्त्यात आहे (Out for Delivery)', desc: 'डिलिव्हरी प्रतिनिधी निघत आहे' },
    { key: 'delivered', label: 'शेतकऱ्याला मिळाली (Delivered)', desc: 'यशस्वीरित्या वितरीत' }
  ];

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'pending': return 0;
      case 'confirmed': return 1;
      case 'packed': return 2;
      case 'shipped': return 3;
      case 'out_for_delivery': return 3;
      case 'delivered': return 4;
      default: return 1;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      
      {/* Header */}
      <div className="bg-[#1B5E20] text-white rounded-3xl p-6 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-amber-300">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black">माझ्या ऑर्डर्स (My Orders)</h1>
            <p className="text-xs text-emerald-100">खते, बियाणे व औषधांची सद्यस्थिती व ट्रॅकिंग</p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('marketplace')}
          className="bg-white hover:bg-gray-100 text-[#1B5E20] font-bold text-xs px-4 py-2.5 rounded-2xl shadow transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>नवीन खरेदी करा</span>
        </button>
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center shadow-xs border border-gray-200">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#1B5E20] flex items-center justify-center mx-auto mb-3">
            <Package className="w-8 h-8" />
          </div>
          <h2 className="text-base font-bold text-gray-800">कोणतीही ऑर्डर सापडली नाही</h2>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            तुम्ही अद्याप कोणतीही वस्तू खरेदी केलेली नाही. खते किंवा कीटकनाशके मागवण्यासाठी खालील बटनावर क्लिक करा.
          </p>
          <button
            onClick={() => setActiveTab('marketplace')}
            className="mt-4 bg-[#1B5E20] text-white font-bold text-xs px-5 py-2.5 rounded-2xl shadow"
          >
            कृषी दुकानात जा
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const currentStepIdx = getStepIndex(order.status);
            return (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-200 hover:border-emerald-300 transition-all space-y-4"
              >
                {/* Order Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-gray-900">{order.id}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('mr-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  <span
                    className={`text-xs font-black px-3 py-1 rounded-full ${
                      order.status === 'delivered'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900 animate-pulse'
                    }`}
                  >
                    {order.status === 'delivered' ? '✅ वितरीत झाले (Delivered)' : '🚚 मार्गस्थ (In Transit)'}
                  </span>
                </div>

                {/* Product Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-gray-900 leading-snug">{order.productTitle}</h3>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <span>पेमेंट: <strong className="text-gray-700 uppercase">{order.paymentMode}</strong></span>
                      <span>•</span>
                      <span>पत्ता: {order.shippingAddress}</span>
                    </div>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <div className="text-[11px] text-gray-500">एकूण रक्कम</div>
                    <div className="text-lg font-black text-[#1B5E20]">₹{order.totalPrice}</div>
                  </div>
                </div>

                {/* Tracking Progress Timeline */}
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3">
                  <div className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#1B5E20]" />
                    <span>डिलिव्हरी प्रगती (Live Tracking)</span>
                  </div>

                  <div className="relative">
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-gray-200">
                      <div
                        style={{ width: `${((currentStepIdx + 1) / steps.length) * 100}%` }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#1B5E20] transition-all duration-500"
                      ></div>
                    </div>

                    <div className="grid grid-cols-5 gap-1 text-center">
                      {steps.map((step, idx) => (
                        <div key={step.key} className="space-y-1">
                          <div
                            className={`w-6 h-6 rounded-full mx-auto flex items-center justify-center text-[10px] font-bold ${
                              idx <= currentStepIdx
                                ? 'bg-[#1B5E20] text-white shadow-xs'
                                : 'bg-gray-200 text-gray-500'
                            }`}
                          >
                            {idx <= currentStepIdx ? '✓' : idx + 1}
                          </div>
                          <div className={`text-[10px] sm:text-[11px] font-bold leading-tight ${
                            idx <= currentStepIdx ? 'text-[#1B5E20]' : 'text-gray-400'
                          }`}>
                            {step.key === 'placed' && 'स्वीकारली'}
                            {step.key === 'confirmed' && 'पुष्टी'}
                            {step.key === 'packed' && 'पॅक'}
                            {step.key === 'out_for_delivery' && 'रस्त्यात'}
                            {step.key === 'delivered' && 'वितरीत'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs">
                  <div className="flex items-center gap-2 text-gray-500 text-[11px]">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>१००% ओरिजनल कृषी औषधे व मोफत रिप्लेसमेंट</span>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href="tel:18001801551"
                      className="px-3 py-1.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 flex items-center gap-1 font-bold"
                    >
                      <Phone className="w-3.5 h-3.5 text-emerald-700" />
                      <span>मदत केंद्र</span>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
