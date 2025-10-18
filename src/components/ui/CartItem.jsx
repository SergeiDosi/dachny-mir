'use client';

import { useCart } from '@/hooks/useCart';

export default function CartItem({ item }) {
  const { updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-4 p-4 border-b border-gray-200">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-16 h-16 object-cover rounded"
        onError={(e) => {
          e.target.src = "https://placehold.co/64x64/4ade80/ffffff?text=Т";
        }}
      />
      <div className="flex-1">
        <h4 className="font-medium text-gray-900">{item.name}</h4>
        <p className="text-green-600 font-bold">{item.price.toLocaleString('kk-KZ')} ₸</p>
      </div>
      <div className="flex items-center gap-2">
        <button 
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
        >
          -
        </button>
        <span className="w-8 text-center">{item.quantity}</span>
        <button 
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
        >
          +
        </button>
      </div>
      <div className="font-bold text-gray-900">{(item.price * item.quantity).toLocaleString('kk-KZ')} ₸</div>
    </div>
  );
}