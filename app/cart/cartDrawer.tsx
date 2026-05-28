'use client';

 
import Image from 'next/image';
import Link from 'next/link';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setCartOpen } from '../redux/uiSlice';
import { removeItem, updateQuantity } from '../redux/cartSlice';

export default function CartDrawer() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isCartOpen);
  const cartItems = useAppSelector((state) => state.cart.items);
  
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  
  const closeDrawer = () => dispatch(setCartOpen(false));
  
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={closeDrawer}
        />
      )}
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">
            Your Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </h2>
          <button onClick={closeDrawer} className="p-1 hover:bg-gray-100 rounded">
            <X size={24} />
          </button>
        </div>
        
        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ height: 'calc(100% - 180px)' }}>
          {cartItems.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Your cart is empty
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-3 border-b pb-3">
                {/* Image */}
                <div className="w-20 h-20 bg-gray-100 rounded relative overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                
                {/* Details */}
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-xs text-gray-500">
                        {item.size} / {item.color}
                      </p>
                    </div>
                    <button
                      onClick={() => dispatch(removeItem({ id: item.id, size: item.size, color: item.color }))}
                      className="text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-2 border rounded">
                      <button
                        onClick={() => dispatch(updateQuantity({ 
                          id: item.id, 
                          size: item.size, 
                          color: item.color, 
                          quantity: item.quantity - 1 
                        }))}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(updateQuantity({ 
                          id: item.id, 
                          size: item.size, 
                          color: item.color, 
                          quantity: item.quantity + 1 
                        }))}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t p-4 absolute bottom-0 left-0 right-0 bg-white">
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Subtotal</span>
              <span className="font-bold">${subtotal.toFixed(2)}</span>
            </div>
            <Link 
              href="/cart" 
              onClick={closeDrawer}
              className="block w-full bg-black text-white text-center py-3 rounded-md hover:bg-gray-800 transition"
            >
              View Cart
            </Link>
            <button className="w-full border border-black text-black py-3 rounded-md mt-2 hover:bg-gray-100 transition">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}