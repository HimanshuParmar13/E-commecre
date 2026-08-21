import React from 'react';
import { Star, Heart, Check, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isInWishlist: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isInWishlist,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const dollars = Math.floor(product.price);
  const cents = Math.round((product.price - dollars) * 100).toString().padStart(2, '0');

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3.5 flex flex-col justify-between hover:shadow-xl transition-all duration-200 relative group">
      
      {/* Top Badges & Wishlist heart */}
      <div className="flex items-center justify-between mb-2">
        {product.isBestSeller ? (
          <span className="bg-[#e67a00] text-white text-[10px] font-bold px-2 py-0.5 rounded-xs tracking-tight uppercase">
            #1 Best Seller
          </span>
        ) : product.isChoice ? (
          <span className="bg-[#0f1111] text-white text-[10px] font-bold px-2 py-0.5 rounded-xs flex items-center gap-1">
            <span className="text-[#febd69]">Amazon's</span> Choice
          </span>
        ) : (
          <div />
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`p-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer ${
            isInWishlist ? 'text-red-500 fill-red-500' : 'text-gray-400 hover:text-red-500'
          }`}
          title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Product Image */}
      <div 
        onClick={() => onQuickView(product)}
        className="relative w-full aspect-square mb-3 overflow-hidden rounded cursor-pointer flex items-center justify-center bg-gray-50"
      >
        <img
          src={product.images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'}
          alt={product.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';
          }}
          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
        />

        {/* Quick View Hover overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-white text-gray-900 font-bold text-xs px-3 py-1.5 rounded shadow flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> Quick View
          </span>
        </div>
      </div>

      {/* Title & Brand */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] text-gray-500 font-medium block mb-0.5">{product.brand}</span>
          <h3 
            onClick={() => onQuickView(product)}
            className="text-xs sm:text-sm font-semibold text-gray-900 line-clamp-2 hover:text-[#c45500] cursor-pointer leading-snug mb-1.5"
            title={product.title}
          >
            {product.title}
          </h3>

          {/* Star Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : i < product.rating
                      ? 'fill-amber-200 text-amber-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-[#007185] hover:underline cursor-pointer">
              {product.rating}
            </span>
            <span className="text-[11px] text-gray-500">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          {/* Deal tag if present */}
          {product.isDeal && product.dealDiscount && (
            <div className="flex items-center gap-1.5 mb-1">
              <span className="bg-[#cc0c39] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                {product.dealDiscount}% off
              </span>
              <span className="text-[11px] font-bold text-[#cc0c39]">Limited time deal</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-1.5 mb-1">
            <div className="text-gray-900 font-black flex items-start">
              <span className="text-xs font-semibold mt-0.5">$</span>
              <span className="text-xl font-bold leading-none">{dollars}</span>
              <span className="text-xs font-semibold mt-0.5">{cents}</span>
            </div>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-500 line-through">
                List: ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Prime Delivery */}
          {product.isPrime && (
            <div className="flex items-center gap-1 text-[11px] text-gray-600 mb-2">
              <span className="font-extrabold italic text-[#00a8e1]">prime</span>
              <span>FREE One-Day</span>
            </div>
          )}
        </div>

        {/* Add to Cart Button */}
        <div className="pt-2">
          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-semibold text-xs py-2 px-3 rounded-full shadow-xs hover:shadow transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-gray-900" />
            <span>Add to Cart</span>
          </button>
        </div>

      </div>

    </div>
  );
};
