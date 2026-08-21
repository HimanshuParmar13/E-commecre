import React from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistProducts: Product[];
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onRemoveFromWishlist: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  wishlistProducts,
  onClose,
  onAddToCart,
  onRemoveFromWishlist,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white text-gray-900 h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 bg-[#131921] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            <h2 className="font-bold text-base">Your Amazon Wishlist</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-800 text-gray-300 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 divide-y divide-gray-100">
          {wishlistProducts.length > 0 ? (
            wishlistProducts.map((product) => (
              <div key={product.id} className="pt-3 first:pt-0 flex gap-3 items-center">
                <img
                  src={product.images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';
                  }}
                  className="w-16 h-16 object-contain rounded border border-gray-200 p-1 bg-white shrink-0"
                />

                <div className="flex-1 space-y-1">
                  <h4 className="text-xs font-semibold text-gray-900 line-clamp-2 leading-tight">
                    {product.title}
                  </h4>
                  <div className="text-xs font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-2xs flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                    </button>

                    <button
                      onClick={() => onRemoveFromWishlist(product)}
                      className="text-gray-400 hover:text-red-600 p-1 rounded transition-colors cursor-pointer"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-gray-500 space-y-2">
              <Heart className="w-12 h-12 mx-auto text-gray-300" />
              <p className="text-sm font-semibold">Your Wishlist is empty.</p>
              <p className="text-xs text-gray-400">Save items you like by clicking the heart icon on any product.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
