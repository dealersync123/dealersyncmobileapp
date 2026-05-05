import { Package, Box, Star } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../contexts/AppContext';

export function OrdersPage() {
  const { t, language } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'ongoing' | 'completed'>('ongoing');

  const handleLeaveReview = (orderType: 'buy' | 'sell') => {
    if (orderType === 'buy') {
      // User is buyer, navigate to rate seller page
      navigate('/rate-seller');
    } else {
      // User is seller, navigate to rate buyer page
      navigate('/rate-buyer');
    }
  };
  const orders = [
    {
      id: 'DS2024050401',
      type: 'buy',
      product: 'Sony WH-1000XM5',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
      price: 'HK$1,800',
      seller: 'AudioHub',
      status: 'delivering',
      date: '2024-05-02',
      statusText: '運送中'
    },
    {
      id: 'DS2024050301',
      type: 'sell',
      product: 'iPad Pro 11"',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
      price: 'HK$5,200',
      buyer: 'TechLover',
      status: 'completed',
      date: '2024-04-28',
      statusText: '已完成'
    },
    {
      id: 'DS2024042801',
      type: 'buy',
      product: 'Canon EOS R6',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80',
      price: 'HK$12,500',
      seller: 'PhotoPro',
      status: 'pending',
      date: '2024-04-28',
      statusText: '待確認'
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#30363d]">
        <div className="flex items-center gap-2 mb-3">
          <Box className="w-5 h-5 text-[#00E5B8]" />
          <h1 className="text-xl font-bold">{t('myOrders')}</h1>
        </div>

        {/* Filter Tabs - Only 2 Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('ongoing')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'ongoing'
                ? 'bg-[#00E5B8] text-[#0D1117]'
                : 'bg-[#161B22] text-gray-400 hover:text-white'
            }`}
          >
            {t('ongoing')}
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'completed'
                ? 'bg-[#00E5B8] text-[#0D1117]'
                : 'bg-[#161B22] text-gray-400 hover:text-white'
            }`}
          >
            {t('completed')}
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="p-4 space-y-3">
        {orders
          .filter((order) =>
            activeTab === 'ongoing'
              ? order.status !== 'completed'
              : order.status === 'completed'
          )
          .map((order) => (
          <div
            key={order.id}
            className="bg-[#161B22] border border-[#30363d] rounded-xl p-4 hover:border-[#00E5B8]/50 transition-all"
          >
            <div className="flex gap-3 mb-3">
              <div className="w-20 h-20 bg-[#0D1117] rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={order.image}
                  alt={order.product}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm mb-2">{order.product}</h3>
                <p className="text-xs text-gray-400 mb-2">
                  {order.type === 'buy' ? `${t('seller')}：${order.seller}` : `${t('buyer')}：${order.buyer}`}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-white font-bold text-base">{order.price}</span>
                </div>
              </div>
            </div>

            {/* Leave Review Button - Only for completed orders */}
            {order.status === 'completed' && (
              <button
                onClick={() => handleLeaveReview(order.type)}
                className="w-full bg-[#00E5B8] text-[#0D1117] py-2.5 rounded-lg font-semibold hover:bg-[#00d4aa] transition-colors flex items-center justify-center gap-2"
              >
                <Star className="w-4 h-4" />
                {language === 'zh' ? '留下評價' : 'Leave Review'}
              </button>
            )}
          </div>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <Package className="w-16 h-16 text-gray-600 mb-4" />
          <h3 className="font-semibold text-lg mb-2">{t('noOrders')}</h3>
          <p className="text-sm text-gray-400 text-center">
            {t('noOrdersDesc')}
          </p>
        </div>
      )}
    </div>
  );
}
