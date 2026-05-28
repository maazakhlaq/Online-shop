'use client';

import { useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
 
import { ChevronLeft, Minus, Plus, Heart, Share2, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppDispatch } from '@/app/redux/hooks';
import { addItem } from '@/app/redux/cartSlice';
import ProductCard from '@/app/components/productcard';
import { getProductBySlug, getRelatedProducts } from '@/app/lib/libdata';

export default function ProductDetailPage() {
  const params = useParams();
  const dispatch = useAppDispatch();
  const product = getProductBySlug(params.slug as string);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  if (!product) return notFound();
  
  const relatedProducts = getRelatedProducts(product.category, product.id);
  
  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    
    dispatch(addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize,
      color: selectedColor?.name || 'Default',
      quantity: quantity,
      image: product.images[0]
    }));
    
    toast.success(`${product.name} added to cart!`);
  };
console.log(product,selectedImage);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-8">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-black">Shop</Link>
        <span>/</span>
        <span className="text-black">{product.name}</span>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative mb-4">
            <Image 
              src={product.images[0]} 
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex gap-2">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-20 h-20 rounded-md overflow-hidden relative border-2 ${selectedImage === idx ? 'border-black' : 'border-transparent'}`}
              >
                <Image src={img} alt={`${product.name} view ${idx + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        
        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-gray-600">(128 reviews)</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold">${product.price}</span>
            {product.comparePrice && (
              <span className="text-lg text-gray-400 line-through">${product.comparePrice}</span>
            )}
            {product.isSale && (
              <span className="bg-red-500 text-white px-2 py-1 text-sm rounded">SALE</span>
            )}
          </div>
          
          <p className="text-gray-600">{product.description}</p>
          
          {/* Color Selection */}
          <div>
            <h3 className="font-semibold mb-3">Color: {selectedColor?.name}</h3>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 ${selectedColor?.name === color.name ? 'border-black' : 'border-gray-300'}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
          
          {/* Size Selection */}
          <div>
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">Size</h3>
              <button className="text-sm underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 border rounded-md text-sm ${selectedSize === size ? 'bg-black text-white' : 'hover:border-black'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          {/* Quantity */}
          <div>
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center gap-4 border w-fit rounded-md">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 hover:bg-gray-100"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 hover:bg-gray-100"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white py-3 rounded-md hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
            <button className="p-3 border rounded-md hover:bg-gray-100">
              <Heart size={20} />
            </button>
            <button className="p-3 border rounded-md hover:bg-gray-100">
              <Share2 size={20} />
            </button>
          </div>
          
          {/* Details */}
          <div className="border-t pt-6 space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Product Details</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 100% sustainable materials</li>
                <li>• Ethically made</li>
                <li>• Free returns within 30 days</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}