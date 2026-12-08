import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  TrendingUp,
  Plus,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  Sparkles,
  ArrowUpRight,
  Filter,
  Search,
  ShoppingCart,
  ShieldCheck,
  Star,
  Truck,
  Check,
  X,
  CreditCard,
  QrCode,
  Clock,
  Package,
  ChevronRight,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MandiPrice, ProduceListing, BuyProduct, BuyOrder } from '../../types';

interface CartItem {
  product: BuyProduct;
  quantity: number;
}

export const MarketPlaceView: React.FC = () => {
  const { language, t, user, showToast, openVoiceAssistant } = useApp();

  const [activeTab, setActiveTab] = useState<'mandi' | 'superstore' | 'buyProduce' | 'myOrders'>('mandi');
  
  // Data states
  const [mandiPrices, setMandiPrices] = useState<MandiPrice[]>([]);
  const [produceListings, setProduceListings] = useState<ProduceListing[]>([]);
  const [products, setProducts] = useState<BuyProduct[]>([]);
  const [myOrders, setMyOrders] = useState<BuyOrder[]>([]);
  
  // Modals & UI States
  const [isListingModalOpen, setIsListingModalOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [selectedProductDetail, setSelectedProductDetail] = useState<BuyProduct | null>(null);
  const [orderPlacedSuccess, setOrderPlacedSuccess] = useState<BuyOrder | null>(null);

  // Filters & Search
  const [searchMandi, setSearchMandi] = useState<string>('');
  const [searchProduct, setSearchProduct] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMandiDistrict, setSelectedMandiDistrict] = useState<string>('all');

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);

  // Checkout form state
  const [checkoutForm, setCheckoutForm] = useState({
    name: user.name || 'शेतकरी',
    phone: user.phone || '+91 98234 56789',
    village: user.village || 'उरुळी कांचन',
    district: user.district || 'पुणे',
    shivarLandmark: 'शेताचा गट नं. ४२, विहिरीजवळ',
    paymentMode: 'cod' as 'cod' | 'upi' | 'kcc'
  });

  // New Produce Form state
  const [newProduce, setNewProduce] = useState({
    cropName: 'कांदा (नाशिक लाल)',
    variety: 'फुले समर्थ',
    quantityQuintals: '50',
    expectedPricePerQuintal: '2400',
    harvestDate: new Date().toISOString().split('T')[0],
    district: user.district || 'पुणे',
    village: user.village || 'उरुळी कांचन',
    imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=600&auto=format&fit=crop&q=80',
    isOrganic: false
  });

  const fetchMandi = async () => {
    try {
      const res = await fetch('/api/marketplace/mandi');
      const data = await res.json();
      if (data.success) {
        setMandiPrices(data.mandiPrices);
      }
    } catch (err) {
      console.error('Error fetching mandi prices:', err);
    }
  };

  const fetchListings = async () => {
    try {
      const res = await fetch('/api/marketplace/produce');
      const data = await res.json();
      if (data.success) {
        setProduceListings(data.produceListings);
      }
    } catch (err) {
      console.error('Error fetching produce:', err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/marketplace/products');
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const fetchMyOrders = async () => {
    try {
      const res = await fetch(`/api/marketplace/orders/my?userId=${user.id}`);
      const data = await res.json();
      if (data.success) {
        setMyOrders(data.orders);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  useEffect(() => {
    fetchMandi();
    fetchListings();
    fetchProducts();
    fetchMyOrders();
  }, [user.id]);

  // Cart operations
  const addToCart = (product: BuyProduct) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`🛒 "${product.title[language] || product.title.mr}" कार्टमध्ये जोडले!`);
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartSavings = cart.reduce((acc, item) => {
    const orig = item.product.originalPrice || item.product.price;
    return acc + (orig - item.product.price) * item.quantity;
  }, 0);

  const handleCreateProduceListing = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/marketplace/produce', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmerId: user.id,
          farmerName: user.name,
          farmerPhone: user.phone,
          ...newProduce
        })
      });

      const data = await res.json();
      if (data.success) {
        showToast('✅ तुमचा शेतमाल विक्रीसाठी यशस्वीरित्या नोंदवला गेला!');
        setIsListingModalOpen(false);
        fetchListings();
      }
    } catch (err) {
      showToast('शेतमाल नोंदवताना अडचण आली.');
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    try {
      const fullShippingAddress = `${checkoutForm.shivarLandmark}, ${checkoutForm.village}, जि. ${checkoutForm.district} (संपर्क: ${checkoutForm.name}, ${checkoutForm.phone})`;
      
      // Place orders for each item in cart
      for (const item of cart) {
        await fetch('/api/marketplace/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            productId: item.product.id,
            quantity: item.quantity,
            shippingAddress: fullShippingAddress,
            paymentMode: checkoutForm.paymentMode
          })
        });
      }

      const dummySuccessOrder: BuyOrder = {
        id: `order-kr-${Date.now().toString().slice(-6)}`,
        userId: user.id,
        productId: cart[0].product.id,
        productTitle: cart.map(i => `${i.product.title[language] || i.product.title.mr} (x${i.quantity})`).join(', '),
        quantity: totalCartItems,
        totalPrice: cartSubtotal,
        shippingAddress: fullShippingAddress,
        paymentMode: checkoutForm.paymentMode,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      setOrderPlacedSuccess(dummySuccessOrder);
      setCart([]);
      setIsCheckoutOpen(false);
      setIsCartOpen(false);
      fetchMyOrders();
      showToast('🎉 ऑर्डर यशस्वी झाली! थेट शेतावर डिलिव्हरी सुरू झाली.');
    } catch (err) {
      console.error('Checkout error:', err);
      showToast('ऑर्डर करताना अडचण आली.');
    }
  };

  // Filtered mandi list
  const filteredMandi = mandiPrices.filter(m => {
    const q = searchMandi.toLowerCase();
    const commMr = m.commodity?.mr?.toLowerCase() || '';
    const commEn = m.commodity?.en?.toLowerCase() || '';
    const mktMr = m.marketName?.mr?.toLowerCase() || '';
    const mktEn = m.marketName?.en?.toLowerCase() || '';
    const dist = m.district?.toLowerCase() || '';
    
    const matchesSearch = commMr.includes(q) || commEn.includes(q) || mktMr.includes(q) || mktEn.includes(q) || dist.includes(q);
    const matchesDistrict = selectedMandiDistrict === 'all' || dist.includes(selectedMandiDistrict.toLowerCase());
    
    return matchesSearch && matchesDistrict;
  });

  // Filtered products list
  const filteredProducts = products.filter(p => {
    const q = searchProduct.toLowerCase();
    const titleMr = p.title?.mr?.toLowerCase() || '';
    const titleEn = p.title?.en?.toLowerCase() || '';
    const brand = p.brand?.toLowerCase() || '';
    const descMr = p.description?.mr?.toLowerCase() || '';
    const descEn = p.description?.en?.toLowerCase() || '';
    const matchesSearch = titleMr.includes(q) || titleEn.includes(q) || brand.includes(q) || descMr.includes(q) || descEn.includes(q);
    
    let matchesCat = selectedCategory === 'all';
    if (!matchesCat) {
      if (selectedCategory === p.category) {
        matchesCat = true;
      } else if (selectedCategory === 'drip_irrigation' && (p.category === 'irrigation' || p.category === 'drip_irrigation')) {
        matchesCat = true;
      } else if (selectedCategory === 'sprinkler' && (p.category === 'sprinkler' || p.category === 'irrigation')) {
        matchesCat = true;
      } else if (selectedCategory === 'farm_tools' && (p.category === 'tools' || p.category === 'farm_tools')) {
        matchesCat = true;
      } else if (selectedCategory === 'spraying_equipment' && (p.category === 'tools' || p.category === 'spraying_equipment')) {
        matchesCat = true;
      } else if (selectedCategory === 'irrigation_equipment' && (p.category === 'irrigation' || p.category === 'irrigation_equipment')) {
        matchesCat = true;
      } else if (selectedCategory === 'crop_protection' && (p.category === 'organic_pesticide' || p.category === 'crop_protection')) {
        matchesCat = true;
      }
    }
    return matchesSearch && matchesCat;
  });

  const allMandiDistricts = Array.from(new Set(mandiPrices.map(m => m.district))).filter(Boolean);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] rounded-3xl text-white p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>महाराष्ट्र थेट कृषी महा-बाजारपेठ व महा-स्टोअर</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            {t.marketPlaceTitle}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            थेट APMC बाजारभाव, १००% प्रमाणित महाबीज/ICAR खते व बियाणे खरेदी, आणि शेतकऱ्यांच्या मालाची थेट खरेदी-विक्री.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-white text-[#1B5E20] font-black text-sm px-5 py-3.5 rounded-2xl shadow-lg hover:bg-emerald-50 transition-all flex items-center gap-2.5 cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5 text-[#1B5E20]" />
            <span>कार्ट ({totalCartItems})</span>
            {totalCartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-400 text-emerald-950 font-black text-xs w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {totalCartItems}
              </span>
            )}
          </button>

          {/* Sell Produce Trigger */}
          <button
            onClick={() => setIsListingModalOpen(true)}
            className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-sm px-5 py-3.5 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>{t.sellYourProduce}</span>
          </button>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar bg-emerald-50 p-1.5 rounded-2xl border border-emerald-200">
        <button
          onClick={() => setActiveTab('mandi')}
          className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'mandi'
              ? 'bg-[#1B5E20] text-white shadow-md'
              : 'text-emerald-900 hover:bg-emerald-100 font-bold'
          }`}
        >
          <TrendingUp className="w-4 h-4 text-amber-300" />
          <span>{t.liveMandiRates}</span>
        </button>

        <button
          onClick={() => setActiveTab('superstore')}
          className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'superstore'
              ? 'bg-[#1B5E20] text-white shadow-md'
              : 'text-emerald-900 hover:bg-emerald-100 font-bold'
          }`}
        >
          <ShoppingBag className="w-4 h-4 text-amber-300" />
          <span>🛒 कृषी महा-स्टोअर (बियाणे, खते व औषधे)</span>
          <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-1.5 py-0.5 rounded-md">
            थेट शेतावर डिलिव्हरी
          </span>
        </button>

        <button
          onClick={() => setActiveTab('buyProduce')}
          className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'buyProduce'
              ? 'bg-[#1B5E20] text-white shadow-md'
              : 'text-emerald-900 hover:bg-emerald-100 font-bold'
          }`}
        >
          <Package className="w-4 h-4 text-amber-300" />
          <span>🌾 शेतकऱ्यांचा थेट विक्रीमाल ({produceListings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('myOrders')}
          className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'myOrders'
              ? 'bg-[#1B5E20] text-white shadow-md'
              : 'text-emerald-900 hover:bg-emerald-100 font-bold'
          }`}
        >
          <Truck className="w-4 h-4 text-amber-300" />
          <span>📦 माझ्या ऑर्डर्स व डिलिव्हरी ट्रॅकिंग ({myOrders.length})</span>
        </button>
      </div>

      {/* TAB 1: MANDI RATES VIEW */}
      {activeTab === 'mandi' && (
        <div className="space-y-5 animate-in fade-in">
          
          {/* Search & Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
              <input
                type="text"
                value={searchMandi}
                onChange={(e) => setSearchMandi(e.target.value)}
                placeholder="पीक किंवा बाजार समिती शोधा (उदा. कांदा, लातूर, नाशिक)..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm outline-none focus:border-[#1B5E20] focus:bg-white transition-all font-medium"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={selectedMandiDistrict}
                onChange={(e) => setSelectedMandiDistrict(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-700 outline-none w-full sm:w-auto"
              >
                <option value="all">सर्व जिल्हे (महाराष्ट्र)</option>
                {allMandiDistricts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Mandi Rates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMandi.map((item, index) => {
              const commName = item.commodity?.[language] || item.commodity?.mr || item.cropMarathi || item.crop || 'पीक';
              const marketName = item.marketName?.[language] || item.marketName?.mr || item.market || 'बाजार समिती';
              const minP = item.minPrice || item.minPricePerQuintal || 0;
              const modalP = item.modalPrice || item.modalPricePerQuintal || 0;
              const maxP = item.maxPrice || item.maxPricePerQuintal || 0;
              const dateStr = item.date || item.lastUpdated || new Date().toISOString();

              return (
                <div
                  key={item.id || `mandi-${index}`}
                  className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-gray-500">
                          {marketName} • {item.district}
                        </span>
                        <h3 className="text-xl font-black text-emerald-950 mt-0.5">
                          {commName}
                        </h3>
                        <p className="text-xs text-gray-500">वाण: {item.variety || 'देशी / संकरित'}</p>
                      </div>

                      <span className={`text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-1 ${
                        item.trend === 'up'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.trend === 'down'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {item.trend === 'up' ? '▲ तेजी' : item.trend === 'down' ? '▼ मंदी' : '━ स्थिर'}
                      </span>
                    </div>

                    {/* Price Box */}
                    <div className="bg-[#F1F8E9] border border-[#C8E6C9] rounded-xl p-3 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-[10px] text-gray-500 font-bold">किमान भाव</div>
                        <div className="text-xs sm:text-sm font-black text-gray-800">₹{minP}</div>
                      </div>
                      <div className="border-x border-[#C8E6C9]">
                        <div className="text-[10px] text-emerald-700 font-extrabold">सरासरी (Model)</div>
                        <div className="text-sm sm:text-base font-black text-[#1B5E20]">₹{modalP}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 font-bold">कमाल भाव</div>
                        <div className="text-xs sm:text-sm font-black text-gray-800">₹{maxP}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span>आवक: <strong className="text-gray-800">{item.arrivalQuantityQuintals || 120} क्विंटल</strong></span>
                      <span>तारीख: {new Date(dateStr).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => openVoiceAssistant({ initialPrompt: `${commName} चा बाजारभाव कधी वाढणार आहे? मी माल विकावा का थांबावे?` })}
                    className="mt-4 w-full py-2 bg-emerald-50 hover:bg-emerald-100 text-[#1B5E20] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-emerald-200 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>AI सल्ला: माल विकावा की साठवावा?</span>
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 2: AGRI SUPERSTORE (महा-स्टोअर) */}
      {activeTab === 'superstore' && (
        <div className="space-y-5 animate-in fade-in">
          
          {/* Category Pills & Search */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
              <div className="relative w-full sm:w-96">
                <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
                <input
                  type="text"
                  value={searchProduct}
                  onChange={(e) => setSearchProduct(e.target.value)}
                  placeholder="प्रमाणित बियाणे, जैविक खत, औषधे शोधा..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm outline-none focus:border-[#1B5E20] focus:bg-white transition-all font-medium"
                />
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-[#1B5E20]" />
                <span>१००% शासकीय व कृषी विद्यापीठ अधिकृत उत्पादने</span>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs font-bold">
              {[
                { id: 'all', label: 'सर्व कृषी साहित्य' },
                { id: 'drip_irrigation', label: '💧 ठिबक सिंचन (Drip Irrigation)' },
                { id: 'sprinkler', label: '🌧️ तुषार सिंचन (Sprinkler)' },
                { id: 'farm_tools', label: '⛏️ शेती अवजारे व हात साधने (Tools)' },
                { id: 'spraying_equipment', label: '💨 फवारणी साधने (Spraying)' },
                { id: 'irrigation_equipment', label: '🔌 सिंचन उपकरणे व पंप (Irrigation)' },
                { id: 'seeds', label: '🌱 प्रमाणित बियाणे (Seeds)' },
                { id: 'fertilizer', label: '🧪 खते व पीक पोषण (Fertilizer)' },
                { id: 'crop_protection', label: '🌿 पीक संरक्षण व जैविक औषधे (Protection)' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-2xl transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#1B5E20] text-white shadow-md font-black scale-105'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Product Image */}
                  <div className="relative aspect-4/3 bg-gray-100 overflow-hidden">
                    <img
                      src={prod.imageUrl}
                      alt={prod.title[language] || prod.title.mr}
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a41?w=600&auto=format&fit=crop&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    
                    {prod.govtCertified && (
                      <span className="absolute top-2.5 left-2.5 bg-emerald-800/90 backdrop-blur-sm text-white font-black text-[10px] px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-amber-300" />
                        <span>शासकीय प्रमाणित</span>
                      </span>
                    )}

                    {prod.rating && (
                      <span className="absolute top-2.5 right-2.5 bg-black/70 text-amber-300 font-bold text-xs px-2 py-0.5 rounded-lg flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-300" />
                        <span>{prod.rating}</span>
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black text-[#1B5E20] uppercase tracking-wide">
                        {prod.brand}
                      </span>
                      <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">
                        {prod.category === 'drip_irrigation' ? 'ठिबक सिंचन' : prod.category === 'sprinkler' ? 'तुषार सिंचन' : prod.category === 'farm_tools' ? 'शेती अवजारे' : prod.category === 'spraying_equipment' ? 'फवारणी यंत्र' : prod.category === 'seeds' ? 'बियाणे' : prod.category === 'fertilizer' ? 'खत' : 'कृषी साहित्य'}
                      </span>
                    </div>

                    <h3 className="font-black text-gray-900 text-base line-clamp-2 leading-tight group-hover:text-[#1B5E20] transition-colors">
                      {prod.title[language] || prod.title.mr}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-2">
                      {prod.description[language] || prod.description.mr}
                    </p>

                    <div className="text-xs font-bold text-gray-500">
                      पॅक / युनिट: <span className="text-gray-800">{prod.unit}</span>
                    </div>

                    {/* Price Block */}
                    <div className="pt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-[#1B5E20]">
                        ₹{prod.price}
                      </span>
                      {prod.originalPrice && prod.originalPrice > prod.price && (
                        <span className="text-xs text-gray-400 line-through font-semibold">
                          ₹{prod.originalPrice}
                        </span>
                      )}
                      <span className="text-[10px] text-emerald-700 font-extrabold bg-emerald-50 px-1.5 py-0.5 rounded ml-auto">
                        घरपोच विनामूल्य
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => addToCart(prod)}
                    className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 text-[#1B5E20] font-black text-xs rounded-2xl flex items-center justify-center gap-1.5 transition-colors border border-emerald-200 cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>कार्टमध्ये जोडा</span>
                  </button>

                  <button
                    onClick={() => {
                      addToCart(prod);
                      setIsCartOpen(true);
                    }}
                    className="w-full py-2.5 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-xs rounded-2xl flex items-center justify-center gap-1 transition-colors shadow cursor-pointer"
                  >
                    <span>खरेदी करा</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 3: FARMERS' DIRECT PRODUCE LISTING */}
      {activeTab === 'buyProduce' && (
        <div className="space-y-5 animate-in fade-in">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Package className="w-5 h-5 text-amber-800" />
              <div>
                <h3 className="text-xs sm:text-sm font-black text-amber-950">
                  शेतकऱ्यांचा थेट शेतमाल (दलाली विरहित विक्री)
                </h3>
                <p className="text-xs text-amber-800">
                  खरेदीदार किंवा इतर शेतकरी थेट फोन करून शेतावरून माल खरेदी करू शकतात.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsListingModalOpen(true)}
              className="bg-[#1B5E20] text-white font-black text-xs px-4 py-2 rounded-xl shrink-0 hover:bg-[#2E7D32]"
            >
              + शेतमाल विका
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {produceListings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video bg-gray-100">
                    <img
                      src={item.imageUrl}
                      alt={item.cropName}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {item.isOrganic && (
                      <span className="absolute top-2.5 left-2.5 bg-emerald-800 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow">
                        🌿 सेंद्रिय प्रमाणित
                      </span>
                    )}
                    <span className="absolute bottom-2.5 right-2.5 bg-black/75 text-white font-bold text-xs px-2 py-0.5 rounded-md">
                      {item.quantityQuintals} क्विंटल उपलब्ध
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-black text-lg text-emerald-950">{item.cropName}</h3>
                        <p className="text-xs text-gray-500">वाण: {item.variety}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-gray-500 font-bold">अपेक्षित दर</div>
                        <div className="text-base font-black text-[#1B5E20]">₹{item.expectedPricePerQuintal} /क्विं.</div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        {item.village}, जि. {item.district}
                      </span>
                      <span>शेतकरी: <strong>{item.farmerName}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <a
                    href={`tel:${item.farmerPhone}`}
                    className="w-full py-2.5 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors shadow"
                  >
                    <Phone className="w-4 h-4 text-amber-300" />
                    <span>शेतकऱ्यांशी थेट बोला ({item.farmerPhone})</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: MY ORDERS & EV DOORSTEP DELIVERY TRACKER */}
      {activeTab === 'myOrders' && (
        <div className="space-y-5 animate-in fade-in">
          <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-black text-emerald-950">माझ्या ऑर्डर्स व थेट शेतावर डिलिव्हरी ट्रॅकिंग</h2>
                <p className="text-xs text-gray-500">कृषी महा-स्टोअर द्वारे ई-वाहन (Green EV) थेट शेताच्या बांधावर डिलिव्हरी सेवा</p>
              </div>
              <button
                onClick={fetchMyOrders}
                className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl transition-colors"
                title="रिफ्रेश करा"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {myOrders.length === 0 ? (
              <div className="text-center py-12 text-gray-400 space-y-3">
                <Package className="w-12 h-12 mx-auto text-gray-300" />
                <p className="font-bold text-sm">तुम्ही अद्याप कोणतीही ऑर्डर केलेली नाही.</p>
                <button
                  onClick={() => setActiveTab('superstore')}
                  className="px-5 py-2.5 bg-[#1B5E20] text-white text-xs font-black rounded-xl hover:bg-[#2E7D32]"
                >
                  🛒 कृषी साहित्य खरेदी करा
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {myOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-5 rounded-2xl border border-emerald-100 bg-[#F9FCF9] space-y-4 shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-[#1B5E20] text-white text-[10px] font-black px-2 py-0.5 rounded-md">
                            ऑर्डर #{ord.id}
                          </span>
                          <span className="text-xs text-gray-500">
                            {new Date(ord.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="font-black text-base text-gray-900 mt-1">
                          {ord.productTitle}
                        </h3>
                      </div>

                      <div className="text-left sm:text-right">
                        <div className="text-xs text-gray-500">एकूण रक्कम:</div>
                        <div className="text-xl font-black text-[#1B5E20]">₹{ord.totalPrice}</div>
                        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                          पेमेंट: {ord.paymentMode === 'cod' ? '💵 रोख (पे ऑन डिलिव्हरी)' : ord.paymentMode === 'upi' ? '📱 UPI' : '💳 किसान क्रेडिट कार्ड'}
                        </span>
                      </div>
                    </div>

                    {/* Delivery Progress Bar */}
                    <div className="bg-white p-4 rounded-xl border border-gray-200 space-y-3">
                      <div className="flex items-center justify-between text-xs font-black text-gray-700">
                        <span className="flex items-center gap-1.5 text-[#1B5E20]">
                          <Truck className="w-4 h-4 text-emerald-600 animate-bounce" />
                          <span>कृषीरक्षक EV वाहन मार्गावर आहे</span>
                        </span>
                        <span className="text-amber-700 font-extrabold">अपेक्षित डिलिव्हरी: आज संध्याकाळी ६:०० पर्यंत</span>
                      </div>

                      <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                        <div className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full bg-[#1B5E20] text-white flex items-center justify-center mb-1">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-bold text-[#1B5E20]">ऑर्डर नोंदवली</span>
                        </div>

                        <div className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full bg-[#1B5E20] text-white flex items-center justify-center mb-1">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-bold text-[#1B5E20]">पॅकिंग पूर्ण</span>
                        </div>

                        <div className="flex flex-col items-center">
                          <div className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center mb-1 animate-pulse">
                            <Truck className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-black text-amber-800">वाहनात रवाना</span>
                        </div>

                        <div className="flex flex-col items-center opacity-40">
                          <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center mb-1">
                            <MapPin className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-medium text-gray-500">शेतावर पोहोचले</span>
                        </div>
                      </div>

                      <div className="text-xs text-gray-600 pt-2 border-t border-gray-100 flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                        <span>डिलिव्हरी पत्ता: <strong>{ord.shippingAddress}</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CART DRAWER / MODAL */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4 animate-in fade-in">
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-[#1B5E20] text-white p-4 sm:p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="w-5 h-5 text-amber-300" />
                <h3 className="font-black text-lg">माझी खरेदी कार्ट ({totalCartItems} वस्तू)</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-10 text-gray-400 space-y-3">
                  <ShoppingCart className="w-12 h-12 mx-auto text-gray-300" />
                  <p className="font-bold text-sm">तुमची कार्ट रिकामी आहे.</p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setActiveTab('superstore');
                    }}
                    className="px-4 py-2 bg-[#1B5E20] text-white text-xs font-bold rounded-xl"
                  >
                    उत्पादने पहा
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-200 gap-3"
                  >
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.title[language] || item.product.title.mr}
                      className="w-14 h-14 rounded-xl object-cover border border-gray-300 shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs sm:text-sm text-gray-900 truncate">
                        {item.product.title[language] || item.product.title.mr}
                      </h4>
                      <div className="text-xs text-[#1B5E20] font-black mt-0.5">
                        ₹{item.product.price} <span className="text-gray-500 font-normal">/ {item.product.unit}</span>
                      </div>
                    </div>

                    {/* Qty Controls */}
                    <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-gray-300">
                      <button
                        onClick={() => updateCartQty(item.product.id, -1)}
                        className="w-6 h-6 font-black text-gray-600 hover:text-red-600 rounded flex items-center justify-center text-sm"
                      >
                        -
                      </button>
                      <span className="font-bold text-xs w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQty(item.product.id, 1)}
                        className="w-6 h-6 font-black text-gray-600 hover:text-[#1B5E20] rounded flex items-center justify-center text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Price Summary & Checkout Action */}
            {cart.length > 0 && (
              <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-200 space-y-3">
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>उपएकूण (Subtotal)</span>
                    <span className="font-bold text-gray-900">₹{cartSubtotal}</span>
                  </div>
                  {cartSavings > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>शेतकरी थेट सवलत (Savings)</span>
                      <span>-₹{cartSavings}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-emerald-800">
                    <span>थेट शेतावर डिलिव्हरी (Rural EV)</span>
                    <span className="font-extrabold text-[#1B5E20]">विनामूल्य (FREE)</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                    <span>देय एकूण रक्कम</span>
                    <span className="text-lg text-[#1B5E20]">₹{cartSubtotal}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm rounded-2xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all transform active:scale-95"
                >
                  <span>ऑर्डर पूर्ण करा (Checkout)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
            <div className="bg-[#1B5E20] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-amber-300" />
                <h3 className="font-black text-lg">डिलिव्हरी पत्ता व पेमेंट पर्याय</h3>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="p-5 sm:p-6 space-y-4">
              
              <div className="space-y-3">
                <h4 className="text-xs font-black text-gray-700 uppercase tracking-wider">
                  १. शेतकरी संपर्क व शेताचा पत्ता
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">शेतकऱ्याचे नाव</label>
                    <input
                      type="text"
                      value={checkoutForm.name}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">मोबाईल नंबर</label>
                    <input
                      type="tel"
                      value={checkoutForm.phone}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">गाव / वाडी</label>
                    <input
                      type="text"
                      value={checkoutForm.village}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, village: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">जिल्हा</label>
                    <input
                      type="text"
                      value={checkoutForm.district}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, district: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">शेताचा खूण / गट नंबर (Landmark)</label>
                  <input
                    type="text"
                    value={checkoutForm.shivarLandmark}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, shivarLandmark: e.target.value })}
                    placeholder="उदा. गट नं. ५२, विहिरीसमोर, डीपी जवळ"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                    required
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2 pt-2 border-t border-gray-200">
                <h4 className="text-xs font-black text-gray-700 uppercase tracking-wider">
                  २. पेमेंट पद्धत निवडा
                </h4>

                <div className="grid grid-cols-3 gap-2">
                  <label className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                    checkoutForm.paymentMode === 'cod'
                      ? 'bg-[#F1F8E9] border-[#1B5E20] text-[#1B5E20]'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}>
                    <input
                      type="radio"
                      name="paymode"
                      value="cod"
                      checked={checkoutForm.paymentMode === 'cod'}
                      onChange={() => setCheckoutForm({ ...checkoutForm, paymentMode: 'cod' })}
                      className="hidden"
                    />
                    <Package className="w-5 h-5 mb-1 text-emerald-700" />
                    <span className="text-xs font-black">पे ऑन डिलिव्हरी</span>
                    <span className="text-[9px] text-gray-500">(माल आल्यावर रोख)</span>
                  </label>

                  <label className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                    checkoutForm.paymentMode === 'upi'
                      ? 'bg-[#F1F8E9] border-[#1B5E20] text-[#1B5E20]'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}>
                    <input
                      type="radio"
                      name="paymode"
                      value="upi"
                      checked={checkoutForm.paymentMode === 'upi'}
                      onChange={() => setCheckoutForm({ ...checkoutForm, paymentMode: 'upi' })}
                      className="hidden"
                    />
                    <QrCode className="w-5 h-5 mb-1 text-emerald-700" />
                    <span className="text-xs font-black">UPI / QR</span>
                    <span className="text-[9px] text-gray-500">GooglePay/PhonePe</span>
                  </label>

                  <label className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                    checkoutForm.paymentMode === 'kcc'
                      ? 'bg-[#F1F8E9] border-[#1B5E20] text-[#1B5E20]'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}>
                    <input
                      type="radio"
                      name="paymode"
                      value="kcc"
                      checked={checkoutForm.paymentMode === 'kcc'}
                      onChange={() => setCheckoutForm({ ...checkoutForm, paymentMode: 'kcc' })}
                      className="hidden"
                    />
                    <CreditCard className="w-5 h-5 mb-1 text-emerald-700" />
                    <span className="text-xs font-black">Kisan Credit</span>
                    <span className="text-[9px] text-gray-500">(KCC कार्ड)</span>
                  </label>
                </div>
              </div>

              {/* Price Callout */}
              <div className="bg-[#F1F8E9] p-3 rounded-xl border border-[#C8E6C9] flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-gray-600 font-bold">एकूण देय रक्कम:</div>
                  <div className="text-xs text-emerald-800">१००% सुरक्षित व्यवहार</div>
                </div>
                <div className="text-xl font-black text-[#1B5E20]">
                  ₹{cartSubtotal}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm rounded-2xl shadow-lg cursor-pointer transition-all"
              >
                ऑर्डर कन्फर्म करा
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SELL PRODUCE MODAL */}
      {isListingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 animate-in fade-in zoom-in-95">
            <div className="bg-[#1B5E20] text-white p-5 flex items-center justify-between">
              <h3 className="font-black text-lg">🌾 शेतमाल विक्रीसाठी नोंदवा</h3>
              <button
                onClick={() => setIsListingModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateProduceListing} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">पिकाचे नाव</label>
                  <input
                    type="text"
                    value={newProduce.cropName}
                    onChange={(e) => setNewProduce({ ...newProduce, cropName: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">वाण (Variety)</label>
                  <input
                    type="text"
                    value={newProduce.variety}
                    onChange={(e) => setNewProduce({ ...newProduce, variety: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">उपलब्ध प्रमाण (क्विंटल)</label>
                  <input
                    type="number"
                    value={newProduce.quantityQuintals}
                    onChange={(e) => setNewProduce({ ...newProduce, quantityQuintals: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">अपेक्षित भाव (₹ प्रति क्विंटल)</label>
                  <input
                    type="number"
                    value={newProduce.expectedPricePerQuintal}
                    onChange={(e) => setNewProduce({ ...newProduce, expectedPricePerQuintal: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="organic"
                  checked={newProduce.isOrganic}
                  onChange={(e) => setNewProduce({ ...newProduce, isOrganic: e.target.checked })}
                  className="w-4 h-4 text-[#1B5E20] rounded"
                />
                <label htmlFor="organic" className="text-xs font-bold text-gray-800">
                  हा शेतमाल सेंद्रिय (Organic) पद्धतीने पिकवला आहे
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm py-3.5 px-4 rounded-xl shadow-md cursor-pointer transition-colors"
              >
                शेतमाल थेट विक्रीसाठी प्रसिद्ध करा
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ORDER SUCCESS POPUP */}
      {orderPlacedSuccess && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 text-center space-y-4 shadow-2xl border border-emerald-200">
            <div className="w-16 h-16 rounded-full bg-[#F1F8E9] border-2 border-[#1B5E20] text-[#1B5E20] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-10 h-10 text-[#1B5E20]" />
            </div>

            <div>
              <span className="bg-emerald-100 text-emerald-800 text-[11px] font-black px-2.5 py-0.5 rounded-full">
                ऑर्डर क्रमांक: {orderPlacedSuccess.id}
              </span>
              <h3 className="text-2xl font-black text-emerald-950 mt-2">
                ऑर्डर यशस्वीरित्या नोंदवली गेली!
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                तुमच्या शेतावर थेट <strong>Green EV</strong> वाहनाद्वारे साहित्य रवाना होत आहे.
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-left text-xs space-y-1.5">
              <div className="font-bold text-gray-900">{orderPlacedSuccess.productTitle}</div>
              <div className="text-emerald-700 font-extrabold">एकूण रक्कम: ₹{orderPlacedSuccess.totalPrice}</div>
              <div className="text-gray-500 text-[11px]">पत्ता: {orderPlacedSuccess.shippingAddress}</div>
            </div>

            <button
              onClick={() => {
                setOrderPlacedSuccess(null);
                setActiveTab('myOrders');
              }}
              className="w-full py-3 bg-[#1B5E20] hover:bg-[#2E7D32] text-white font-black text-sm rounded-xl shadow cursor-pointer"
            >
              डिलिव्हरी ट्रॅकिंग पहा
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
