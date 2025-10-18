import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">🌱</span>
              </div>
              <h3 className="text-xl font-bold">Дачный Мир</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Ваш надежный партнер в создании прекрасного сада и огорода.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Контакты</h4>
            <div className="space-y-2 text-gray-400">
              <p>📞 +7 (705) 139-90-55</p>
              <p>📧 sctepera@mail.com</p>
              <p>📍 Казахстан</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Оплата</h4>
            <p className="text-gray-400">Kaspi Bank</p>
            <p className="text-gray-400">+7 (705) 139-90-55</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Информация</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white">О компании</Link></li>
              <li><Link href="/contacts" className="hover:text-white">Контакты</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>Присоединяйтесь к тысячам довольных клиентов, которые уже выбрали Дачный Мир своим надежным партнером в мире садоводства! 🌿</p>
        </div>
      </div>
    </footer>
  );
}