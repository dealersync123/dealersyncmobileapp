import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Wallet, Trash2, BadgeCheck, AlertTriangle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function AccountSettingsPage() {
  const navigate = useNavigate();
  const { theme, language, setIsAuthenticated } = useApp();
  const [displayName, setDisplayName] = useState('Paris Lau');
  const [email] = useState('parislaupyou@gmail.com');
  const [bio, setBio] = useState('nice buyer');
  const [fpsMethod, setFpsMethod] = useState<'phone' | 'email' | 'id' | 'bank'>('email');
  const [fpsEmail, setFpsEmail] = useState('parislaupyou@gmail.com');
  const [payme, setPayme] = useState('91456415');
  const [bankInfo, setBankInfo] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const bgCard = theme === 'dark' ? 'bg-[#161B22]' : 'bg-white';
  const borderColor = theme === 'dark' ? 'border-[#30363d]' : 'border-gray-200';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const inputBg = theme === 'dark' ? 'bg-[#0D1117]' : 'bg-gray-50';

  const handleDeleteAccount = () => {
    // Show confirmation dialog
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = () => {
    // Simulate account deletion
    setIsAuthenticated(false);
    setShowDeleteConfirm(false);
    navigate('/');
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className={`px-4 py-4 border-b ${borderColor}`}>
        <button
          onClick={() => navigate('/settings')}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#00E5B8] transition-colors mb-3"
        >
          <ChevronLeft className="w-4 h-4" />
          {language === 'zh' ? '返回個人頁面' : 'Back to Profile'}
        </button>
        <h1 className="text-2xl font-bold">{language === 'zh' ? '帳戶設定' : 'Account Settings'}</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Account Settings Section */}
        <div className={`${bgCard} border ${borderColor} rounded-xl p-4 space-y-4`}>
          {/* Display Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              {language === 'zh' ? '顯示名稱' : 'Display Name'}
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className={`w-full ${inputBg} border ${borderColor} rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors ${textColor}`}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              {language === 'zh' ? '電郵地址' : 'Email Address'}
            </label>
            <input
              type="email"
              value={email}
              disabled
              className={`w-full ${inputBg} border ${borderColor} rounded-lg px-4 py-3 text-sm ${textColor} opacity-60 cursor-not-allowed`}
            />
            <p className="text-xs text-gray-500 mt-1">
              {language === 'zh' ? '電郵地址無法更改' : 'Email address cannot be changed'}
            </p>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              {language === 'zh' ? '個人描述' : 'Bio'}
            </label>
            <input
              type="text"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className={`w-full ${inputBg} border ${borderColor} rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors ${textColor}`}
            />
          </div>

          {/* Save Button */}
          <button className="w-full bg-[#00E5B8] text-[#0D1117] py-3 rounded-lg font-semibold text-sm hover:bg-[#00d4aa] transition-colors">
            {language === 'zh' ? '儲存更改' : 'Save Changes'}
          </button>
        </div>

        {/* Payment Account Section */}
        <div className={`${bgCard} border ${borderColor} rounded-xl p-4 space-y-4`}>
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-5 h-5 text-[#00E5B8]" />
            <h2 className="text-lg font-bold">{language === 'zh' ? '收款帳戶資料' : 'Payment Account'}</h2>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            {language === 'zh' ? '買家要求付款時，你可以一鍵分享以下資料' : 'Share payment info with buyers in one click'}
          </p>

          {/* FPS Section */}
          <div>
            <label className="block text-sm font-semibold mb-3">FPS ({language === 'zh' ? '轉數快' : 'Fast Payment'})</label>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[
                { id: 'phone', label: language === 'zh' ? '手提電話' : 'Phone' },
                { id: 'email', label: language === 'zh' ? '電郵' : 'Email' },
                { id: 'id', label: 'FPS ID' },
                { id: 'bank', label: language === 'zh' ? '銀行帳戶' : 'Bank' }
              ].map((method) => (
                <button
                  key={method.id}
                  onClick={() => setFpsMethod(method.id as typeof fpsMethod)}
                  className={`py-2.5 rounded-lg text-xs font-medium transition-colors ${
                    fpsMethod === method.id
                      ? 'bg-[#00E5B8] text-[#0D1117]'
                      : `${inputBg} border ${borderColor} ${textColor}`
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
            {fpsMethod === 'email' && (
              <div>
                <label className="block text-xs text-gray-400 mb-2">
                  {language === 'zh' ? '電郵地址' : 'Email Address'}
                </label>
                <input
                  type="email"
                  value={fpsEmail}
                  onChange={(e) => setFpsEmail(e.target.value)}
                  className={`w-full ${inputBg} border ${borderColor} rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors ${textColor}`}
                />
              </div>
            )}
          </div>

          {/* PayMe Section */}
          <div>
            <label className="block text-sm font-semibold mb-2">PayMe</label>
            <input
              type="text"
              value={payme}
              onChange={(e) => setPayme(e.target.value)}
              className={`w-full ${inputBg} border ${borderColor} rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors ${textColor}`}
            />
          </div>

          {/* Bank Transfer Section */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              {language === 'zh' ? '銀行轉帳' : 'Bank Transfer'}
            </label>
            <textarea
              rows={3}
              value={bankInfo}
              onChange={(e) => setBankInfo(e.target.value)}
              placeholder={language === 'zh' ? '銀行名稱、帳戶號碼等資料' : 'Bank name, account number, etc.'}
              className={`w-full ${inputBg} border ${borderColor} rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500 resize-none ${textColor}`}
            />
          </div>

          {/* Save Payment Button */}
          <button className="w-full bg-[#00E5B8] text-[#0D1117] py-3 rounded-lg font-semibold text-sm hover:bg-[#00d4aa] transition-colors">
            {language === 'zh' ? '儲存收款資料' : 'Save Payment Data'}
          </button>
        </div>

        {/* Delete Account Section */}
        <div className={`${bgCard} border ${borderColor} rounded-xl p-4 space-y-4`}>
          {/* Warning Box */}
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <div className="flex gap-3">
              <Trash2 className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-400 mb-1">
                  {language === 'zh' ? '刪除帳戶' : 'Delete Account'}
                </h3>
                <p className="text-sm text-red-300">
                  {language === 'zh'
                    ? '刪除帳戶後，所有資料將永久移除且無法恢復。'
                    : 'All data will be permanently removed and cannot be recovered.'}
                </p>
              </div>
            </div>
          </div>

          {/* Delete Button */}
          <button
            onClick={handleDeleteAccount}
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold text-sm hover:bg-red-600 transition-colors"
          >
            {language === 'zh' ? '刪除我的帳戶' : 'Delete My Account'}
          </button>
        </div>

        {/* Verification Status */}
        <div className={`${bgCard} border ${borderColor} rounded-xl p-4`}>
          <h3 className="text-sm font-semibold mb-3">
            {language === 'zh' ? '認證狀態 (只讀)' : 'Verification Status (Read-only)'}
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-blue-400" />
              <span className="text-sm">{language === 'zh' ? '身份證認證' : 'ID Verification'}</span>
            </div>
            <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold">
              {language === 'zh' ? '已認證' : 'Verified'}
            </span>
          </div>
        </div>

        {/* Help & Legal Links */}
        <div className="space-y-3">
          {[
            { label: language === 'zh' ? '幫助中心' : 'Help Center' },
            { label: language === 'zh' ? '服務條款' : 'Terms of Service' },
            { label: language === 'zh' ? '隱私政策' : 'Privacy Policy' },
            { label: language === 'zh' ? '商業守則' : 'Business Code' }
          ].map((link) => (
            <button
              key={link.label}
              className="w-full text-left text-sm text-[#00E5B8] hover:underline"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-6">
          <div className={`${bgCard} rounded-2xl p-6 max-w-md w-full border-2 border-red-500/30`}>
            {/* Warning Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </div>

            {/* Title */}
            <h2 className={`text-xl font-bold text-center mb-3 ${textColor}`}>
              {language === 'zh' ? '確認刪除帳戶' : 'Confirm Account Deletion'}
            </h2>

            {/* Warning Message */}
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6">
              <p className={`text-sm leading-relaxed ${textColor}`}>
                {language === 'zh'
                  ? '⚠️ 此操作無法撤銷！刪除帳戶後，以下資料將永久移除且無法恢復：'
                  : '⚠️ This action cannot be undone! After deleting your account, the following data will be permanently removed and cannot be recovered:'}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-red-300 list-disc list-inside">
                <li>{language === 'zh' ? '所有刊登的物品' : 'All your listed items'}</li>
                <li>{language === 'zh' ? '交易記錄' : 'Transaction history'}</li>
                <li>{language === 'zh' ? '訊息對話' : 'Message conversations'}</li>
                <li>{language === 'zh' ? '個人資料與設定' : 'Profile data and settings'}</li>
                <li>{language === 'zh' ? '收藏與評價' : 'Favorites and reviews'}</li>
              </ul>
            </div>

            {/* Confirmation Text */}
            <p className="text-center text-gray-400 text-sm mb-6">
              {language === 'zh'
                ? '你確定要繼續刪除帳戶嗎？'
                : 'Are you sure you want to continue with account deletion?'}
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={cancelDeleteAccount}
                className={`flex-1 border-2 ${borderColor} ${textColor} py-3 rounded-xl font-semibold hover:bg-[#161B22] transition-colors`}
              >
                {language === 'zh' ? '取消' : 'Cancel'}
              </button>
              <button
                onClick={confirmDeleteAccount}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors"
              >
                {language === 'zh' ? '確認刪除' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
