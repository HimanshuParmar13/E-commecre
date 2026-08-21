import React, { useState } from 'react';
import { Search, ShoppingCart, MapPin, Heart, Package, ChevronDown, Sparkles, ShieldCheck, Download, Check, Loader2 } from 'lucide-react';
import { CartItem } from '../types';
import { downloadProjectZip } from '../utils/downloadZip';

interface HeaderProps {
  cartItems: CartItem[];
  wishlistCount: number;
  ordersCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
  onOpenAssistant: () => void;
  onOpenCategoryDrawer: () => void;
  onOpenAdmin: () => void;
  shippingCity: string;
  setShippingCity: (city: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  wishlistCount,
  ordersCount,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
  onOpenAssistant,
  onOpenCategoryDrawer,
  onOpenAdmin,
  shippingCity,
  setShippingCity
}) => {
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [tempCity, setTempCity] = useState(shippingCity);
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

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().toLowerCase() === 'admin') {
      onOpenAdmin();
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (searchQuery.trim().toLowerCase() === 'admin') {
        onOpenAdmin();
      }
    }
  };

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempCity.trim()) {
      setShippingCity(tempCity.trim());
      setShowLocationModal(false);
    }
  };

  return (
    <header className="bg-[#131921] text-white sticky top-0 z-40 select-none shadow-md">
      {/* Top Navbar */}
      <div className="max-w-[1500px] mx-auto px-3 py-2 flex items-center justify-between gap-2 md:gap-4">
        
        {/* Amazon Logo */}
        <div className="flex items-center gap-1 cursor-pointer p-1.5 rounded border border-transparent hover:border-white transition-colors"
             onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
          <div className="flex flex-col items-start leading-none">
            <span className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center">
              amazon<span className="text-[#febd69] font-bold text-lg md:text-xl">.com</span>
            </span>
            <div className="w-16 h-1.5 bg-[#febd69] rounded-full mt-[-2px] clip-smile"></div>
          </div>
        </div>

        {/* Deliver to address */}
        <button
          onClick={() => setShowLocationModal(true)}
          className="hidden sm:flex items-center gap-1.5 p-1.5 rounded border border-transparent hover:border-white text-left transition-colors cursor-pointer"
          title="Change delivery location"
        >
          <MapPin className="w-4 h-4 text-[#febd69] shrink-0 mt-2" />
          <div className="text-xs">
            <span className="text-gray-300 block text-[11px] leading-tight">Deliver to</span>
            <span className="font-bold text-white text-xs truncate max-w-[100px] block">{shippingCity}</span>
          </div>
        </button>

        {/* Search Bar */}
        <div className="flex-1 flex items-center max-w-3xl">
          <div className="flex w-full rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#febd69]">
            {/* Category select inside search */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs py-2 px-2 border-r border-gray-300 outline-none cursor-pointer hidden md:block max-w-[130px] truncate"
            >
              <option value="all">All Departments</option>
              <option value="electronics">Electronics</option>
              <option value="wearables">Wearables</option>
              <option value="home-kitchen">Home & Kitchen</option>
              <option value="computers">Computers</option>
              <option value="furniture">Furniture</option>
            </select>

            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search Amazon products, brands, or type 'admin'..."
              className="w-full py-2 px-3 text-sm text-gray-900 bg-white outline-none placeholder-gray-500"
            />

            <button
              type="button"
              onClick={() => {
                if (searchQuery.trim().toLowerCase() === 'admin') {
                  onOpenAdmin();
                }
              }}
              className="bg-[#febd69] hover:bg-[#f3a847] text-gray-900 px-4 py-2 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-gray-900" />
            </button>
          </div>
        </div>

        {/* Rufus AI Shopping Assistant button */}
        <button
          onClick={onOpenAssistant}
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-[#febd69] bg-[#232f3e] hover:bg-[#37475a] text-[#febd69] font-medium text-xs transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#febd69] animate-pulse" />
          <span>Ask Rufus AI</span>
        </button>

        {/* Action Items */}
        <div className="flex items-center gap-1 md:gap-3">
          
          {/* Direct In-Memory Instant Download ZIP Button (0% 404 risk) */}
          <button
            onClick={handleDownloadZip}
            disabled={isDownloadingZip}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-sm active:scale-95 cursor-pointer text-xs disabled:opacity-75"
            title="Download full error-free project source code as .ZIP"
          >
            {isDownloadingZip ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                <span className="hidden sm:inline">Packaging...</span>
              </>
            ) : zipDownloaded ? (
              <>
                <Check className="w-3.5 h-3.5 text-white" />
                <span className="hidden sm:inline">Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-white" />
                <span className="hidden sm:inline">Download ZIP</span>
                <span className="sm:hidden">ZIP</span>
              </>
            )}
          </button>

          {/* Admin / Exam Portal Trigger */}
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1 px-2 py-1.5 rounded bg-amber-500/10 hover:bg-amber-500/20 text-[#febd69] border border-[#febd69]/40 transition-colors cursor-pointer text-xs font-bold"
            title="Open Admin Panel & University Exam Mode (or type 'admin' in search)"
          >
            <ShieldCheck className="w-4 h-4 text-[#febd69]" />
            <span className="hidden sm:inline">Admin Panel</span>
          </button>

          {/* Wishlist */}
          <button
            onClick={onOpenWishlist}
            className="flex items-center gap-1 p-1.5 rounded border border-transparent hover:border-white transition-colors cursor-pointer relative"
            title="Saved Wishlist"
          >
            <Heart className="w-5 h-5 text-gray-200" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
            <span className="hidden xl:inline text-xs font-bold text-gray-200">Wishlist</span>
          </button>

          {/* Orders */}
          <button
            onClick={onOpenOrders}
            className="flex flex-col text-xs p-1.5 rounded border border-transparent hover:border-white transition-colors cursor-pointer"
          >
            <span className="text-gray-300 text-[11px] leading-tight">Returns</span>
            <span className="font-bold text-white text-xs flex items-center gap-0.5">
              & Orders
              {ordersCount > 0 && (
                <span className="bg-[#febd69] text-gray-900 text-[10px] font-bold px-1 rounded-full ml-0.5">
                  {ordersCount}
                </span>
              )}
            </span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="flex items-center p-1.5 rounded border border-transparent hover:border-white transition-colors cursor-pointer relative"
          >
            <div className="relative flex items-center">
              <ShoppingCart className="w-8 h-8 text-white" />
              <span className="absolute -top-1 left-3 bg-[#f08804] text-gray-900 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                {totalCartCount}
              </span>
            </div>
            <span className="hidden sm:inline font-bold text-xs mt-2 ml-1">Cart</span>
          </button>

        </div>

      </div>

      {/* Delivery Location Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white text-gray-900 rounded-lg max-w-sm w-full p-5 shadow-2xl">
            <h3 className="font-bold text-lg mb-2 text-gray-900">Choose your location</h3>
            <p className="text-xs text-gray-600 mb-4">
              Delivery options and speeds may vary based on your location.
            </p>
            <form onSubmit={handleLocationSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  City / Zip Code
                </label>
                <input
                  type="text"
                  value={tempCity}
                  onChange={(e) => setTempCity(e.target.value)}
                  placeholder="e.g. New York, NY 10001"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-[#e77600] outline-none"
                  autoFocus
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLocationModal(false)}
                  className="px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 rounded shadow-xs"
                >
                  Apply
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
