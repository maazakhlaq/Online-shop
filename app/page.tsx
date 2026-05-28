'use client';

import { useEffect } from 'react';
import { setProducts } from './redux/productsSlice';
import { mockProducts } from './lib/libdata';
import { useAppDispatch, useAppSelector } from './redux/hooks';
import { toggleCart } from './redux/uiSlice';
import ProductCard from './components/productcard';
 

export default function Home() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const cartItems = useAppSelector((state) => state.cart.items);
  
  useEffect(() => {
    dispatch(setProducts(mockProducts));
  }, [dispatch]);
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold">FaryalliBass</h1>
        <button 
          onClick={() => dispatch(toggleCart())}
          className="relative"
        >
          🛒 Cart
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          )}
        </button>
      </header>
      
      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}