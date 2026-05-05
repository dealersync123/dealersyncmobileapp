import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Star, CheckCircle2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function RateSellerPage() {
  const navigate = useNavigate();
  const { language } = useApp();
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedGoodThings, setSelectedGoodThings] = useState<string[]>([]);
  const [selectedImprovements, setSelectedImprovements] = useState<string[]>([]);
  const [additionalComments, setAdditionalComments] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Mock order data
  const order = {
    product: 'Sony WH-1000XM5',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
    price: 'HK$1,800',
    seller: 'AudioHub'
  };

  const goodThings = [
    '物品與描述完全一致',
    '賣家回覆非常快',
    '溝通順利友好',
    '物品狀況良好',
    '包裝細心',
    '賣家態度友善',
    '交易過程順利',
    '賣家準時赴約交收',
    '賣家按約定時間送貨',
    '誠實可靠，值得推薦'
  ];

  const improvements = [
    '物品與描述有出入',
    '賣家回覆較慢',
    '溝通有改善空間',
    '物品狀況不如預期',
    '包裝不夠完善',
    '賣家態度有待改善',
    '交收過程不方便',
    '交易出現延誤',
    '賣家未能準時赴約交收'
  ];

  const toggleGoodThing = (item: string) => {
    const newSelected = selectedGoodThings.includes(item)
      ? selectedGoodThings.filter(i => i !== item)
      : [...selectedGoodThings, item];
    setSelectedGoodThings(newSelected);

    // Auto-add to textarea
    if (!selectedGoodThings.includes(item)) {
      const separator = additionalComments ? '\n' : '';
      setAdditionalComments(prev => prev + separator + item);
    }
  };

  const toggleImprovement = (item: string) => {
    const newSelected = selectedImprovements.includes(item)
      ? selectedImprovements.filter(i => i !== item)
      : [...selectedImprovements, item];
    setSelectedImprovements(newSelected);

    // Auto-add to textarea
    if (!selectedImprovements.includes(item)) {
      const separator = additionalComments ? '\n' : '';
      setAdditionalComments(prev => prev + separator + item);
    }
  };

  const handleSubmit = () => {
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      navigate('/orders');
    }, 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-[#0D1117]">
      {/* Header */}
      <div className="px-4 py-6 border-b border-[#30363d]">
        <h1 className="text-2xl font-bold text-white text-center mb-2">
          {language === 'zh' ? '交易完成！請評價這位賣家' : 'Deal Completed! Please Rate the Seller'}
        </h1>
        <p className="text-sm text-gray-400 text-center">
          {language === 'zh' ? 'Deal Completed! Please Rate the Seller' : '交易完成！請評價這位賣家'}
        </p>
      </div>

      <div className="p-4 space-y-6">
        {/* Order Summary Card */}
        <div className="bg-[#161B22] border border-[#30363d] rounded-xl p-4">
          <div className="flex gap-3">
            <div className="w-16 h-16 bg-[#0D1117] rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={order.image}
                alt={order.product}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-white mb-1">{order.product}</h3>
              <p className="text-[#00E5B8] font-bold text-base mb-1">{order.price}</p>
              <p className="text-xs text-gray-400">
                {language === 'zh' ? '賣家' : 'Seller'}：{order.seller}
              </p>
            </div>
          </div>
        </div>

        {/* Section 1: Overall Rating */}
        <div>
          <h3 className="text-white font-bold text-lg mb-3">
            {language === 'zh' ? '整體評分' : 'Overall Rating'}
          </h3>
          <div className="flex gap-2 justify-center py-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredStar(star)}
                onMouseLeave={() => setHoveredStar(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-12 h-12 ${
                    star <= (hoveredStar || rating)
                      ? 'text-[#00E5B8] fill-[#00E5B8]'
                      : 'text-gray-600'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Section 2: Good Things */}
        <div>
          <h3 className="text-white font-bold text-lg mb-2">
            {language === 'zh' ? '優點' : 'Good Things'}
          </h3>
          <p className="text-xs text-gray-400 mb-3">
            {language === 'zh' ? '可多選 You may select multiple' : 'You may select multiple 可多選'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {goodThings.map((item) => (
              <button
                key={item}
                onClick={() => toggleGoodThing(item)}
                className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all ${
                  selectedGoodThings.includes(item)
                    ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                    : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Section 3: Areas for Improvement */}
        <div>
          <h3 className="text-white font-bold text-lg mb-2">
            {language === 'zh' ? '可以改善的地方' : 'Areas for Improvement'}
          </h3>
          <p className="text-xs text-gray-400 mb-3">
            {language === 'zh' ? '可多選 You may select multiple' : 'You may select multiple 可多選'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {improvements.map((item) => (
              <button
                key={item}
                onClick={() => toggleImprovement(item)}
                className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all ${
                  selectedImprovements.includes(item)
                    ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                    : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Section 4: Additional Comments */}
        <div>
          <h3 className="text-white font-bold text-lg mb-2">
            {language === 'zh' ? '其他評語' : 'Additional Comments'}
          </h3>
          <p className="text-xs text-gray-400 mb-3">
            {language === 'zh' ? '選填 Optional' : 'Optional 選填'}
          </p>
          <textarea
            value={additionalComments}
            onChange={(e) => setAdditionalComments(e.target.value)}
            placeholder={language === 'zh' ? '分享更多關於這次交易的想法...' : 'Share more thoughts about this deal...'}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500 min-h-[120px] resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className={`w-full py-4 rounded-xl font-bold text-base transition-colors ${
            rating > 0
              ? 'bg-[#00E5B8] text-[#0D1117] hover:bg-[#00d4aa]'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          {language === 'zh' ? '提交評價' : 'Submit Rating'}
        </button>
      </div>

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
          <div className="bg-[#00E5B8] text-[#0D1117] px-6 py-4 rounded-xl shadow-lg flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6" />
            <div>
              <p className="font-bold">
                {language === 'zh' ? '評價已提交！' : 'Rating submitted!'}
              </p>
              <p className="text-sm">
                {language === 'zh' ? '感謝您的回饋' : 'Thank you for your feedback'}
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-down {
          from { transform: translate(-50%, -100%); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
