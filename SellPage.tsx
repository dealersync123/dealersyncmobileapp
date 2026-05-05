import { useState, useEffect, useRef } from 'react';
import { Camera, ChevronDown, AlertCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function SellPage() {
  const { t } = useApp();
  const [images, setImages] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [selectedCondition, setSelectedCondition] = useState('');
  const [showConditionDropdown, setShowConditionDropdown] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<string>('');
  const [paymentMethods, setPaymentMethods] = useState<string[]>([]);

  const categoryRef = useRef<HTMLDivElement>(null);
  const conditionRef = useRef<HTMLDivElement>(null);

  const categories = [
    '電子產品',
    '時裝配飾',
    '手袋鞋履',
    '美容護理',
    '運動健身',
    '家居生活',
    '嬰兒用品',
    '書籍文具',
    '手錶',
    '珠寶首飾',
    '相機攝影',
    '電玩遊戲',
    '音響耳機',
    '傢俬',
    '廚具餐具',
    '寵物用品',
    '玩具模型',
    '收藏品',
    '藝術品',
    '樂器',
    '運動用品',
    '戶外用品',
    '單車',
    '汽車用品',
    '辦公用品',
    '其他'
  ];

  const conditions = [
    '全新',
    '95% 新',
    '90% 新',
    '85% 新',
    '80% 新',
    '良好',
    '一般'
  ];

  const paymentOptions = [
    { id: 'fps', labelKey: 'fps' },
    { id: 'payme', labelKey: 'payme' },
    { id: 'bank', labelKey: 'bankTransfer' },
    { id: 'card', labelKey: 'card' },
    { id: 'cash', labelKey: 'cash' }
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
        setShowCategoryDropdown(false);
      }
      if (conditionRef.current && !conditionRef.current.contains(event.target as Node)) {
        setShowConditionDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const togglePaymentMethod = (methodId: string) => {
    if (paymentMethods.includes(methodId)) {
      setPaymentMethods(paymentMethods.filter(m => m !== methodId));
    } else {
      setPaymentMethods([...paymentMethods, methodId]);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#30363d]">
        <h1 className="text-2xl font-bold mb-1">{t('postListing')}</h1>
        <p className="text-sm text-gray-400">{t('postSubtitle')}</p>
      </div>

      {/* Form */}
      <div className="p-4 space-y-5">
        {/* Photos */}
        <div>
          <label className="block text-sm font-semibold mb-3">{t('photos')} *</label>
          <div className="grid grid-cols-3 gap-3">
            {images.map((img, idx) => (
              <div key={idx} className="aspect-square bg-[#161B22] rounded-lg border border-[#30363d] overflow-hidden">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
            {images.length < 6 && (
              <button className="aspect-square bg-[#161B22] rounded-lg border-2 border-dashed border-[#30363d] flex flex-col items-center justify-center gap-2 hover:border-[#00E5B8] transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#00E5B8]/10 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-[#00E5B8]" />
                </div>
                <span className="text-sm text-[#00E5B8] font-medium">{t('addPhoto')}</span>
              </button>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">{t('maxPhotos')}</p>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold mb-2">{t('title')} *</label>
          <input
            type="text"
            placeholder={t('titlePlaceholder')}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500"
          />
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-semibold mb-2">{t('brand')}</label>
          <input
            type="text"
            placeholder={t('brandPlaceholder')}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500"
          />
        </div>

        {/* Price and Stock Quantity */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold mb-2">{t('priceHKD')} *</label>
            <input
              type="number"
              placeholder="0"
              className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">{t('stockQuantity')} *</label>
            <input
              type="number"
              placeholder="1"
              className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Category Dropdown */}
        <div className="relative" ref={categoryRef}>
          <label className="block text-sm font-semibold mb-2">{t('category')} *</label>
          <button
            type="button"
            onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors flex items-center justify-between"
          >
            <span className={selectedCategory ? 'text-white' : 'text-gray-500'}>
              {selectedCategory || t('selectCategory')}
            </span>
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showCategoryDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#161B22] border border-[#30363d] rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setShowCategoryDropdown(false);
                  }}
                  className={`w-full px-4 py-3 text-sm text-left hover:bg-[#0D1117] transition-colors ${
                    selectedCategory === cat ? 'bg-[#00E5B8]/10 text-[#00E5B8]' : 'text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Condition Dropdown */}
        <div className="relative" ref={conditionRef}>
          <label className="block text-sm font-semibold mb-2">{t('condition')} *</label>
          <button
            type="button"
            onClick={() => setShowConditionDropdown(!showConditionDropdown)}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors flex items-center justify-between"
          >
            <span className={selectedCondition ? 'text-white' : 'text-gray-500'}>
              {selectedCondition || t('selectCondition')}
            </span>
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${showConditionDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showConditionDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#161B22] border border-[#30363d] rounded-lg shadow-xl z-50">
              {conditions.map((cond) => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => {
                    setSelectedCondition(cond);
                    setShowConditionDropdown(false);
                  }}
                  className={`w-full px-4 py-3 text-sm text-left hover:bg-[#0D1117] transition-colors ${
                    selectedCondition === cond ? 'bg-[#00E5B8]/10 text-[#00E5B8]' : 'text-white'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Size */}
        <div>
          <label className="block text-sm font-semibold mb-2">{t('size')}</label>
          <input
            type="text"
            placeholder={t('sizePlaceholder')}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500"
          />
        </div>

        {/* Delivery Method */}
        <div>
          <label className="block text-sm font-semibold mb-3">{t('deliveryMethod')} *</label>
          <div className="grid grid-cols-3 gap-2">
            {[t('faceToFace'), t('delivery'), t('both')].map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setDeliveryMethod(method)}
                className={`py-3 rounded-lg text-sm font-medium transition-colors ${
                  deliveryMethod === method
                    ? 'bg-[#00E5B8] text-[#0D1117]'
                    : 'bg-[#161B22] border border-[#30363d] text-white hover:border-[#00E5B8]'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <label className="block text-sm font-semibold mb-3">{t('paymentMethods')} *</label>

          {/* Warning Box */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 mb-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-orange-200">
              {t('paymentWarning')}
            </p>
          </div>

          {/* Payment Checkboxes */}
          <div className="space-y-3">
            {paymentOptions.map((option) => (
              <label
                key={option.id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={paymentMethods.includes(option.id)}
                    onChange={() => togglePaymentMethod(option.id)}
                    className="w-5 h-5 bg-[#161B22] border-2 border-[#30363d] rounded appearance-none checked:bg-[#00E5B8] checked:border-[#00E5B8] cursor-pointer transition-colors"
                  />
                  {paymentMethods.includes(option.id) && (
                    <svg
                      className="w-3 h-3 text-[#0D1117] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-white group-hover:text-[#00E5B8] transition-colors">
                  {t(option.labelKey)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold mb-2">{t('description')}</label>
          <textarea
            rows={6}
            placeholder={t('descriptionPlaceholder')}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button className="w-full bg-[#00E5B8] text-[#0D1117] py-4 rounded-lg font-bold text-base hover:bg-[#00d4aa] transition-colors">
          {t('postItem')}
        </button>
      </div>
    </div>
  );
}
