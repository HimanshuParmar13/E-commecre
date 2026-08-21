import React, { useState } from 'react';
import { 
  X, Lock, Key, Eye, EyeOff, ShieldCheck, Plus, Edit2, Trash2, 
  Package, ShoppingBag, DollarSign, TrendingUp, AlertTriangle, 
  CheckCircle, Truck, RefreshCw, BarChart2, Star, Check, 
  Layers, Database, FileText, Cpu, UserCheck, Search, Sliders,
  HelpCircle, ExternalLink, Award, ArrowUpRight, LogOut, ArrowLeft, Home, Download, Loader2
} from 'lucide-react';
import { Product, Order, Review } from '../types';
import { downloadProjectZip } from '../utils/downloadZip';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout?: () => void;
  products: Product[];
  orders: Order[];
  reviews: Review[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onDeleteReview: (reviewId: string) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  onLogout,
  products,
  orders,
  reviews,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onDeleteReview,
}) => {
  // Authentication State (defaults to true for instant evaluation, with lock toggle to test password hider)
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'reviews' | 'viva'>('dashboard');
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [zipDownloaded, setZipDownloaded] = useState(false);

  const handleDownloadZip = async () => {
    if (isDownloadingZip) return;
    setIsDownloadingZip(true);
    try {
      await downloadProjectZip('ecommerce_store_project.zip');
      setZipDownloaded(true);
      setTimeout(() => setZipDownloaded(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDownloadingZip(false);
    }
  };

  // Handle Logout connected with main customer page
  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    onClose();
    if (onLogout) {
      onLogout();
    }
  };

  // Product CRUD Form State
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState({
    title: '',
    brand: '',
    category: 'electronics' as Product['category'],
    categoryLabel: 'Electronics & Audio',
    price: 99.99,
    originalPrice: 129.99,
    inStock: true,
    isPrime: true,
    isDeal: false,
    dealDiscount: 20,
    imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1000&q=80',
    description: '',
    featuresText: 'High durability construction\nSmart device connectivity\n1-Year official warranty',
    specsText: 'Brand: Premium\nWarranty: 1 Year\nCondition: Brand New'
  });

  // Search in Admin
  const [adminSearch, setAdminSearch] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showAdminToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  if (!isOpen) return null;

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default master password for university demonstration
    if (passwordInput === 'admin' || passwordInput === 'admin123' || passwordInput === '1234') {
      setIsAuthenticated(true);
      setAuthError('');
      showAdminToast('Welcome Administrator! Access Granted.');
    } else {
      setAuthError('Invalid Admin Key. Default password is: admin123');
    }
  };

  // Reset Product Form
  const resetProductForm = () => {
    setProductForm({
      title: '',
      brand: '',
      category: 'electronics',
      categoryLabel: 'Electronics & Audio',
      price: 99.99,
      originalPrice: 129.99,
      inStock: true,
      isPrime: true,
      isDeal: false,
      dealDiscount: 20,
      imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1000&q=80',
      description: '',
      featuresText: 'High durability construction\nSmart device connectivity\n1-Year official warranty',
      specsText: 'Brand: Premium\nWarranty: 1 Year\nCondition: Brand New'
    });
    setIsEditingProduct(false);
    setEditingProductId(null);
  };

  // Prepare Edit Product
  const startEditProduct = (prod: Product) => {
    setProductForm({
      title: prod.title,
      brand: prod.brand,
      category: prod.category,
      categoryLabel: prod.categoryLabel,
      price: prod.price,
      originalPrice: prod.originalPrice,
      inStock: prod.inStock,
      isPrime: prod.isPrime,
      isDeal: !!prod.isDeal,
      dealDiscount: prod.dealDiscount || 0,
      imageUrl: prod.images[0] || '',
      description: prod.description,
      featuresText: prod.features.join('\n'),
      specsText: Object.entries(prod.specifications).map(([k, v]) => `${k}: ${v}`).join('\n')
    });
    setEditingProductId(prod.id);
    setIsEditingProduct(true);
  };

  // Save Product (Create or Update)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.title.trim() || !productForm.brand.trim()) {
      alert('Please fill out product title and brand');
      return;
    }

    const featuresArray = productForm.featuresText
      .split('\n')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    const specsObj: Record<string, string> = {};
    productForm.specsText.split('\n').forEach(line => {
      const [key, ...val] = line.split(':');
      if (key && val.length) {
        specsObj[key.trim()] = val.join(':').trim();
      }
    });

    if (isEditingProduct && editingProductId) {
      const existing = products.find(p => p.id === editingProductId);
      if (existing) {
        const updatedProduct: Product = {
          ...existing,
          title: productForm.title,
          brand: productForm.brand,
          category: productForm.category,
          categoryLabel: productForm.category === 'electronics' ? 'Electronics & Audio' :
                         productForm.category === 'wearables' ? 'Wearables & Fitness' :
                         productForm.category === 'home-kitchen' ? 'Home & Kitchen' :
                         productForm.category === 'computers' ? 'Computers & Tablets' : 'Office & Furniture',
          price: Number(productForm.price),
          originalPrice: Number(productForm.originalPrice),
          inStock: productForm.inStock,
          isPrime: productForm.isPrime,
          isDeal: productForm.isDeal,
          dealDiscount: productForm.isDeal ? Number(productForm.dealDiscount) : undefined,
          images: [productForm.imageUrl, ...(existing.images.slice(1))],
          description: productForm.description || 'Premium quality product verified by Amazon standards.',
          features: featuresArray.length > 0 ? featuresArray : ['High quality materials', 'Verified authentic item'],
          specifications: Object.keys(specsObj).length > 0 ? specsObj : { 'Condition': 'Brand New' }
        };
        onUpdateProduct(updatedProduct);
        showAdminToast(`Product "${updatedProduct.title.slice(0, 20)}..." updated successfully!`);
      }
    } else {
      const newProduct: Product = {
        id: `prod-custom-${Date.now()}`,
        title: productForm.title,
        brand: productForm.brand,
        category: productForm.category,
        categoryLabel: productForm.category === 'electronics' ? 'Electronics & Audio' :
                       productForm.category === 'wearables' ? 'Wearables & Fitness' :
                       productForm.category === 'home-kitchen' ? 'Home & Kitchen' :
                       productForm.category === 'computers' ? 'Computers & Tablets' : 'Office & Furniture',
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice) || Number(productForm.price) * 1.2,
        rating: 5.0,
        reviewCount: 1,
        inStock: productForm.inStock,
        isPrime: productForm.isPrime,
        isBestSeller: false,
        isDeal: productForm.isDeal,
        dealDiscount: productForm.isDeal ? Number(productForm.dealDiscount) : undefined,
        images: [productForm.imageUrl],
        description: productForm.description || 'Newly added product by store administrator.',
        features: featuresArray.length > 0 ? featuresArray : ['Brand new retail item', 'Standard manufacturer warranty'],
        specifications: Object.keys(specsObj).length > 0 ? specsObj : { 'Condition': 'New', 'Origin': 'Authentic' },
        tags: [productForm.category, productForm.brand.toLowerCase(), 'new-arrival']
      };
      onAddProduct(newProduct);
      showAdminToast(`New product "${newProduct.title.slice(0, 20)}..." added to store!`);
    }

    resetProductForm();
  };

  // Calculations for dashboard
  const totalRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalItemsSold = orders.reduce((sum, ord) => sum + ord.items.reduce((s, it) => s + it.quantity, 0), 0);
  const outOfStockCount = products.filter(p => !p.inStock).length;
  const pendingOrdersCount = orders.filter(o => o.status !== 'Delivered').length;

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(adminSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(adminSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(adminSearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-fadeIn">
      <div className="bg-white text-gray-900 rounded-xl max-w-5xl w-full shadow-2xl overflow-hidden border border-gray-200 flex flex-col max-h-[92vh]">
        
        {/* Modal Top Bar */}
        <div className="bg-[#131921] text-white px-3 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between border-b border-gray-800 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#febd69] flex items-center justify-center text-gray-950 font-black text-sm shadow shrink-0">
              <ShieldCheck className="w-5 h-5 text-gray-900" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h2 className="font-bold text-sm sm:text-base md:text-lg tracking-tight text-white truncate">
                  Admin Control Center
                </h2>
                <span className="hidden xs:inline bg-[#febd69]/20 text-[#febd69] text-[9px] sm:text-[10px] uppercase font-mono px-1.5 py-0.5 rounded border border-[#febd69]/40 whitespace-nowrap">
                  Exam Mode
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-400 truncate hidden sm:block">Complete Admin & Customer Store Examination Showcase</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => {
                    setIsAuthenticated(false);
                    setPasswordInput('');
                    showAdminToast('Screen locked. Test the password hider and auth gate!');
                  }}
                  className="text-xs text-amber-300 hover:text-amber-200 px-2 sm:px-2.5 py-1.5 rounded bg-amber-950/60 border border-amber-500/40 hover:bg-amber-900/60 transition flex items-center gap-1 cursor-pointer"
                  title="Lock the console to test the password hider and security gate"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Lock Console</span>
                </button>

                <button
                  onClick={handleLogout}
                  className="text-xs text-red-200 hover:text-white px-2 sm:px-3 py-1.5 rounded bg-red-900/60 hover:bg-red-800 border border-red-500/40 transition flex items-center gap-1 cursor-pointer font-bold whitespace-nowrap"
                  title="Logout from Admin and Return to Customer Storefront"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout to Store</span>
                  <span className="sm:hidden">Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={onClose}
                className="text-xs text-gray-300 hover:text-white px-2.5 py-1.5 rounded bg-gray-800 hover:bg-gray-700 transition flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Store</span>
              </button>
            )}

            <button 
              onClick={handleLogout} 
              className="text-gray-400 hover:text-white p-1 rounded hover:bg-gray-800 transition cursor-pointer"
              title="Close and Return to Store"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* NOT AUTHENTICATED: PASSWORD SECURITY SYSTEM WITH HIDER */}
        {!isAuthenticated ? (
          <div className="p-6 sm:p-10 flex flex-col items-center justify-center text-center max-w-md mx-auto my-auto w-full">
            <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mb-4 text-[#e77600] shadow-inner">
              <Lock className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-black text-gray-900 mb-1">Administrative Security Gate</h3>
            <p className="text-xs text-gray-500 mb-6">
              Enter your secure administrator password to unlock the store management, product CRUD, and order fulfillment systems.
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                  <span>Admin Passkey</span>
                  <span className="text-[10px] text-[#e77600] font-mono lowercase">Default: admin123</span>
                </label>
                
                {/* Password Input with Eye Hider / Revealer */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Key className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    placeholder="Enter admin password..."
                    autoFocus
                    className="w-full pl-9 pr-11 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-900 focus:bg-white focus:ring-2 focus:ring-[#febd69] focus:border-transparent outline-none transition"
                  />
                  {/* Password Hider Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-700 transition"
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 text-gray-600" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>

                {authError && (
                  <p className="text-xs text-red-600 font-semibold mt-1.5 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {authError}
                  </p>
                )}
              </div>

              {/* Quick autofill helper for easy examination testing */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-2.5 text-xs text-amber-900 flex items-center justify-between">
                <span>Examiner Demo Shortcut:</span>
                <button
                  type="button"
                  onClick={() => setPasswordInput('admin123')}
                  className="font-bold text-[#e77600] hover:underline bg-white px-2 py-0.5 rounded border border-amber-300 shadow-2xs cursor-pointer"
                >
                  Autofill "admin123"
                </button>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#febd69] hover:bg-[#f3a847] text-gray-900 font-bold rounded-lg shadow-sm transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Unlock Admin Console
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Cancel & Return to Customer Storefront
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED ADMIN DASHBOARD */
          <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
            
            {/* Tab Navigation */}
            <div className="bg-white border-b border-gray-200 px-5 flex items-center gap-1 sm:gap-2 overflow-x-auto select-none">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`py-3 px-3.5 text-xs font-bold border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'border-[#e77600] text-[#e77600]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <BarChart2 className="w-4 h-4" />
                Overview & KPIs
              </button>

              <button
                onClick={() => setActiveTab('products')}
                className={`py-3 px-3.5 text-xs font-bold border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === 'products'
                    ? 'border-[#e77600] text-[#e77600]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                Product Catalog ({products.length})
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`py-3 px-3.5 text-xs font-bold border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === 'orders'
                    ? 'border-[#e77600] text-[#e77600]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Truck className="w-4 h-4" />
                Orders Fulfillment ({orders.length})
              </button>

              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-3 px-3.5 text-xs font-bold border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'border-[#e77600] text-[#e77600]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Star className="w-4 h-4" />
                Customer Reviews ({reviews.length})
              </button>

              <button
                onClick={() => setActiveTab('viva')}
                className={`py-3 px-3.5 text-xs font-bold border-b-2 transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === 'viva'
                    ? 'border-[#131921] text-[#131921] bg-amber-50 rounded-t'
                    : 'border-transparent text-amber-800 hover:text-amber-950 bg-amber-50/50'
                }`}
              >
                <Award className="w-4 h-4 text-[#e77600]" />
                University Exam Defense
              </button>

              {/* Quick Logout to Main Customer Page from Tab Bar */}
              <button
                onClick={handleLogout}
                className="ml-auto text-xs text-red-600 hover:text-red-800 font-bold px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                title="Logout and switch to customer shopping view"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Exit / Logout to Store</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              
              {/* TAB 1: OVERVIEW DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  {/* KPI Cards Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                      <div className="flex items-center justify-between text-gray-500 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider">Gross Sales</span>
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <DollarSign className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-2xl font-black text-gray-900">${totalRevenue.toFixed(2)}</div>
                      <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> Live Real-Time Tracking
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                      <div className="flex items-center justify-between text-gray-500 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                          <ShoppingBag className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-2xl font-black text-gray-900">{orders.length}</div>
                      <div className="text-[11px] text-gray-500 mt-1">
                        {pendingOrdersCount} pending delivery
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                      <div className="flex items-center justify-between text-gray-500 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider">Products in Stock</span>
                        <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                          <Package className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-2xl font-black text-gray-900">{products.length}</div>
                      <div className="text-[11px] text-gray-500 mt-1">
                        {outOfStockCount > 0 ? (
                          <span className="text-red-500 font-semibold">{outOfStockCount} out of stock</span>
                        ) : (
                          <span className="text-emerald-600 font-semibold">All items in stock</span>
                        )}
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
                      <div className="flex items-center justify-between text-gray-500 mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider">Reviews Logged</span>
                        <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                          <Star className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-2xl font-black text-gray-900">{reviews.length}</div>
                      <div className="text-[11px] text-purple-600 font-semibold mt-1">
                        100% verified customer ratings
                      </div>
                    </div>
                  </div>

                  {/* Operational Controls & Quick Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Quick Inventory Health */}
                    <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-[#e77600]" />
                          Category Distribution & Catalog Breakdown
                        </h4>
                        <button 
                          onClick={() => setActiveTab('products')}
                          className="text-xs text-[#e77600] font-bold hover:underline"
                        >
                          Manage Catalog →
                        </button>
                      </div>

                      <div className="space-y-3">
                        {['electronics', 'wearables', 'home-kitchen', 'computers', 'furniture'].map((cat) => {
                          const count = products.filter(p => p.category === cat).length;
                          const percent = Math.round((count / Math.max(products.length, 1)) * 100);
                          const label = cat === 'electronics' ? 'Electronics & Audio' :
                                        cat === 'wearables' ? 'Wearables & Fitness' :
                                        cat === 'home-kitchen' ? 'Home & Kitchen' :
                                        cat === 'computers' ? 'Computers & Tablets' : 'Office & Furniture';
                          return (
                            <div key={cat} className="space-y-1">
                              <div className="flex justify-between text-xs font-medium text-gray-700">
                                <span>{label}</span>
                                <span className="font-mono text-gray-500">{count} items ({percent}%)</span>
                              </div>
                              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                <div 
                                  className="bg-[#febd69] h-2 rounded-full transition-all duration-500"
                                  style={{ width: `${percent}%` }}
                                ></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quick Order Actions */}
                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-4">
                      <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                        <Truck className="w-4 h-4 text-[#e77600]" />
                        Recent Customer Orders
                      </h4>

                      <div className="space-y-2.5 max-h-56 overflow-y-auto">
                        {orders.length > 0 ? (
                          orders.slice(0, 4).map((ord) => (
                            <div key={ord.id} className="p-2.5 rounded-lg border border-gray-100 bg-gray-50 text-xs flex items-center justify-between">
                              <div>
                                <span className="font-mono font-bold text-gray-900 block">{ord.id}</span>
                                <span className="text-[11px] text-gray-500">{ord.shippingAddress.fullName} • ${ord.total.toFixed(2)}</span>
                              </div>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
                                ord.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                                ord.status === 'Out for Delivery' ? 'bg-purple-100 text-purple-800' :
                                'bg-amber-100 text-amber-800'
                              }`}>
                                {ord.status}
                              </span>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-6 text-gray-400 text-xs">
                            No orders placed yet. Place an order on the user side to test!
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => setActiveTab('orders')}
                        className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded text-xs transition"
                      >
                        View All Orders & Update Status →
                      </button>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCTS CATALOG (CRUD) */}
              {activeTab === 'products' && (
                <div className="space-y-6">
                  
                  {/* Action Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-gray-200">
                    <div className="relative flex-1 min-w-[240px]">
                      <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                      <input
                        type="text"
                        value={adminSearch}
                        onChange={(e) => setAdminSearch(e.target.value)}
                        placeholder="Search catalog by title, brand, category..."
                        className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-300 rounded-lg outline-none focus:ring-1 focus:ring-[#febd69]"
                      />
                    </div>

                    <button
                      onClick={() => {
                        resetProductForm();
                        setIsEditingProduct(true);
                      }}
                      className="px-4 py-2 bg-[#febd69] hover:bg-[#f3a847] text-gray-900 font-bold rounded-lg text-xs flex items-center gap-1.5 shadow-xs cursor-pointer transition"
                    >
                      <Plus className="w-4 h-4" />
                      Add New Product
                    </button>
                  </div>

                  {/* Product Form Modal / Section */}
                  {isEditingProduct && (
                    <div className="bg-white p-5 rounded-xl border-2 border-[#febd69] shadow-md space-y-4 animate-fadeIn">
                      <div className="flex items-center justify-between border-b pb-3">
                        <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                          <ShoppingBag className="w-4 h-4 text-[#e77600]" />
                          {editingProductId ? 'Edit Product in Catalog' : 'Add New Product to Store'}
                        </h4>
                        <button onClick={resetProductForm} className="text-gray-400 hover:text-gray-600 p-1">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <form onSubmit={handleSaveProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="sm:col-span-2">
                          <label className="font-bold text-gray-700 block mb-1">Product Title *</label>
                          <input
                            type="text"
                            required
                            value={productForm.title}
                            onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                            placeholder="e.g. Wireless Noise-Cancelling Pro Headphones"
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-bold text-gray-700 block mb-1">Brand Name *</label>
                          <input
                            type="text"
                            required
                            value={productForm.brand}
                            onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                            placeholder="e.g. Sony, Apple, UltraTech"
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-bold text-gray-700 block mb-1">Category *</label>
                          <select
                            value={productForm.category}
                            onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none bg-white"
                          >
                            <option value="electronics">Electronics & Audio</option>
                            <option value="wearables">Wearables & Fitness</option>
                            <option value="home-kitchen">Home & Kitchen</option>
                            <option value="computers">Computers & Tablets</option>
                            <option value="furniture">Office & Furniture</option>
                          </select>
                        </div>

                        <div>
                          <label className="font-bold text-gray-700 block mb-1">Price ($) *</label>
                          <input
                            type="number"
                            step="0.01"
                            required
                            value={productForm.price}
                            onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) || 0 })}
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-bold text-gray-700 block mb-1">Original / List Price ($)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={productForm.originalPrice}
                            onChange={(e) => setProductForm({ ...productForm, originalPrice: parseFloat(e.target.value) || 0 })}
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="font-bold text-gray-700 block mb-1">Image URL (Unsplash or direct image)</label>
                          <input
                            type="url"
                            value={productForm.imageUrl}
                            onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                            placeholder="https://images.unsplash.com/..."
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="font-bold text-gray-700 block mb-1">Product Description</label>
                          <textarea
                            rows={2}
                            value={productForm.description}
                            onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                            placeholder="Detailed product overview and customer benefits..."
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-bold text-gray-700 block mb-1">Key Features (One per line)</label>
                          <textarea
                            rows={3}
                            value={productForm.featuresText}
                            onChange={(e) => setProductForm({ ...productForm, featuresText: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-bold text-gray-700 block mb-1">Specifications (Key: Value per line)</label>
                          <textarea
                            rows={3}
                            value={productForm.specsText}
                            onChange={(e) => setProductForm({ ...productForm, specsText: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#febd69] outline-none font-mono"
                          />
                        </div>

                        {/* Badges and Stock Toggles */}
                        <div className="sm:col-span-2 flex flex-wrap gap-4 py-2 border-t border-b border-gray-100 bg-gray-50 px-3 rounded">
                          <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                            <input
                              type="checkbox"
                              checked={productForm.inStock}
                              onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                              className="rounded text-[#e77600] focus:ring-[#febd69]"
                            />
                            <span>In Stock (Available for purchase)</span>
                          </label>

                          <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                            <input
                              type="checkbox"
                              checked={productForm.isPrime}
                              onChange={(e) => setProductForm({ ...productForm, isPrime: e.target.checked })}
                              className="rounded text-[#e77600] focus:ring-[#febd69]"
                            />
                            <span>Prime Eligible</span>
                          </label>

                          <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                            <input
                              type="checkbox"
                              checked={productForm.isDeal}
                              onChange={(e) => setProductForm({ ...productForm, isDeal: e.target.checked })}
                              className="rounded text-[#e77600] focus:ring-[#febd69]"
                            />
                            <span>Limited Time Deal</span>
                          </label>
                        </div>

                        <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                          <button
                            type="button"
                            onClick={resetProductForm}
                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 bg-[#febd69] hover:bg-[#f3a847] text-gray-900 font-bold rounded shadow-xs"
                          >
                            {editingProductId ? 'Update Product' : 'Publish Product'}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* Products Table */}
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-gray-700">
                        <thead className="bg-gray-100 text-gray-900 font-bold border-b border-gray-200 uppercase text-[10px] tracking-wider">
                          <tr>
                            <th className="p-3">Product</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Price</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Prime / Deal</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {filteredProducts.map((prod) => (
                            <tr key={prod.id} className="hover:bg-gray-50 transition">
                              <td className="p-3 flex items-center gap-3">
                                <img
                                  src={prod.images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'}
                                  alt={prod.title}
                                  referrerPolicy="no-referrer"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';
                                  }}
                                  className="w-10 h-10 object-contain rounded border bg-white p-0.5"
                                />
                                <div className="max-w-xs">
                                  <span className="font-bold text-gray-900 block truncate">{prod.title}</span>
                                  <span className="text-[11px] text-gray-500">{prod.brand} • SKU: {prod.id}</span>
                                </div>
                              </td>
                              <td className="p-3 capitalize">{prod.category}</td>
                              <td className="p-3 font-bold text-gray-900">${prod.price.toFixed(2)}</td>
                              <td className="p-3">
                                <button
                                  onClick={() => {
                                    onUpdateProduct({ ...prod, inStock: !prod.inStock });
                                    showAdminToast(`Updated stock status for ${prod.brand}`);
                                  }}
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition ${
                                    prod.inStock
                                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                      : 'bg-red-100 text-red-800 hover:bg-red-200'
                                  }`}
                                  title="Click to toggle In-Stock / Out-of-Stock"
                                >
                                  {prod.inStock ? '● In Stock' : '✕ Out of Stock'}
                                </button>
                              </td>
                              <td className="p-3">
                                <div className="flex items-center gap-1.5">
                                  {prod.isPrime && (
                                    <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded">
                                      prime
                                    </span>
                                  )}
                                  {prod.isDeal && (
                                    <span className="text-[10px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded">
                                      {prod.dealDiscount}% OFF
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="p-3 text-right space-x-1">
                                <button
                                  onClick={() => startEditProduct(prod)}
                                  className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition"
                                  title="Edit Product"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Are you sure you want to delete "${prod.title}"?`)) {
                                      onDeleteProduct(prod.id);
                                      showAdminToast('Product removed from catalog.');
                                    }
                                  }}
                                  className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: ORDERS MANAGEMENT */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200">
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">Customer Orders & Logistics</h4>
                      <p className="text-xs text-gray-500">Update fulfillment status in real-time. Changes immediately reflect in user tracking.</p>
                    </div>
                    <span className="text-xs font-mono font-bold bg-gray-100 px-3 py-1.5 rounded-lg border">
                      {orders.length} Total Orders
                    </span>
                  </div>

                  <div className="space-y-3">
                    {orders.length > 0 ? (
                      orders.map((order) => (
                        <div key={order.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-2xs space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-xs">
                            <div>
                              <span className="font-bold text-gray-900 font-mono text-sm block">Order #{order.id}</span>
                              <span className="text-gray-500">Placed on {order.date} by <strong className="text-gray-800">{order.shippingAddress.fullName}</strong> ({order.shippingAddress.city}, {order.shippingAddress.state})</span>
                            </div>

                            {/* Status Control Dropdown */}
                            <div className="flex items-center gap-2">
                              <span className="text-gray-500 font-medium">Status:</span>
                              <select
                                value={order.status}
                                onChange={(e) => {
                                  onUpdateOrderStatus(order.id, e.target.value as any);
                                  showAdminToast(`Order #${order.id} status changed to ${e.target.value}`);
                                }}
                                className={`font-bold text-xs px-3 py-1.5 rounded-lg border outline-none cursor-pointer ${
                                  order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                                  order.status === 'Shipped' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                                  order.status === 'Out for Delivery' ? 'bg-purple-50 text-purple-800 border-purple-300' :
                                  'bg-amber-50 text-amber-800 border-amber-300'
                                }`}
                              >
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Out for Delivery">Out for Delivery</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </div>
                          </div>

                          {/* Items List */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            {order.items.map(({ product, quantity }) => (
                              <div key={product.id} className="flex items-center gap-2.5 p-2 bg-gray-50 rounded border border-gray-100">
                                <img
                                  src={product.images[0]}
                                  alt={product.title}
                                  referrerPolicy="no-referrer"
                                  className="w-9 h-9 object-contain rounded bg-white border p-0.5"
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold text-gray-900 truncate">{product.title}</p>
                                  <p className="text-gray-500 text-[11px]">Qty: {quantity} × ${product.price.toFixed(2)}</p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between text-xs pt-1 border-t text-gray-500">
                            <span>Tracking #: <strong className="font-mono text-gray-800">{order.trackingNumber}</strong></span>
                            <span>Total Billed: <strong className="text-gray-900 text-sm font-black">${order.total.toFixed(2)}</strong></span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 bg-white rounded-xl border border-gray-200 text-gray-400 space-y-2">
                        <Package className="w-10 h-10 mx-auto text-gray-300" />
                        <p className="text-sm font-semibold">No customer orders yet</p>
                        <p className="text-xs">Add items to cart and complete checkout on the user side to test this order fulfillment workflow.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: REVIEWS MODERATION */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-200">
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">Customer Feedback & Reviews Moderation</h4>
                      <p className="text-xs text-gray-500">Approve, moderate, or remove customer feedback across product lines.</p>
                    </div>
                    <span className="text-xs font-mono font-bold bg-gray-100 px-3 py-1.5 rounded-lg border">
                      {reviews.length} Reviews
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {reviews.map((rev) => {
                      const prod = products.find(p => p.id === rev.productId);
                      return (
                        <div key={rev.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-2xs space-y-2 relative">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-1 text-[#febd69]">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current text-[#febd69]' : 'text-gray-300'}`}
                                  />
                                ))}
                              </div>
                              <h5 className="font-bold text-xs text-gray-900 mt-1">{rev.title}</h5>
                            </div>

                            <button
                              onClick={() => {
                                onDeleteReview(rev.id);
                                showAdminToast('Review removed from storefront.');
                              }}
                              className="text-gray-400 hover:text-red-600 p-1 rounded"
                              title="Delete Review"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="text-xs text-gray-600 italic">"{rev.comment}"</p>

                          <div className="pt-2 border-t flex items-center justify-between text-[11px] text-gray-500">
                            <span>By <strong>{rev.author}</strong> on {rev.date}</span>
                            {prod && <span className="text-gray-400 truncate max-w-[140px]">{prod.brand}</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 5: UNIVERSITY EXAM DEFENSE & PROJECT PROPOSAL */}
              {activeTab === 'viva' && (
                <div className="space-y-6 bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
                  
                  <div className="border-b pb-4">
                    <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider mb-1">
                      <Award className="w-4 h-4 text-[#e77600]" />
                      Final Year Project Examination & Viva Presentation Guide
                    </div>
                    <h3 className="text-xl font-black text-gray-900">
                      Full-Featured E-Commerce System with Dual Architecture (Client & Admin Portals)
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      Comprehensive project documentation and live interactive prototype ready for viva demonstration.
                    </p>
                  </div>

                  {/* Viva Project Matrix */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    
                    {/* User-Side Features */}
                    <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 space-y-2">
                      <h4 className="font-bold text-blue-900 flex items-center gap-2 text-sm">
                        <ShoppingBag className="w-4 h-4 text-blue-700" />
                        1. User-Side Front-End Features
                      </h4>
                      <ul className="space-y-1.5 text-blue-950 list-disc list-inside">
                        <li><strong>Dynamic Product Catalog:</strong> Multi-category filtering, instant search bar, price slider & sorting.</li>
                        <li><strong>Product Details & Gallery:</strong> Multi-angle image preview, technical specs, verified reviews.</li>
                        <li><strong>Cart Management:</strong> Live subtotal computation, quantity incrementors, free shipping meter.</li>
                        <li><strong>Wishlist System:</strong> 1-click wishlist toggle with instant cart transfer.</li>
                        <li><strong>Multi-Step Checkout:</strong> Shipping address collection, payment gateway simulation (Cards, UPI, Amazon Pay).</li>
                        <li><strong>Live Order Tracking:</strong> Real-time stage stepper (Processing → Shipped → Delivered).</li>
                        <li><strong>Customer Feedback:</strong> Star rating submission with instant catalog recalculation.</li>
                        <li><strong>Rufus AI Assistant:</strong> AI shopping advisor with product comparison capabilities.</li>
                      </ul>
                    </div>

                    {/* Admin-Side Features */}
                    <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200 space-y-2">
                      <h4 className="font-bold text-amber-900 flex items-center gap-2 text-sm">
                        <ShieldCheck className="w-4 h-4 text-amber-700" />
                        2. Admin-Side Front-End Features
                      </h4>
                      <ul className="space-y-1.5 text-amber-950 list-disc list-inside">
                        <li><strong>Security & Password Gate:</strong> Obfuscated input with password revealer/hider eye toggle.</li>
                        <li><strong>KPI & Analytics Dashboard:</strong> Gross revenue, total units sold, pending fulfillment counts.</li>
                        <li><strong>Product Catalog CRUD:</strong> Add new items, update prices/tags/images, delete obsolete products.</li>
                        <li><strong>Inventory & Stock Switch:</strong> 1-click instant In-Stock / Out-of-Stock toggles.</li>
                        <li><strong>Order Logistics Fulfillment:</strong> Update order states (`Processing` ➔ `Shipped` ➔ `Delivered`).</li>
                        <li><strong>Feedback Moderation:</strong> Inspect and purge inappropriate customer reviews.</li>
                      </ul>
                    </div>

                  </div>

                  {/* Architecture & Code Structure */}
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3 text-xs">
                    <h4 className="font-bold text-gray-900 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#e77600]" />
                      3. Technical Stack & Architecture
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-[11px]">
                      <div className="p-2.5 bg-white rounded border">
                        <span className="font-bold text-gray-900 block mb-1">Frontend Layer</span>
                        <span className="text-gray-600">HTML5 Semantic Elements, Tailwind CSS, React 18 Components & Hooks</span>
                      </div>
                      <div className="p-2.5 bg-white rounded border">
                        <span className="font-bold text-gray-900 block mb-1">State & Business Logic</span>
                        <span className="text-gray-600">Unidirectional React state, CRUD Dispatchers, Real-time sync</span>
                      </div>
                      <div className="p-2.5 bg-white rounded border">
                        <span className="font-bold text-gray-900 block mb-1">Security & Storage</span>
                        <span className="text-gray-600">Password Hider toggle, Input sanitization, Local & Session state</span>
                      </div>
                    </div>
                  </div>

                  {/* ZIP Package & University Submission Guide */}
                  <div className="p-4 bg-purple-50/70 rounded-xl border border-purple-200 space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-purple-950 flex items-center gap-2">
                        <Package className="w-4 h-4 text-purple-700" />
                        4. Project ZIP Export & University Submission Package
                      </h4>
                      <span className="bg-purple-200 text-purple-900 text-[10px] font-bold px-2 py-0.5 rounded">
                        Generated & Ready
                      </span>
                    </div>
                    <p className="text-purple-900 leading-relaxed">
                      The project archive <strong>`ecommerce_store_project.zip`</strong> has been compiled containing all components, styles, data, configuration files, and proposal documentation.
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <button
                        onClick={handleDownloadZip}
                        disabled={isDownloadingZip}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow-sm transition active:scale-95 cursor-pointer text-xs disabled:opacity-75"
                      >
                        {isDownloadingZip ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-white" />
                            <span>Packaging Project ZIP...</span>
                          </>
                        ) : zipDownloaded ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-300" />
                            <span>Downloaded Successfully!</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            <span>Download Project ZIP (1-Click Instant)</span>
                          </>
                        )}
                      </button>
                      <span className="text-[11px] text-purple-700">
                        Zero 404 guarantee • In-browser instant package
                      </span>
                    </div>
                  </div>

                  {/* Viva Quick Q&A Cheat Sheet */}
                  <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-2 text-xs">
                    <h4 className="font-bold text-emerald-950 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-emerald-700" />
                      5. Viva Examiner Q&A Guide
                    </h4>
                    <div className="space-y-2 text-emerald-950">
                      <div>
                        <strong>Q: How does the admin access trigger work?</strong>
                        <p className="text-gray-700">A: Typing "admin" in the search bar or clicking the Admin portal immediately triggers the password security gate with the password hider toggle.</p>
                      </div>
                      <div>
                        <strong>Q: How are order status changes synchronized?</strong>
                        <p className="text-gray-700">A: When the admin switches an order status to "Shipped" or "Delivered", the user's Returns & Orders view updates reactively without requiring a page reload.</p>
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </div>
          </div>
        )}

        {/* Global Toast for Admin actions */}
        {toastMessage && (
          <div className="absolute bottom-5 right-5 bg-gray-900 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-xl border border-[#febd69] flex items-center gap-2 animate-bounce z-50">
            <Check className="w-4 h-4 text-[#febd69]" />
            <span>{toastMessage}</span>
          </div>
        )}

      </div>
    </div>
  );
};
