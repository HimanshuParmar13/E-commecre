import React, { useState } from 'react';
import { Product, Review, CartItem, Order, FilterOptions } from './types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from './data/products';
import { Header } from './components/Header';
import { SubNav } from './components/SubNav';
import { HeroCarousel } from './components/HeroCarousel';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersModal } from './components/OrdersModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { ReviewModal } from './components/ReviewModal';
import { AiAssistant } from './components/AiAssistant';
import { CategoryDrawer } from './components/CategoryDrawer';
import { AdminModal } from './components/AdminModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Check, ShoppingBag, Heart, Sparkles, Truck, Shield, ShieldCheck, Key, Download } from 'lucide-react';
import { downloadProjectZip } from './utils/downloadZip';

const INITIAL_SAMPLE_ORDERS: Order[] = [
  {
    id: '114-7892341-9023412',
    date: 'August 18, 2026',
    items: [{ product: INITIAL_PRODUCTS[1], quantity: 1 }],
    shippingAddress: {
      fullName: 'Alex Vance (Sample Customer)',
      street: '742 Evergreen Terrace',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA'
    },
    paymentMethod: { type: 'card', cardNumber: '•••• 4242' },
    subtotal: 179.99,
    tax: 14.40,
    shippingFee: 0,
    total: 194.39,
    status: 'Shipped',
    estimatedDelivery: 'Tomorrow by 8 PM',
    trackingNumber: 'TBA9048219482'
  }
];

export default function App() {
  // Application state
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    // Initial demo cart item
    { product: INITIAL_PRODUCTS[0], quantity: 1 }
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-2']);
  const [orders, setOrders] = useState<Order[]>(INITIAL_SAMPLE_ORDERS);
  const [shippingCity, setShippingCity] = useState('New York, NY');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [primeOnly, setPrimeOnly] = useState(false);
  const [dealsOnly, setDealsOnly] = useState(false);

  const [filters, setFilters] = useState<FilterOptions>({
    category: 'all',
    searchQuery: '',
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
    primeOnly: false,
    dealsOnly: false,
    sortBy: 'featured',
  });

  // UI Modal Controls
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isCategoryDrawerOpen, setIsCategoryDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(true);

  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);
  const [productToReview, setProductToReview] = useState<Product | null>(null);

  // Toast Notification
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    showToast(`Added "${product.title.slice(0, 32)}..." to Cart!`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleBuyNow = (product: Product, quantity = 1) => {
    handleAddToCart(product, quantity);
    setSelectedProductDetail(null);
    setIsCheckoutOpen(true);
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast(`Removed from Wishlist`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Saved to Wishlist!`);
        return [...prev, product.id];
      }
    });
  };

  // Order Completion
  const handleCompleteOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  // Review Submission
  const handleSubmitReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
    showToast(`Thank you! Review submitted for verification.`);
  };

  // Admin Operations (CRUD)
  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const handleDeleteReview = (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  };

  // Keep grid filters synced with navbar search/category controls
  const activeFilters: FilterOptions = {
    ...filters,
    category: selectedCategory,
    searchQuery: searchQuery,
    primeOnly: primeOnly,
    dealsOnly: dealsOnly,
  };

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 flex flex-col antialiased">
      
      {/* Top Header */}
      <Header
        cartItems={cartItems}
        wishlistCount={wishlistIds.length}
        ordersCount={orders.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenCategoryDrawer={() => setIsCategoryDrawerOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        shippingCity={shippingCity}
        setShippingCity={setShippingCity}
      />

      {/* University Exam Demo Floating Assistant Bar */}
      <div className="bg-[#232f3e] border-b border-amber-500/40 text-gray-200 px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="bg-[#febd69] text-gray-950 font-black text-[10px] uppercase px-2 py-0.5 rounded">
            Exam Prototype
          </span>
          <span className="text-gray-300">
            Type <strong className="text-[#febd69] font-mono">admin</strong> in the search bar or click to open the password-protected Admin Console.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1 bg-[#febd69] hover:bg-[#f3a847] text-gray-900 font-bold rounded text-xs transition cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-gray-900" />
            <span>Open Admin Panel (Key: admin123)</span>
          </button>
        </div>
      </div>

      {/* Sub Navigation Bar */}
      <SubNav
        onOpenCategoryDrawer={() => setIsCategoryDrawerOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        primeOnly={primeOnly}
        setPrimeOnly={setPrimeOnly}
        dealsOnly={dealsOnly}
        setDealsOnly={setDealsOnly}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Main Content Area */}
      <div className="flex-1 space-y-2 pb-12">
        
        {/* Hero Carousel */}
        <HeroCarousel onExploreDeals={() => setDealsOnly(true)} />

        {/* Value Proposition Banners */}
        <div className="max-w-[1500px] mx-auto px-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-3.5 rounded-lg border border-gray-200 text-xs text-gray-700 shadow-2xs">
            <div className="flex items-center gap-2.5 justify-center sm:justify-start">
              <Truck className="w-5 h-5 text-[#e77600] shrink-0" />
              <div>
                <span className="font-bold text-gray-900 block">Fast, FREE Prime Delivery</span>
                <span className="text-[11px] text-gray-500">On millions of items with Prime</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 justify-center sm:justify-start border-t sm:border-t-0 sm:border-l border-gray-200 pt-2 sm:pt-0 sm:pl-4">
              <Shield className="w-5 h-5 text-[#e77600] shrink-0" />
              <div>
                <span className="font-bold text-gray-900 block">100% Purchase Protection</span>
                <span className="text-[11px] text-gray-500">A-to-z Guarantee on all orders</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 justify-center sm:justify-start border-t sm:border-t-0 sm:border-l border-gray-200 pt-2 sm:pt-0 sm:pl-4">
              <Sparkles className="w-5 h-5 text-[#e77600] shrink-0" />
              <div>
                <span className="font-bold text-gray-900 block">Rufus AI Shopping Expert</span>
                <span className="text-[11px] text-gray-500">Ask questions, compare products</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Catalog & Sidebar Filters */}
        <ProductGrid
          products={products}
          wishlistIds={wishlistIds}
          filters={activeFilters}
          setFilters={setFilters}
          onAddToCart={(prod) => handleAddToCart(prod)}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(prod) => setSelectedProductDetail(prod)}
        />

      </div>

      {/* Amazon Footer */}
      <footer className="bg-[#131921] text-gray-300 text-xs select-none">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-full py-3 bg-[#37475a] hover:bg-[#485769] text-white font-bold text-center cursor-pointer transition-colors"
        >
          Back to top
        </button>

        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold text-white mb-2 text-sm">Get to Know Us</h4>
            <ul className="space-y-1 text-gray-400">
              <li><a href="#about" className="hover:underline">Careers</a></li>
              <li><a href="#blog" className="hover:underline">Blog</a></li>
              <li><a href="#amazon" className="hover:underline">About Amazon</a></li>
              <li><a href="#investor" className="hover:underline">Investor Relations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-2 text-sm">Make Money with Us</h4>
            <ul className="space-y-1 text-gray-400">
              <li><a href="#sell" className="hover:underline">Sell products on Amazon</a></li>
              <li><a href="#affiliate" className="hover:underline">Become an Affiliate</a></li>
              <li><a href="#advertise" className="hover:underline">Advertise Your Products</a></li>
              <li><a href="#publish" className="hover:underline">Self-Publish with Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-2 text-sm">Amazon Payment Products</h4>
            <ul className="space-y-1 text-gray-400">
              <li><a href="#card" className="hover:underline">Amazon Business Card</a></li>
              <li><a href="#points" className="hover:underline">Shop with Points</a></li>
              <li><a href="#reload" className="hover:underline">Reload Your Balance</a></li>
              <li><a href="#currency" className="hover:underline">Amazon Currency Converter</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-2 text-sm">Administration & Exam</h4>
            <ul className="space-y-1.5 text-gray-400">
              <li>
                <button
                  onClick={() => setIsAdminOpen(true)}
                  className="text-[#febd69] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#febd69]" />
                  Admin Console Login
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    downloadProjectZip('ecommerce_store_project.zip');
                    showToast('Project ZIP downloaded successfully to your device!');
                  }}
                  className="text-emerald-400 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  Download Complete Project ZIP
                </button>
              </li>
              <li><a href="#orders" onClick={(e) => { e.preventDefault(); setIsOrdersOpen(true); }} className="hover:underline">Returns & Orders</a></li>
              <li><a href="#help" onClick={(e) => { e.preventDefault(); setIsAssistantOpen(true); }} className="hover:underline">Rufus AI Customer Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 py-6 text-center text-gray-500 text-[11px] space-y-1">
          <p>© 2026, Full-Featured E-Commerce Application with Admin & Customer Portals.</p>
          <p>Ready for University Examination Live Demonstration.</p>
        </div>
      </footer>

      {/* MODALS & DRAWERS */}
      
      {/* Admin Panel Modal (Triggered on 'admin' search or button) */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onLogout={() => {
          setIsAdminOpen(false);
          showToast('Logged out of Admin Session. Returned to Customer Storefront.');
        }}
        products={products}
        orders={orders}
        reviews={reviews}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onDeleteReview={handleDeleteReview}
      />
      
      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProductDetail}
        reviews={reviews}
        isInWishlist={selectedProductDetail ? wishlistIds.includes(selectedProductDetail.id) : false}
        onClose={() => setSelectedProductDetail(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
        onOpenReviewModal={(prod) => {
          setSelectedProductDetail(null);
          setProductToReview(prod);
        }}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        cartItems={cartItems}
        shippingCity={shippingCity}
        onClose={() => setIsCheckoutOpen(false)}
        onCompleteOrder={handleCompleteOrder}
      />

      {/* Orders History Modal */}
      <OrdersModal
        isOpen={isOrdersOpen}
        orders={orders}
        onClose={() => setIsOrdersOpen(false)}
      />

      {/* Saved Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistProducts={wishlistProducts}
        onClose={() => setIsWishlistOpen(false)}
        onAddToCart={(prod) => {
          handleAddToCart(prod);
          handleToggleWishlist(prod);
        }}
        onRemoveFromWishlist={handleToggleWishlist}
      />

      {/* Write Customer Review Modal */}
      <ReviewModal
        product={productToReview}
        onClose={() => setProductToReview(null)}
        onSubmitReview={handleSubmitReview}
      />

      {/* Rufus AI Shopping Assistant Drawer */}
      <AiAssistant
        isOpen={isAssistantOpen}
        products={products}
        onClose={() => setIsAssistantOpen(false)}
        onSelectProduct={(prod) => setSelectedProductDetail(prod)}
      />

      {/* Category Navigation Drawer */}
      <CategoryDrawer
        isOpen={isCategoryDrawerOpen}
        onClose={() => setIsCategoryDrawerOpen(false)}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
      />

      {/* Mobile Sticky Bottom Navigation for Phones & Small Tablets (iOS & Android) */}
      <MobileBottomNav
        cartItems={cartItems}
        wishlistCount={wishlistIds.length}
        ordersCount={orders.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onGoHome={() => {
          setSelectedCategory('all');
          setSearchQuery('');
          setPrimeOnly(false);
          setDealsOnly(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-18 md:bottom-5 right-5 z-50 bg-[#131921] text-white text-xs font-semibold px-4 py-3 rounded-lg shadow-2xl border border-[#febd69] flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-[#febd69]" />
          <span>{toast}</span>
        </div>
      )}

    </div>
  );
}
