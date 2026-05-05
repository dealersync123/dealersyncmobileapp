import { useState } from 'react';
import { Search, Zap, TrendingUp, Heart, Star, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useApp } from '../contexts/AppContext';
import { QuickMessagesModal } from '../components/QuickMessagesModal';

export function HomePage() {
  const { theme, t, isAuthenticated } = useApp();
  const navigate = useNavigate();
  const [showQuickMessages, setShowQuickMessages] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const handleContactSeller = (product: any) => {
    if (!isAuthenticated) {
      navigate('/sign-in-required');
    } else {
      // Show quick messages modal
      setSelectedProduct(product);
      setShowQuickMessages(true);
    }
  };

  const handleSendQuickMessage = (message: string) => {
    // Navigate to messages page with the message
    // In a real app, this would send the message to the seller
    console.log('Sending message:', message);
    navigate('/messages');
  };

  const handleStartSelling = () => {
    if (!isAuthenticated) {
      navigate('/sign-in-required');
    } else {
      navigate('/sell');
    }
  };
  const products = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80',
      brand: 'APPLE',
      title: 'MacBook Pro M3 256GB',
      price: 'HK$12,800',
      rating: 4.8,
      reviews: 24,
      condition: '95% 新'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&q=80',
      brand: 'LOUIS VUITTON',
      title: 'Neverfull MM 經典款',
      price: 'HK$8,500',
      rating: 5.0,
      reviews: 12,
      condition: '良好'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80',
      brand: 'NIKE',
      title: 'Air Jordan 1 High OG',
      price: 'HK$2,200',
      rating: 4.5,
      reviews: 8,
      condition: '全新'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
      brand: 'ROLEX',
      title: 'Submariner Date 黑水鬼',
      price: 'HK$68,000',
      rating: 5.0,
      reviews: 3,
      condition: '99% 新'
    }
  ];

  const bgCard = theme === 'dark' ? 'bg-[#161B22]' : 'bg-white';
  const borderColor = theme === 'dark' ? 'border-[#30363d]' : 'border-gray-200';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';

  return (
    <div className="flex-1 overflow-y-auto pb-20">
        {/* Search Bar */}
        <div className="px-4 pt-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              className={`w-full ${bgCard} border ${borderColor} rounded-lg pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500 ${textColor}`}
            />
          </div>
        </div>

        {/* Zero Commission Banner */}
        <div className="mx-4 mb-6 bg-gradient-to-r from-[#00E5B8]/20 to-[#00E5B8]/5 border border-[#00E5B8]/30 rounded-xl p-5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-[#00E5B8] text-[#0D1117] px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Zap className="w-3 h-3" fill="#0D1117" />
                {t('noCutAllYours')}
              </div>
              <h3 className={`font-bold text-lg mb-1 ${textColor}`}>{t('zeroCommission')}</h3>
              <p className="text-sm text-gray-300">{t('allYoursToKeep')}</p>
            </div>
            <div className="ml-4">
              <button
                onClick={handleStartSelling}
                className="bg-[#00E5B8] text-[#0D1117] px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#00d4aa] transition-colors whitespace-nowrap"
              >
                {t('startSelling')}
              </button>
            </div>
          </div>
        </div>

        {/* Trending Section */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#00E5B8]" />
              <h3 className={`font-bold text-lg ${textColor}`}>{t('trending')}</h3>
            </div>
            <button className="text-[#00E5B8] text-sm hover:underline">
              {t('viewAll')}
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 gap-3 pb-6">
            {products.map((product) => (
              <div
                key={product.id}
                className={`${bgCard} border ${borderColor} rounded-xl overflow-hidden hover:border-[#00E5B8]/50 transition-all`}
              >
                {/* Product Image */}
                <div className="aspect-square bg-[#0D1117] overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Condition Badge - Top Left */}
                  <div className="absolute top-2 left-2 bg-blue-900/90 backdrop-blur-sm px-2 py-1 rounded">
                    <span className="text-white text-xs font-medium">{product.condition}</span>
                  </div>
                  {/* Heart Icon - Top Right */}
                  <button className="absolute top-2 right-2 w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/60 transition-colors">
                    <Heart className="w-4 h-4 text-white" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-3">
                  {/* Brand */}
                  <div className="text-[#00E5B8] text-xs font-bold mb-1">
                    {product.brand}
                  </div>

                  {/* Title */}
                  <h4 className={`font-semibold text-sm mb-2 truncate ${textColor}`}>
                    {product.title}
                  </h4>

                  {/* Price */}
                  <div className="mb-2">
                    <span className={`${textColor} font-bold text-base`}>{product.price}</span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs text-gray-400">
                      {product.rating} ({product.reviews} {t('reviews')})
                    </span>
                  </div>

                  {/* Contact Button */}
                  <button
                    onClick={() => handleContactSeller(product)}
                    className="w-full bg-[#00E5B8] text-[#0D1117] py-2 rounded-lg text-xs font-semibold hover:bg-[#00d4aa] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {t('contactSeller')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      {/* Quick Messages Modal */}
      {selectedProduct && (
        <QuickMessagesModal
          isOpen={showQuickMessages}
          onClose={() => setShowQuickMessages(false)}
          onSend={handleSendQuickMessage}
          product={{
            image: selectedProduct.image,
            title: selectedProduct.title,
            price: selectedProduct.price,
            condition: selectedProduct.condition,
          }}
        />
      )}
    </div>
  );
}
