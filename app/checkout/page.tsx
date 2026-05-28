'use client';

import { useState } from 'react';
 
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Lock } from 'lucide-react';
import { useAppSelector } from '../redux/hooks';

export default function CheckoutPage() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;
  
  if (cartItems.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/shop" className="text-blue-600 hover:underline">
          Continue Shopping
        </Link>
      </main>
    );
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      alert('Order placed successfully!');
    }
  };
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <Link href="/cart" className="flex items-center gap-1 text-gray-600 hover:text-black mb-8">
        <ChevronLeft size={16} /> Back to Cart
      </Link>
      
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            {step === 1 ? (
              <div className="space-y-6">
                <div className="border rounded-lg p-6">
                  <h2 className="text-xl font-bold mb-4">Contact Information</h2>
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full border rounded-md px-4 py-2 mb-4"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  
                  <h2 className="text-xl font-bold mb-4 mt-6">Shipping Address</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      placeholder="First Name"
                      required
                      className="border rounded-md px-4 py-2"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    />
                    <input
                      placeholder="Last Name"
                      required
                      className="border rounded-md px-4 py-2"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    />
                    <input
                      placeholder="Address"
                      required
                      className="border rounded-md px-4 py-2 md:col-span-2"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                    <input
                      placeholder="City"
                      required
                      className="border rounded-md px-4 py-2"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                    />
                    <input
                      placeholder="State"
                      required
                      className="border rounded-md px-4 py-2"
                      value={formData.state}
                      onChange={(e) => setFormData({...formData, state: e.target.value})}
                    />
                    <input
                      placeholder="Zip Code"
                      required
                      className="border rounded-md px-4 py-2"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                    />
                  </div>
                </div>
                
                <button type="submit" className="w-full bg-black text-white py-3 rounded-md">
                  Continue to Payment
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="border rounded-lg p-6">
                  <h2 className="text-xl font-bold mb-4">Payment Information</h2>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Card Number"
                      required
                      className="w-full border rounded-md px-4 py-2"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        placeholder="MM/YY"
                        required
                        className="border rounded-md px-4 py-2"
                        value={formData.expiry}
                        onChange={(e) => setFormData({...formData, expiry: e.target.value})}
                      />
                      <input
                        placeholder="CVC"
                        required
                        className="border rounded-md px-4 py-2"
                        value={formData.cvc}
                        onChange={(e) => setFormData({...formData, cvc: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                
                <button type="submit" className="w-full bg-black text-white py-3 rounded-md">
                  Place Order • ${total.toFixed(2)}
                </button>
              </div>
            )}
          </form>
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="border rounded-lg p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-4 max-h-64 overflow-y-auto mb-4">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded relative">
                    <Image src={item.image} alt={item.name} fill className="object-cover rounded" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.size} / {item.color}</p>
                    <p className="text-sm">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
              <Lock size={14} />
              Secure checkout
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}