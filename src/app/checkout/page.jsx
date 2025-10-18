'use client';

import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [phone, setPhone] = useState('+7 (705) 139-90-55');
  const [email, setEmail] = useState('sctepera@mail.com');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const deliveryCost = totalPrice >= 30000 ? 0 : 1500;
  const totalWithDelivery = totalPrice + deliveryCost;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address.trim()) {
      alert('Пожалуйста, укажите адрес доставки');
      return;
    }
    
    setIsSubmitting(true);
    
    // Имитация отправки заказа
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      alert('Заказ успешно оформлен! С вами свяжутся для подтверждения.');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Оформление заказа</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Contact Information */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Контактная информация</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Телефон *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Адрес доставки</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Полный адрес *
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              rows="3"
              placeholder="Город, улица, дом, квартира, индекс"
              required
            ></textarea>
          </div>
        </div>

        {/* Payment Information */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Оплата</h3>
          <div className="border-2 border-green-500 bg-green-50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <div>
                <h4 className="font-medium text-green-900">Kaspi Bank</h4>
                <p className="text-green-800">
                  После оформления заказа с вами свяжется менеджер для подтверждения 
                  и отправки реквизитов для оплаты через Kaspi.
                </p>
                <p className="text-green-800 font-medium mt-2">
                  Номер Kaspi: +7 (705) 139-90-55
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Ваш заказ</h3>
          <div className="space-y-3 mb-6">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} × {item.quantity}</span>
                <span>{(item.price * item.quantity).toLocaleString('kk-KZ')} ₸</span>
              </div>
            ))}
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between">
                <span>Товары ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
                <span>{totalPrice.toLocaleString('kk-KZ')} ₸</span>
              </div>
              <div className="flex justify-between">
                <span>Доставка</span>
                <span>
                  {deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost.toLocaleString('kk-KZ')} ₸`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Итого</span>
                <span>{totalWithDelivery.toLocaleString('kk-KZ')} ₸</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Link 
              href="/cart" 
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-300 transition-colors"
            >
              Назад в корзину
            </Link>
            <button
              type="submit"
              disabled={isSubmitting || !address.trim()}
              className={`flex-1 py-3 rounded-lg font-bold transition-colors ${
                isSubmitting || !address.trim()
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {isSubmitting ? 'Обработка...' : 'Подтвердить заказ'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}