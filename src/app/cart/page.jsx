'use client';

import { useCart } from '@/hooks/useCart';
import Link from 'next/link';
import CartItem from '@/components/ui/CartItem';

export default function CartPage() {
  const { cart, cartItems, totalPrice, updateQuantity } = useCart();

  if (cartItems === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center">
        <div className="mx-auto text-gray-400 mb-4" style={{ fontSize: '64px' }}>🛒</div>
        <p className="text-gray-500 mt-4">Ваша корзина пуста</p>
        <Link 
          href="/" 
          className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const deliveryCost = totalPrice >= 30000 ? 0 : 1500;
  const totalWithDelivery = totalPrice + deliveryCost;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Корзина</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm">
            {cart.map(item => (
              <CartItem 
                key={item.id} 
                item={item} 
                onUpdateQuantity={updateQuantity} 
              />
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Итого</h3>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span>Товары ({cartItems})</span>
              <span>{totalPrice.toLocaleString('kk-KZ')} ₸</span>
            </div>
            <div className="flex justify-between">
              <span>Доставка</span>
              <span>{deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost.toLocaleString('kk-KZ')} ₸`}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Итого</span>
              <span>{totalWithDelivery.toLocaleString('kk-KZ')} ₸</span>
            </div>
          </div>
          <Link 
            href="/checkout" 
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
          >
            Оформить заказ
          </Link>
        </div>
      </div>
    </div>
  );
}