'use client';

import Link from 'next/link';
 
import { ShoppingBag, Menu, Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleCart } from '../redux/uiSlice';

export default function Header() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  
  return (
    <header className="border-b sticky top-0 bg-white z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            FaryalliBass
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link href="/shop" className="hover:text-gray-600">Shop</Link>
            <Link href="/new" className="hover:text-gray-600">New Arrivals</Link>
            <Link href="/sale" className="hover:text-gray-600">Sale</Link>
            <Link href="/about" className="hover:text-gray-600">About</Link>
          </nav>
          
          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="p-1 hover:bg-gray-100 rounded">
              <Search size={20} />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded md:hidden">
              <Menu size={20} />
            </button>
            <button 
              onClick={() => dispatch(toggleCart())}
              className="relative p-1 hover:bg-gray-100 rounded"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}