import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Truck, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 25;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white text-gray-900 h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 bg-[#131921] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#febd69]" />
            <h2 className="font-bold text-base">Your Amazon Shopping Cart</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-800 text-gray-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="bg-amber-50 p-3 border-b border-amber-200">
          <div className="flex items-center gap-1.5 text-xs text-amber-900 font-medium mb-1">
            <Truck className="w-4 h-4 text-[#e77600]" />
            {subtotal >= freeShippingThreshold ? (
              <span className="font-bold text-emerald-800 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Your order qualifies for FREE Prime Shipping!
              </span>
            ) : (
              <span>
                Add <b>${(freeShippingThreshold - subtotal).toFixed(2)}</b> more for <b>FREE Prime Shipping</b>
              </span>
            )}
          </div>
          <div className="w-full h-2 bg-amber-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#f08804] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 divide-y divide-gray-100">
          {cartItems.length > 0 ? (
            cartItems.map(({ product, quantity }) => (
              <div key={product.id} className="pt-3 first:pt-0 flex gap-3 items-start">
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
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-1 bg-gray-100 rounded px-1.5 py-0.5 border border-gray-300">
                      <label className="text-[10px] text-gray-600 font-semibold">Qty:</label>
                      <select
                        value={quantity}
                        onChange={(e) => onUpdateQuantity(product.id, Number(e.target.value))}
                        className="text-xs bg-transparent font-bold text-gray-800 outline-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 10].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      onClick={() => onRemoveItem(product.id)}
                      className="text-gray-400 hover:text-red-600 p-1 rounded transition-colors cursor-pointer"
                      title="Delete Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-gray-500 space-y-2">
              <ShoppingBag className="w-12 h-12 mx-auto text-gray-300" />
              <p className="text-sm font-semibold">Your Amazon Cart is empty.</p>
              <p className="text-xs text-gray-400">Explore our featured products and deals!</p>
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-gray-700">Subtotal ({cartItems.reduce((a, b) => a + b.quantity, 0)} items):</span>
              <span className="font-black text-gray-900 text-lg">${subtotal.toFixed(2)}</span>
            </div>

            <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input type="checkbox" className="rounded text-[#e77600] focus:ring-[#e77600]" />
              <span>This order contains a gift</span>
            </label>

            <button
              onClick={onProceedToCheckout}
              className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold py-3 rounded-full shadow transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
