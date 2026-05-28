'use client';

 
import { Sparkles } from 'lucide-react';
import { useAppSelector } from '../redux/hooks';
import ProductCard from '../components/productcard';

export default function NewArrivalsPage() {
  const products = useAppSelector((state) => state.products.items);
  const newProducts = products.filter(p => p.isNew);
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Sparkles className="w-12 h-12 text-yellow-500" />
        </div>
        <h1 className="text-4xl font-bold mb-4">New Arrivals</h1>
        <p className="text-gray-600">Fresh styles just dropped</p>
      </div>
      
      {newProducts.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No new arrivals yet</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}