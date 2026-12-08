import React, { useState } from 'react';
import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Truck,
  CreditCard,
  QrCode,
  MapPin,
  Phone,
  User,
  PackageCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BuyOrder } from '../../types';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotalAmount,
    cartItemCount,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isCheckoutModalOpen,
    setIsCheckoutModalOpen,
    user,
    isAuthenticated,
    setIsAuthModalOpen,
    setAuthMode,
    setActiveTab,
    showToast,
    language
  } = useApp();

  const [checkoutForm, setCheckoutForm] = useState({
    name: user.name || 'ज्ञानेश्वर पाटील',
    phone: user.phone || '+91 98234 56789',
    district: user.district || 'पुणे (Pune)',
    village: user.village || 'उरुळी कांचन',
    address: 'शेताचा गट नं. ४२, विहिरीजवळ, मुख्य रस्ता',
    paymentMode: 'cod' as 'cod' | 'upi' | 'kcc'
  });

  const [orderConfirmed, setOrderConfirmed] = useState<BuyOrder | null>(null);

  if (!isCartDrawerOpen && !isCheckoutModalOpen && !orderConfirmed) return null;

  const handleProceedToCheckout = () => {
    if (!isAuthenticated) {
      setIsCartDrawerOpen(false);
      setAuthMode('login');
      setIsAuthModalOpen(true);
      showToast(language === 'mr' ? 'ऑर्डर देण्यासाठी कृपया प्रथम लॉगिन करा.' : 'Please login to checkout.');
      return;
    }
    setIsCartDrawerOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const newOrder: BuyOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      userId: user.id,
      productId: cart[0].product.id,
      productTitle: cart.map(i => `${i.product.title.mr || i.product.title.en} (x${i.quantity})`).join(', '),
      quantity: cartItemCount,
      totalPrice: cartTotalAmount,
      shippingAddress: `${checkoutForm.address}, ${checkoutForm.village}, ${checkoutForm.district}`,
      paymentMode: checkoutForm.paymentMode,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    // Save to local storage for persistence
    try {
      const existing = JSON.parse(localStorage.getItem('krushi_orders') || '[]');
      localStorage.setItem('krushi_orders', JSON.stringify([newOrder, ...existing]));
    } catch (e) {}

    clearCart();
    setIsCheckoutModalOpen(false);
    setOrderConfirmed(newOrder);
    showToast('🎉 तुमची ऑर्डर यशस्वीरित्या स्वीकारली आहे!');
  };

  return (
    <>
      {/* 1. CART SLIDE-OVER DRAWER */}
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
              
              {/* Header */}
              <div className="p-5 bg-[#1B5E20] text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="text-base font-black">माझी खरेदी कार्ट ({cartItemCount})</h2>
                    <p className="text-xs text-emerald-100">घरपोच मोफत डिलिव्हरी उपलब्ध</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
                    <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                      <ShoppingCart className="w-10 h-10 stroke-1" />
                    </div>
                    <h3 className="text-base font-bold text-gray-800">कार्ट रिकामी आहे</h3>
                    <p className="text-xs text-gray-500 mt-1 max-w-xs">
                      खते, बियाणे आणि औषधे खरेदी करण्यासाठी आमच्या कृषी केंद्राला भेट द्या.
                    </p>
                    <button
                      onClick={() => {
                        setIsCartDrawerOpen(false);
                        setActiveTab('marketplace');
                      }}
                      className="mt-5 bg-[#1B5E20] text-white font-bold text-xs px-6 py-3 rounded-2xl shadow-md hover:bg-[#2E7D32]"
                    >
                      उत्पादने खरेदी करा
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-gray-50 border border-gray-200 rounded-2xl p-3.5 flex gap-3.5 items-center"
                    >
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.title.en}
                        className="w-16 h-16 rounded-xl object-cover bg-white border border-gray-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-900 truncate">
                          {item.product.title.mr || item.product.title.en}
                        </h4>
                        <div className="text-[11px] text-gray-500 mt-0.5">
                          {item.product.brand} • {item.product.unit}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-black text-[#1B5E20]">
                            ₹{item.product.price * item.quantity}
                          </span>
                          {item.product.originalPrice && item.product.originalPrice > item.product.price && (
                            <span className="text-[11px] text-gray-400 line-through">
                              ₹{item.product.originalPrice * item.quantity}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <div className="flex items-center border border-gray-300 rounded-xl bg-white shadow-xs overflow-hidden">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 text-gray-600"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 text-gray-600"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[11px] text-red-600 hover:text-red-700 flex items-center gap-1 font-medium"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>काढून टाका</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-gray-200 bg-gray-50 space-y-3">
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>एकूण रक्कम (Subtotal)</span>
                    <span className="font-bold text-gray-900">₹{cartTotalAmount}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>डिलिव्हरी शुल्क (Delivery)</span>
                    <span className="font-bold text-emerald-700">मोफत (FREE)</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex items-center justify-between text-sm font-black text-gray-900">
                    <span>एकूण देय रक्कम:</span>
                    <span className="text-lg text-[#1B5E20]">₹{cartTotalAmount}</span>
                  </div>

                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm py-3.5 rounded-2xl shadow-md transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>ऑर्डर पुढे चालू ठेवा (Checkout)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* 2. CHECKOUT MODAL */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-100 max-h-[90vh] flex flex-col">
            
            <div className="bg-[#1B5E20] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-amber-300" />
                <h3 className="font-black text-base">डिलिव्हरी पत्ता व पेमेंट</h3>
              </div>
              <button
                onClick={() => setIsCheckoutModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="p-6 overflow-y-auto space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  शेतकऱ्याचे नाव
                </label>
                <input
                  type="text"
                  value={checkoutForm.name}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    मोबाईल नंबर
                  </label>
                  <input
                    type="tel"
                    value={checkoutForm.phone}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-medium focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    गाव / तालुका
                  </label>
                  <input
                    type="text"
                    value={checkoutForm.village}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, village: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-medium focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  शेताचा / घराचा संपूर्ण पत्ता (Landmark)
                </label>
                <textarea
                  value={checkoutForm.address}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                  rows={2}
                  required
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-medium focus:bg-white"
                />
              </div>

              {/* Payment Mode */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  पेमेंट पद्धत निवडा (Payment Method)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <label
                    onClick={() => setCheckoutForm({ ...checkoutForm, paymentMode: 'cod' })}
                    className={`border-2 rounded-2xl p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                      checkoutForm.paymentMode === 'cod'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    <Truck className="w-5 h-5 text-[#1B5E20] mb-1" />
                    <span className="text-[11px] leading-tight">रोख रक्कम (COD)</span>
                  </label>

                  <label
                    onClick={() => setCheckoutForm({ ...checkoutForm, paymentMode: 'upi' })}
                    className={`border-2 rounded-2xl p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                      checkoutForm.paymentMode === 'upi'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-purple-600 mb-1" />
                    <span className="text-[11px] leading-tight">UPI / PhonePe</span>
                  </label>

                  <label
                    onClick={() => setCheckoutForm({ ...checkoutForm, paymentMode: 'kcc' })}
                    className={`border-2 rounded-2xl p-3 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                      checkoutForm.paymentMode === 'kcc'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-gray-200 bg-white text-gray-600'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-amber-600 mb-1" />
                    <span className="text-[11px] leading-tight">KCC क्रेडिट</span>
                  </label>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-[#F1F8E9] border border-emerald-200 rounded-2xl p-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-gray-600">एकूण देय रक्कम ({cartItemCount} वस्तू)</div>
                  <div className="text-base font-black text-[#1B5E20]">₹{cartTotalAmount}</div>
                </div>
                <span className="bg-emerald-200 text-[#0E3D12] text-[10px] font-bold px-2 py-1 rounded-full">
                  १००% खात्रीशीर कृषी इनपुट
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm py-3.5 rounded-2xl shadow-md transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>ऑर्डर निश्चित करा (Place Order)</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </form>

          </div>
        </div>
      )}

      {/* 3. ORDER SUCCESS CONFIRMATION MODAL */}
      {orderConfirmed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in zoom-in-95">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6 text-center space-y-4 border border-emerald-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#1B5E20] flex items-center justify-center mx-auto animate-bounce">
              <PackageCheck className="w-9 h-9" />
            </div>

            <div>
              <h3 className="text-xl font-black text-gray-900">ऑर्डर यशस्वीरित्या नोंदवली!</h3>
              <p className="text-xs text-gray-500 mt-1">
                ऑर्डर क्रमांक: <span className="font-bold text-gray-800">{orderConfirmed.id}</span>
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">वस्तू:</span>
                <span className="font-bold text-gray-800 truncate max-w-[200px]">{orderConfirmed.productTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">एकूण रक्कम:</span>
                <span className="font-bold text-[#1B5E20] text-sm">₹{orderConfirmed.totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">डिलिव्हरी पत्ता:</span>
                <span className="font-medium text-gray-700 text-right">{orderConfirmed.shippingAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">अपेक्षित डिलिव्हरी:</span>
                <span className="font-bold text-emerald-700">पुढील २४ ते ४८ तासांत</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setOrderConfirmed(null);
                  setActiveTab('orders');
                }}
                className="flex-1 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-xs py-3 rounded-2xl shadow-md transition-all cursor-pointer"
              >
                ऑर्डर ट्रॅक करा (My Orders)
              </button>
              <button
                onClick={() => setOrderConfirmed(null)}
                className="px-4 py-3 border border-gray-200 text-gray-700 font-bold text-xs rounded-2xl hover:bg-gray-50"
              >
                बंद करा
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
