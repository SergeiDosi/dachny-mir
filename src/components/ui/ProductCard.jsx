'use client';

import { useCart } from '@/hooks/useCart';
import Link from 'next/link';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = "https://placehold.co/400x400/4ade80/ffffff?text=Товар";
          }}
        />
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
        
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                ★
              </span>
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-green-600">{product.price.toLocaleString('kk-KZ')} ₸</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through">{product.originalPrice.toLocaleString('kk-KZ')} ₸</span>
          )}
        </div>
        
        <div className="flex gap-2">
          <Link 
            href={`/product/${product.id}`}
            className="flex-1 py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-1"
          >
            👁️
          </Link>
          <button 
            onClick={() => addToCart(product)}
            className="flex-1 py-2 px-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}