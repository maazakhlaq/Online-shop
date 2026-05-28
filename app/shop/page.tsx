'use client';

import { useState, useEffect } from 'react';
 
import { Filter, Grid3x3, List, ChevronDown } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { mockProducts } from '../lib/libdata';
import { setProducts } from '../redux/productsSlice';
import ProductCard from '../components/productcard';

export default function ShopPage() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });
  const [showFilters, setShowFilters] = useState(false);
  
  const categories = ['all', 'dresses', 'tops', 'bottoms', 'outerwear'];
  
  useEffect(() =>{
    dispatch(setProducts(mockProducts));
  }, [dispatch]);
  
  useEffect(() => {
    let filtered = [...products];
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    
    // Filter by price
    filtered = filtered.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
    
    // Sort
    switch(sortBy) {
      case 'price-low':
        filtered.sort((a,b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a,b) => b.price - a.price);
        break;
      case 'newest':
        filtered = filtered.filter(p => p.isNew);
        break;
      default:
        break;
    }
    
    setFilteredProducts(filtered);
  }, [products, selectedCategory, sortBy, priceRange]);
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Shop All</h1>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 border px-4 py-2 rounded-md md:hidden"
        >
          <Filter size={18} /> Filters
        </button>
      </div>
      
      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-64 space-y-6`}>
          <div>
            <h3 className="font-semibold mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-2 capitalize">
                  <input 
                    type="radio" 
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    className="w-4 h-4"
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Price Range</h3>
            <div className="space-y-3">
              <input 
                type="range" 
                min="0" 
                max="500" 
                value={priceRange.max}
                onChange={(e) => setPriceRange({...priceRange, max: Number(e.target.value)})}
                className="w-full"
              />
              <div className="flex justify-between text-sm">
                <span>${priceRange.min}</span>
                <span>${priceRange.max}</span>
              </div>
            </div>
          </div>
        </aside>
        
        {/* Products Grid */}
        <div className="flex-1">
          {/* Sort Bar */}
          <div className="flex justify-between items-center mb-6 pb-4 border-b">
            <p className="text-sm text-gray-600">{filteredProducts.length} products</p>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-md px-3 py-1"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
          
          {/* Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}