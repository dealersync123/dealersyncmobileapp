import { Heart, User, Trash2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function FavoritesPage() {
  const { t } = useApp();
  const favorites = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
      title: 'Rolex Submariner',
      price: 'HK$68,000',
      seller: 'WatchPro',
      condition: '99% 新',
      savedDate: '2天前'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1588099768531-a72d4a198538?w=400&q=80',
      title: 'Chanel Classic Flap',
      price: 'HK$32,000',
      seller: 'LuxuryBags',
      condition: '95% 新',
      savedDate: '5天前'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
      title: 'Sony WH-1000XM5',
      price: 'HK$1,800',
      seller: 'AudioHub',
      condition: '全新',
      savedDate: '1週前'
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#30363d]">
        <div className="flex items-center gap-2 mb-1">
          <Heart className="w-6 h-6 text-[#00E5B8]" fill="#00E5B8" />
          <h1 className="text-2xl font-bold">{t('myFavorites')}</h1>
        </div>
        <p className="text-sm text-gray-400">{favorites.length} {t('items')}</p>
      </div>

      {/* Favorites List */}
      <div className="p-4 space-y-3">
        {favorites.map((item) => (
          <div
            key={item.id}
            className="bg-[#161B22] border border-[#30363d] rounded-xl overflow-hidden hover:border-[#00E5B8]/50 transition-all"
          >
            <div className="flex gap-3 p-3">
              <div className="w-24 h-24 bg-[#0D1117] rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-sm truncate">{item.title}</h3>
                  <button className="text-red-400 hover:text-red-300 transition-colors flex-shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#00E5B8] text-xs font-semibold bg-[#00E5B8]/20 px-2 py-0.5 rounded">
                    {item.condition}
                  </span>
                  <span className="text-xs text-gray-500">{item.savedDate}</span>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-[#00E5B8] font-bold text-lg">{item.price}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 bg-[#00E5B8]/20 rounded-full flex items-center justify-center">
                    <User className="w-2.5 h-2.5 text-[#00E5B8]" />
                  </div>
                  <span className="text-xs text-gray-400">{item.seller}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {favorites.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <Heart className="w-16 h-16 text-gray-600 mb-4" />
          <h3 className="font-semibold text-lg mb-2">{t('noFavorites')}</h3>
          <p className="text-sm text-gray-400 text-center">
            {t('noFavoritesDesc')}
          </p>
        </div>
      )}
    </div>
  );
}
