import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Settings, Star, Camera, BadgeCheck, Phone, Award, ThumbsUp, User } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function ProfilePage() {
  const navigate = useNavigate();
  const { theme, t } = useApp();
  const [activeTab, setActiveTab] = useState<'items' | 'reviews'>('items');
  const [description, setDescription] = useState('二手精品愛好者 | 誠信交易 | 深水埗面交');
  const [isEditingDescription, setIsEditingDescription] = useState(false);

  const bgCard = theme === 'dark' ? 'bg-[#161B22]' : 'bg-white';
  const borderColor = theme === 'dark' ? 'border-[#30363d]' : 'border-gray-200';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const bgHover = theme === 'dark' ? 'hover:bg-[#0D1117]' : 'hover:bg-gray-50';


  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className={`px-4 py-6 border-b ${borderColor}`}>
        {/* Profile Photo and Name */}
        <div className="flex items-start gap-4 mb-3">
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-[#00E5B8] to-[#00b894] rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#00E5B8] rounded-full flex items-center justify-center hover:bg-[#00d4aa] transition-colors">
              <Camera className="w-4 h-4 text-[#0D1117]" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className={`text-xl font-bold mb-2 ${textColor}`}>DealsHunter</h2>
            {/* Gold Seller Badge - Premium */}
            <div className="mb-2">
              <div className="inline-flex items-center gap-0.5 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 px-1.5 py-0.5 rounded shadow-lg shadow-yellow-500/30">
                <Award className="w-2.5 h-2.5 text-yellow-950" fill="currentColor" />
                <span className="text-[10px] font-black text-yellow-950 tracking-wide">{t('goldSeller')}</span>
              </div>
            </div>
            {/* Verification Badges */}
            <div className="flex gap-1.5">
              <div className="flex items-center gap-0.5 bg-blue-500/10 border border-blue-500/30 px-1.5 py-0.5 rounded text-[10px] font-semibold text-blue-400">
                <BadgeCheck className="w-2.5 h-2.5" />
                {t('verified')}
              </div>
              <div className="flex items-center gap-0.5 bg-green-500/10 border border-green-500/30 px-1.5 py-0.5 rounded text-[10px] font-semibold text-green-400">
                <Phone className="w-2.5 h-2.5" />
                {t('phoneVerified')}
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate('/settings')}
            className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-[#161B22]' : 'hover:bg-gray-100'}`}
          >
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* User Description */}
        <div className="mb-4">
          {isEditingDescription ? (
            <div className="space-y-2">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`w-full ${bgCard} border ${borderColor} rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors resize-none ${textColor}`}
                rows={2}
                maxLength={100}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditingDescription(false)}
                  className="flex-1 bg-[#00E5B8] text-[#0D1117] py-2 rounded-lg text-xs font-semibold hover:bg-[#00d4aa] transition-colors"
                >
                  {t('save')}
                </button>
                <button
                  onClick={() => setIsEditingDescription(false)}
                  className={`flex-1 ${bgCard} border ${borderColor} ${textColor} py-2 rounded-lg text-xs font-semibold hover:border-[#00E5B8] transition-colors`}
                >
                  {t('cancel')}
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => setIsEditingDescription(true)}
              className={`${bgCard} border ${borderColor} rounded-lg px-3 py-2 cursor-pointer hover:border-[#00E5B8] transition-colors`}
            >
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{description}</p>
              <p className="text-xs text-gray-500 mt-1">{t('editDescription')}</p>
            </div>
          )}
        </div>

        {/* Three Statistics */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className={`${bgCard} border ${borderColor} rounded-lg p-3 text-center`}>
            <div className={`font-bold text-lg mb-0.5 ${textColor}`}>0</div>
            <div className="text-xs text-gray-400">{t('sold')}</div>
          </div>
          <div className={`${bgCard} border ${borderColor} rounded-lg p-3 text-center`}>
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className={`font-bold text-lg ${textColor}`}>5.0</span>
            </div>
            <div className="text-xs text-gray-400">{t('rating')}</div>
          </div>
          <div className={`${bgCard} border ${borderColor} rounded-lg p-3 text-center`}>
            <div className={`font-bold text-lg mb-0.5 ${textColor}`}>100%</div>
            <div className="text-xs text-gray-400">{t('positiveRate')}</div>
          </div>
        </div>

        {/* Two Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('items')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'items'
                ? 'bg-[#00E5B8] text-[#0D1117]'
                : `${bgCard} text-gray-400 hover:text-${theme === 'dark' ? 'white' : 'gray-900'}`
            }`}
          >
            {t('myItems')}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'reviews'
                ? 'bg-[#00E5B8] text-[#0D1117]'
                : `${bgCard} text-gray-400 hover:text-${theme === 'dark' ? 'white' : 'gray-900'}`
            }`}
          >
            {t('reviewsTab')}
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeTab === 'items' ? (
          <div className="text-center py-12">
            <div className={`w-16 h-16 ${bgCard} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <User className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className={`font-semibold text-base mb-2 ${textColor}`}>{t('noItems')}</h3>
            <p className="text-sm text-gray-400">{t('noItemsDesc')}</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className={`w-16 h-16 ${bgCard} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <ThumbsUp className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className={`font-semibold text-base mb-2 ${textColor}`}>{t('noReviews')}</h3>
            <p className="text-sm text-gray-400">{t('noReviewsDesc')}</p>
          </div>
        )}
      </div>

    </div>
  );
}
