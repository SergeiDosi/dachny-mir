// src/app/product/[id]/page.jsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { products } from '@/data/products';
import { useCart } from '@/hooks/useCart';

export default function ProductPage() {
  const params = useParams();
  const { id } = params;
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (id) {
      const foundProduct = products.find(p => p.id.toString() === id);
      setProduct(foundProduct);
      setSelectedImage(foundProduct?.image);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Товар не найден</h2>
        <a 
          href="/" 
          className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Вернуться в каталог
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <a 
        href="/" 
        className="mb-6 inline-block text-green-600 hover:text-green-700"
      >
        ← Назад в каталог
      </a>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <img 
            src={selectedImage} 
            alt={product.name}
            className="w-full rounded-xl shadow-lg"
            onError={(e) => {
              e.target.src = "https://placehold.co/600x600/4ade80/ffffff?text=Товар";
            }}
          />
        </div>
        
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-1 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-gray-600 ml-2">({product.reviews} отзывов)</span>
          </div>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-green-600">{product.price.toLocaleString('kk-KZ')} ₸</span>
            {product.originalPrice > product.price && (
              <span className="text-lg text-gray-500 line-through">{product.originalPrice.toLocaleString('kk-KZ')} ₸</span>
            )}
          </div>
          
          <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
          
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold transition-colors"
          >
            В корзину
          </button>
          
          {product.inStock ? (
            <div className="flex items-center gap-2 text-green-600 font-medium mt-4">
              <span>✓</span>
              <span>В наличии</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-red-600 font-medium mt-4">
              <span>✕</span>
              <span>Нет в наличии</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}