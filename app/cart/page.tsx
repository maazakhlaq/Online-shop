'use client';

 
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Minus, Plus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { clearCart, removeItem, updateQuantity } from '../redux/cartSlice';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;
  
  if (cartItems.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-16 min-h-screen">
        <div className="text-center space-y-6">
          <ShoppingBag className="w-20 h-20 mx-auto text-gray-400" />
          <h1 className="text-2xl font-bold">Your cart is empty</h1>
          <p className="text-gray-600">Looks like you haven't added any items yet</p>
          <Link 
            href="/shop" 
            className="inline-block bg-black text-white px-8 py-3 rounded-md hover:bg-gray-800 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-8 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items - 2/3 width on desktop */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4 border-b pb-4">
              {/* Product Image */}
              <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Product Details */}
              <div className="flex-1">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      Size: {item.size} | Color: {item.color}
                    </p>
                  </div>
                  <button
                    onClick={() => dispatch(removeItem({ id: item.id, size: item.size, color: item.color }))}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center gap-3 border rounded-md">
                    <button
                      onClick={() => dispatch(updateQuantity({ 
                        id: item.id, 
                        size: item.size, 
                        color: item.color, 
                        quantity: item.quantity - 1 
                      }))}
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(updateQuantity({ 
                        id: item.id, 
                        size: item.size, 
                        color: item.color, 
                        quantity: item.quantity + 1 
                      }))}
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
          
          {/* Clear Cart Button */}
          <button
            onClick={() => dispatch(clearCart())}
            className="text-red-500 text-sm hover:underline mt-4"
          >
            Clear Cart
          </button>
        </div>
        
        {/* Order Summary - 1/3 width on desktop */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {subtotal < 100 && subtotal > 0 && (
                <p className="text-xs text-green-600">
                  Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                </p>
              )}
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-black text-white py-3 rounded-md mt-6 hover:bg-gray-800 transition">
              Proceed to Checkout
            </button>
            
            <Link 
              href="/shop" 
              className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-black mt-4"
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}