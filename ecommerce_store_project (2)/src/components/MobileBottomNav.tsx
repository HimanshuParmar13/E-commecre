import React from 'react';
import { Home, Search, Heart, Package, ShoppingCart, Sparkles, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface MobileBottomNavProps {
  cartItems: CartItem[];
  wishlistCount: number;
  ordersCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
  onOpenAssistant: () => void;
  onOpenAdmin: () => void;
  onGoHome: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  cartItems,
  wishlistCount,
  ordersCount,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
  onOpenAssistant,
  onOpenAdmin,
  onGoHome,
}) => {
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav 
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#131921]/95 backdrop-blur-md text-gray-300 border-t border-gray-800 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.3)] select-none"
    >
      <div className="grid grid-cols-6 h-14 items-center px-1">
        {/* Home */}
        <button
          onClick={onGoHome}
          className="flex flex-col items-center justify-center h-full text-[10px] font-medium text-gray-300 hover:text-white transition-colors cursor-pointer active:scale-95"
        >
          <Home className="w-5 h-5 text-[#febd69]" />
          <span className="mt-0.5">Home</span>
        </button>

        {/* Rufus AI */}
        <button
          onClick={onOpenAssistant}
          className="flex flex-col items-center justify-center h-full text-[10px] font-medium text-gray-300 hover:text-[#febd69] transition-colors cursor-pointer active:scale-95"
        >
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
          <span className="mt-0.5">Rufus AI</span>
        </button>

        {/* Wishlist */}
        <button
          onClick={onOpenWishlist}
          className="flex flex-col items-center justify-center h-full text-[10px] font-medium text-gray-300 hover:text-white transition-colors cursor-pointer active:scale-95 relative"
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="mt-0.5">Wishlist</span>
        </button>

        {/* Orders */}
        <button
          onClick={onOpenOrders}
          className="flex flex-col items-center justify-center h-full text-[10px] font-medium text-gray-300 hover:text-white transition-colors cursor-pointer active:scale-95 relative"
        >
          <div className="relative">
            <Package className="w-5 h-5" />
            {ordersCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#febd69] text-gray-950 text-[9px] font-bold px-1 rounded-full flex items-center justify-center">
                {ordersCount}
              </span>
            )}
          </div>
          <span className="mt-0.5">Orders</span>
        </button>

        {/* Cart */}
        <button
          onClick={onOpenCart}
          className="flex flex-col items-center justify-center h-full text-[10px] font-medium text-gray-300 hover:text-white transition-colors cursor-pointer active:scale-95 relative"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#f08804] text-gray-950 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {totalCartCount}
              </span>
            )}
          </div>
          <span className="mt-0.5">Cart</span>
        </button>

        {/* Admin */}
        <button
          onClick={onOpenAdmin}
          className="flex flex-col items-center justify-center h-full text-[10px] font-bold text-[#febd69] hover:text-amber-200 transition-colors cursor-pointer active:scale-95"
        >
          <ShieldCheck className="w-5 h-5 text-[#febd69]" />
          <span className="mt-0.5">Admin</span>
        </button>
      </div>
    </nav>
  );
};
