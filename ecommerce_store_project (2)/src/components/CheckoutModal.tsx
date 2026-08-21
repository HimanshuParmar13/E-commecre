import React, { useState } from 'react';
import { X, Check, ShieldCheck, CreditCard, Truck, PackageCheck, Clock, MapPin } from 'lucide-react';
import { CartItem, Order, ShippingAddress, PaymentMethod } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  cartItems: CartItem[];
  shippingCity: string;
  onClose: () => void;
  onCompleteOrder: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  cartItems,
  shippingCity,
  onClose,
  onCompleteOrder,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: 'John Doe',
    street: '123 Tech Park Ave, Suite 400',
    city: shippingCity || 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'United States',
  });

  const [payment, setPayment] = useState<PaymentMethod>({
    type: 'card',
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '888',
  });

  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const shippingFee = 0; // FREE Prime Shipping
  const total = subtotal + tax + shippingFee;

  const handlePlaceOrder = () => {
    const newOrder: Order = {
      id: `AMZ-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      items: [...cartItems],
      shippingAddress: { ...address },
      paymentMethod: { ...payment },
      subtotal,
      tax,
      shippingFee,
      total,
      status: 'Processing',
      estimatedDelivery: 'Tomorrow by 8 PM',
      trackingNumber: `1Z99999999${Math.floor(1000000 + Math.random() * 9000000)}`,
    };

    setCreatedOrder(newOrder);
    onCompleteOrder(newOrder);
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3">
      <div className="bg-white text-gray-900 rounded-lg max-w-2xl w-full p-6 shadow-2xl relative my-auto border border-gray-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-gray-900">amazon.com</span>
            <span className="text-xs bg-[#febd69] text-gray-900 font-bold px-2 py-0.5 rounded">Checkout</span>
          </div>
          {step !== 4 && (
            <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-500 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Step Indicator */}
        {step !== 4 && (
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-6 border-b pb-3">
            <span className={step >= 1 ? 'text-[#e77600] font-bold' : ''}>1. Shipping</span>
            <span>&rarr;</span>
            <span className={step >= 2 ? 'text-[#e77600] font-bold' : ''}>2. Payment</span>
            <span>&rarr;</span>
            <span className={step >= 3 ? 'text-[#e77600] font-bold' : ''}>3. Review Order</span>
          </div>
        )}

        {/* STEP 1: Shipping Address */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#e77600]" /> Select Shipping Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-gray-600 font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-semibold mb-1">Street Address</label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-semibold mb-1">City</label>
                <input
                  type="text"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-semibold mb-1">State & Zip Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-20 border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
                  />
                  <input
                    type="text"
                    value={address.zipCode}
                    onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                    className="flex-1 border border-gray-300 rounded px-3 py-2 outline-none focus:border-[#e77600]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold px-6 py-2.5 rounded-full text-xs shadow-xs cursor-pointer"
              >
                Use this address
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Payment Method */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#e77600]" /> Select Payment Method
            </h3>

            <div className="space-y-2 text-xs">
              {[
                { type: 'card', label: 'Credit or Debit Card', desc: 'Visa, MasterCard, Amex' },
                { type: 'amazon_pay', label: 'Amazon Pay Balance', desc: 'Instant 1-Click Checkout' },
                { type: 'upi', label: 'UPI / NetBanking', desc: 'Secure Instant Transfer' },
              ].map((m) => (
                <label
                  key={m.type}
                  className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                    payment.type === m.type ? 'border-[#e77600] bg-amber-50/50' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      checked={payment.type === m.type}
                      onChange={() => setPayment({ ...payment, type: m.type as any })}
                      className="text-[#e77600] focus:ring-[#e77600]"
                    />
                    <div>
                      <span className="font-bold text-gray-900 block">{m.label}</span>
                      <span className="text-gray-500 text-[11px]">{m.desc}</span>
                    </div>
                  </div>
                  {m.type === 'card' && <CreditCard className="w-5 h-5 text-gray-400" />}
                </label>
              ))}
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="text-xs text-gray-600 hover:underline font-semibold"
              >
                &larr; Back to Address
              </button>
              <button
                onClick={() => setStep(3)}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold px-6 py-2.5 rounded-full text-xs shadow-xs cursor-pointer"
              >
                Use this payment method
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Review Order */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-900">Review & Place Order</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-3 rounded-lg border border-gray-200 text-xs">
              <div>
                <span className="font-bold text-gray-700 block mb-1">Shipping To:</span>
                <p className="text-gray-900 font-semibold">{address.fullName}</p>
                <p className="text-gray-600">{address.street}, {address.city}, {address.state} {address.zipCode}</p>
              </div>

              <div>
                <span className="font-bold text-gray-700 block mb-1">Delivery Speed:</span>
                <p className="text-emerald-700 font-bold flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> FREE One-Day Prime Delivery
                </p>
                <p className="text-gray-500 text-[11px]">Guaranteed delivery by Tomorrow 8 PM</p>
              </div>
            </div>

            {/* Order Cost Breakdown */}
            <div className="border border-gray-200 rounded-lg p-3 space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Items Subtotal:</span>
                <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Tax (8%):</span>
                <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Prime One-Day Shipping:</span>
                <span>FREE</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-black text-sm text-gray-900">
                <span>Order Total:</span>
                <span className="text-[#b12704]">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center">
              <button
                onClick={() => setStep(2)}
                className="text-xs text-gray-600 hover:underline font-semibold"
              >
                &larr; Back to Payment
              </button>
              <button
                onClick={handlePlaceOrder}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-black px-8 py-3 rounded-full text-xs shadow-md active:scale-95 cursor-pointer"
              >
                Place Your Order
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Order Confirmation */}
        {step === 4 && createdOrder && (
          <div className="space-y-5 text-center py-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-lg font-black text-gray-900">Order Placed, Thank You!</h2>
              <p className="text-xs text-gray-600">
                Confirmation email sent to <b>user@amazon.com</b>
              </p>
              <p className="text-xs font-semibold text-gray-800 mt-1">
                Order ID: <span className="text-[#007185] font-bold">{createdOrder.id}</span>
              </p>
            </div>

            {/* Package Tracker */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-left space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-gray-900">
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <PackageCheck className="w-4 h-4" /> Order Status: {createdOrder.status}
                </span>
                <span className="text-gray-500 font-normal">Tracking #{createdOrder.trackingNumber}</span>
              </div>

              {/* Progress Timeline */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-semibold text-gray-600">
                  <span className="text-emerald-700 font-bold">Ordered</span>
                  <span>Shipped</span>
                  <span>Out for Delivery</span>
                  <span>Delivered</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden flex">
                  <div className="w-1/4 h-full bg-emerald-500" />
                </div>
              </div>

              <div className="text-xs text-gray-700 flex items-center gap-1 pt-1">
                <Clock className="w-3.5 h-3.5 text-[#e77600]" />
                <span>Estimated Delivery: <b>{createdOrder.estimatedDelivery}</b></span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-gray-900 font-bold px-8 py-2.5 rounded-full text-xs shadow cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
