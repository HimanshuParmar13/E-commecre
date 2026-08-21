import React, { useState } from 'react';
import { X, Star, ShieldCheck, Truck, RefreshCw, Heart, ShoppingCart, Check, ThumbsUp, MessageSquare } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  reviews: Review[];
  isInWishlist: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  onOpenReviewModal: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  reviews,
  isInWishlist,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onOpenReviewModal,
}) => {
  if (!product) return null;

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');

  const productReviews = reviews.filter((r) => r.productId === product.id);

  const dollars = Math.floor(product.price);
  const cents = Math.round((product.price - dollars) * 100).toString().padStart(2, '0');

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white text-gray-900 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative my-auto border border-gray-200">
        
        {/* Sticky Header with Close Button */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-10">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            {product.categoryLabel}
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          
          {/* Main Grid: Images + Details + Buy Box */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Column 1: Image Gallery */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-full aspect-square bg-gray-50 rounded-lg border border-gray-200 p-4 flex items-center justify-center mb-3">
                <img
                  src={product.images[selectedImageIdx] || product.images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';
                  }}
                  className="max-h-80 w-auto object-contain transition-all duration-300"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto p-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-14 h-14 rounded border p-1 bg-gray-50 cursor-pointer transition-all ${
                      selectedImageIdx === idx ? 'border-[#e77600] ring-2 ring-[#e77600]/30' : 'border-gray-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt="" 
                      referrerPolicy="no-referrer" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';
                      }}
                      className="w-full h-full object-contain" 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Details & Description */}
            <div className="md:col-span-4 space-y-3">
              <div>
                <a href="#brand" className="text-xs font-bold text-[#007185] hover:underline">
                  Visit the {product.brand} Store
                </a>
                <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-tight mt-1">
                  {product.title}
                </h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#007185]">{product.rating}</span>
                <span className="text-xs text-gray-500">({product.reviewCount.toLocaleString()} ratings)</span>
              </div>

              {/* Price & Deal Banner */}
              <div className="space-y-1">
                {product.isDeal && (
                  <div className="flex items-center gap-2">
                    <span className="bg-[#cc0c39] text-white text-xs font-bold px-2 py-0.5 rounded">
                      -{product.dealDiscount}%
                    </span>
                    <span className="text-xs font-bold text-[#cc0c39] uppercase tracking-wider">Limited time deal</span>
                  </div>
                )}

                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-900">${dollars}</span>
                  <span className="text-sm font-bold text-gray-900">{cents}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs text-gray-500 line-through ml-2">
                      Was: ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {product.isPrime && (
                  <div className="flex items-center gap-1 text-xs text-gray-700">
                    <span className="font-extrabold italic text-[#00a8e1]">prime</span>
                    <span className="font-semibold text-gray-800">One-Day Delivery & FREE Returns</span>
                  </div>
                )}
              </div>

              {/* Feature Bullet Points */}
              <div className="pt-2">
                <h3 className="font-bold text-xs text-gray-900 mb-1.5 uppercase tracking-wide">About this item</h3>
                <ul className="space-y-1.5 text-xs text-gray-700 list-disc list-inside">
                  {product.features.map((feat, i) => (
                    <li key={i} className="leading-snug">{feat}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 3: Buy Box */}
            <div className="md:col-span-3">
              <div className="border border-gray-300 rounded-lg p-4 bg-gray-50/50 space-y-3 shadow-xs">
                
                <div className="text-xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </div>

                <div className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> In Stock
                </div>

                <div className="text-xs text-gray-600 space-y-1 border-t border-b border-gray-200 py-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Ships from</span>
                    <span className="font-medium text-gray-800">Amazon.com</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sold by</span>
                    <span className="font-medium text-gray-800">{product.brand} Direct</span>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Quantity:</label>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs bg-white font-semibold"
                  >
                    {[1, 2, 3, 4, 5, 10].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => onAddToCart(product, quantity)}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold text-xs py-2.5 rounded-full shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>

                {/* Buy Now */}
                <button
                  onClick={() => onBuyNow(product, quantity)}
                  className="w-full bg-[#ffa41c] hover:bg-[#fa8900] text-gray-900 font-bold text-xs py-2.5 rounded-full shadow-xs transition-colors cursor-pointer"
                >
                  Buy Now
                </button>

                {/* Add to Wishlist */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`w-full border text-xs font-semibold py-2 rounded-full transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                    isInWishlist
                      ? 'border-red-500 text-red-600 bg-red-50'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-current' : ''}`} />
                  <span>{isInWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <div className="pt-2 text-[11px] text-gray-500 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
                  <span>Secure Transaction</span>
                </div>

              </div>
            </div>

          </div>

          {/* Specifications Table */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-bold text-sm text-gray-900 mb-3">Technical Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="flex justify-between border-b border-gray-100 py-1.5">
                  <span className="text-gray-500 font-medium">{key}</span>
                  <span className="text-gray-900 font-semibold">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-base text-gray-900">Verified Customer Reviews</h3>
                <p className="text-xs text-gray-500">Read what Amazon customers think about this product</p>
              </div>

              <button
                onClick={() => onOpenReviewModal(product)}
                className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 font-bold text-xs px-4 py-2 rounded-md shadow-2xs flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-gray-600" />
                <span>Write a Review</span>
              </button>
            </div>

            <div className="space-y-4">
              {productReviews.length > 0 ? (
                productReviews.map((rev) => (
                  <div key={rev.id} className="border border-gray-200 rounded-lg p-4 space-y-2 bg-gray-50/30">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-gray-900">{rev.author}</span>
                      <span className="text-[11px] text-gray-500">{rev.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating ? 'fill-amber-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-bold text-xs text-gray-900">{rev.title}</span>
                    </div>

                    {rev.verified && (
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                        Verified Purchase
                      </span>
                    )}

                    <p className="text-xs text-gray-700 leading-relaxed">{rev.comment}</p>

                    <div className="pt-1 flex items-center gap-2 text-[11px] text-gray-500">
                      <button className="flex items-center gap-1 hover:text-gray-900 cursor-pointer">
                        <ThumbsUp className="w-3 h-3" /> Helpful ({rev.helpfulCount})
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-500 italic">No reviews written yet. Be the first to write one!</p>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
