'use client';

 
import { Percent } from 'lucide-react';
import { useAppSelector } from '../redux/hooks';
import ProductCard from '../components/productcard';

export default function SalePage() {
  const products = useAppSelector((state) => state.products.items);
  const saleProducts = products.filter(p => p.isSale);
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Percent className="w-12 h-12 text-red-500" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Sale</h1>
        <p className="text-gray-600">Up to 50% off on selected items</p>
      </div>
      
      {saleProducts.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No sale items at the moment</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {saleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}