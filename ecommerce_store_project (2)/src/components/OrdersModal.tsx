import React from 'react';
import { X, Package, Clock, Truck, CheckCircle, ExternalLink } from 'lucide-react';
import { Order } from '../types';

interface OrdersModalProps {
  isOpen: boolean;
  orders: Order[];
  onClose: () => void;
}

export const OrdersModal: React.FC<OrdersModalProps> = ({ isOpen, orders, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3">
      <div className="bg-white text-gray-900 rounded-lg max-w-3xl w-full p-6 shadow-2xl relative my-auto border border-gray-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-[#e77600]" />
            <h2 className="text-base font-bold text-gray-900">Your Amazon Orders</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-500 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders List */}
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-2xs">
                
                {/* Order Meta Header */}
                <div className="bg-gray-100 px-4 py-2.5 flex flex-wrap items-center justify-between text-xs text-gray-700 gap-2 border-b border-gray-200">
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">ORDER PLACED</span>
                      <span className="font-semibold text-gray-900">{order.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">TOTAL</span>
                      <span className="font-bold text-gray-900">${order.total.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase block">SHIP TO</span>
                      <span className="font-semibold text-gray-900">{order.shippingAddress.fullName}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-500 uppercase block">ORDER #</span>
                    <span className="font-mono font-bold text-gray-900">{order.id}</span>
                  </div>
                </div>

                {/* Order Details Body */}
                <div className="p-4 space-y-4">
                  {/* Tracking Timeline Stepper */}
                  <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-gray-900 flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#e77600]" />
                        Status: <span className="text-[#e77600] font-black">{order.status}</span>
                      </span>
                      <span className="text-gray-500 font-mono text-[11px]">Tracking: {order.trackingNumber}</span>
                    </div>

                    {/* Progress Steps */}
                    <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-bold pt-1">
                      {['Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, idx) => {
                        const stepOrder = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
                        const currentIdx = stepOrder.indexOf(order.status);
                        const isCompleted = currentIdx >= idx;
                        const isCurrent = currentIdx === idx;

                        return (
                          <div key={step} className="space-y-1">
                            <div className={`h-1.5 rounded-full transition-colors ${
                              isCompleted ? 'bg-emerald-500' : 'bg-gray-200'
                            }`} />
                            <span className={`${
                              isCurrent ? 'text-emerald-700 font-black underline' : 
                              isCompleted ? 'text-emerald-600' : 'text-gray-400'
                            }`}>
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {order.items.map(({ product, quantity }) => (
                      <div key={product.id} className="py-2.5 first:pt-0 flex gap-3 items-center">
                        <img
                          src={product.images[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';
                          }}
                          className="w-12 h-12 object-contain rounded border border-gray-200 p-1 bg-white shrink-0"
                        />
                        <div className="flex-1 text-xs">
                          <h4 className="font-semibold text-gray-900 line-clamp-1">{product.title}</h4>
                          <span className="text-gray-500">Qty: {quantity} | ${product.price.toFixed(2)} each</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-xs text-gray-900">${(product.price * quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500 space-y-2">
              <Package className="w-12 h-12 mx-auto text-gray-300" />
              <p className="text-sm font-semibold">You haven't placed any orders yet.</p>
              <p className="text-xs text-gray-400">Order history will appear here once you make a purchase.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
