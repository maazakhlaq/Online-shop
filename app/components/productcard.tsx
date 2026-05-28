'use client';

 
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
 
import { useAppDispatch } from '../redux/hooks';
import { addItem } from '../redux/cartSlice';
import { Product } from '../lib/libdata';

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  
  const handleQuickAdd = () => {
    dispatch(
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        size: product.sizes[0],
        color: product.colors[0].name,
        quantity: 1,
        image: product.images[0],
      })
    );
    toast.success(`${product.name} added to cart!`);
  };
  console.log(product.images[0]);
  
  return (
    <div className="group relative">
      <Link href={`/shop/${product.slug}`}>
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={500}
            height={500}
            className="object-cover group-hover:scale-105 transition"
          />
        </div>
      </Link>
      
      <div className="mt-4 space-y-2">
        <h3 className="font-medium">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="font-bold">${product.price}</span>
          {product.comparePrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.comparePrice}
            </span>
          )}
        </div>
        
        <button
          onClick={handleQuickAdd}
          className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}