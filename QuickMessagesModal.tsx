import { useState } from 'react';
import { X, Paperclip } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useApp } from '../contexts/AppContext';

interface QuickMessagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (message: string) => void;
  product: {
    image: string;
    title: string;
    price: string;
    condition: string;
  };
}

export function QuickMessagesModal({ isOpen, onClose, onSend, product }: QuickMessagesModalProps) {
  const { theme, t, language } = useApp();
  const navigate = useNavigate();
  const [selectedMessage, setSelectedMessage] = useState<string>('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationType, setLocationType] = useState<'meetup' | 'delivery' | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState<'payment' | 'delivery' | null>(null);
  const [showPaymentSetupWarning, setShowPaymentSetupWarning] = useState(false);

  // Simulate: user is seller and hasn't set up payment methods yet
  // In a real app, this would come from user profile/context
  const [hasPaymentMethodsSetup, setHasPaymentMethodsSetup] = useState(false);
  const isSeller = true; // In real app, check if current user is the seller of this product

  const quickMessages = [
    { id: 1, textZh: '請問還有貨嗎？', textEn: 'Is this still available?' },
    { id: 2, textZh: '請問有多少件？', textEn: 'How many are available?' },
    { id: 3, textZh: '可以送貨嗎？', textEn: 'Can you deliver?' },
    { id: 4, textZh: '請問接受哪些付款方式？', textEn: 'What payment methods do you accept?' },
    { id: 5, textZh: '可以減價嗎？', textEn: 'Is the price negotiable?' },
    { id: 6, textZh: '請問成色如何？', textEn: 'What is the condition?' },
  ];

  const transactionMessages = [
    { id: 1, textZh: '我確認這單交易', textEn: 'I confirm this transaction' },
    { id: 2, textZh: '請賣家確認交易', textEn: 'Please confirm the transaction' },
  ];

  const logisticsMessages = [
    { id: 1, textZh: '我想面交', textEn: 'I prefer face-to-face meetup', type: 'meetup' },
    { id: 2, textZh: '我想送貨', textEn: 'I prefer delivery', type: 'delivery' },
    { id: 3, textZh: '確認面交地點', textEn: 'Confirm meetup location' },
    { id: 4, textZh: '確認送貨費用', textEn: 'Confirm delivery fee' },
  ];

  const otherMessages = [
    { id: 1, textZh: '可以議價嗎？', textEn: 'Can we negotiate the price?' },
    { id: 2, textZh: '請問付款方式？', textEn: 'What are the payment methods?' },
    { id: 3, textZh: '什麼時候可以交貨？', textEn: 'When can you deliver?' },
  ];

  const paymentMessages = [
    { id: 1, textZh: '分享 FPS / PayMe 資料', textEn: 'Share FPS / PayMe details', type: 'fps' },
    { id: 2, textZh: '分享銀行轉帳資料', textEn: 'Share bank transfer details', type: 'bank' },
  ];

  const uploadMessages = [
    { id: 1, textZh: '上傳付款證明', textEn: 'Upload payment proof', type: 'payment' },
    { id: 2, textZh: '上傳送貨證明', textEn: 'Upload delivery proof', type: 'delivery' },
  ];

  const handleSelectMessage = (message: string, type?: string) => {
    setSelectedMessage(message);

    // Show location modal for meetup/delivery
    if (type === 'meetup') {
      setLocationType('meetup');
      setShowLocationModal(true);
    } else if (type === 'delivery') {
      setLocationType('delivery');
      setShowLocationModal(true);
    }
  };

  const handlePaymentShare = (type: string) => {
    // Check if user is seller and hasn't set up payment methods
    if (isSeller && !hasPaymentMethodsSetup) {
      setShowPaymentSetupWarning(true);
      return;
    }

    let paymentDetails = '';
    if (type === 'fps') {
      paymentDetails = language === 'zh'
        ? '以下是我已儲存的付款方式，請查收：\n\nFPS 轉數快：parislaupyou@gmail.com\nPayMe：91456415'
        : 'Here are my saved payment methods:\n\nFPS: parislaupyou@gmail.com\nPayMe: 91456415';
    } else if (type === 'bank') {
      paymentDetails = language === 'zh'
        ? '以下是我已儲存的付款方式，請查收：\n\n銀行轉帳：\n匯豐銀行\n戶口號碼：123-456789-001'
        : 'Here are my saved payment methods:\n\nBank Transfer:\nHSBC\nAccount: 123-456789-001';
    }
    setSelectedMessage(paymentDetails);
  };

  const handleGoToSettings = () => {
    setShowPaymentSetupWarning(false);
    onClose();
    navigate('/account-settings');
  };

  const handleUploadProof = (type: 'payment' | 'delivery') => {
    setUploadType(type);
    setShowUploadModal(true);
  };

  const handleImageUpload = () => {
    const proofMessage = uploadType === 'payment'
      ? (language === 'zh' ? '已上傳付款證明，請查收' : 'Payment proof uploaded, please check')
      : (language === 'zh' ? '已上傳送貨證明，請查收' : 'Delivery proof uploaded, please check');
    setSelectedMessage(proofMessage + ' [圖片]');
    setShowUploadModal(false);
  };

  const handleSend = () => {
    if (selectedMessage) {
      onSend(selectedMessage);
      onClose();
    }
  };

  const handleLocationSubmit = (location: string) => {
    const fullMessage = locationType === 'meetup'
      ? `${selectedMessage} - 地點：${location}`
      : `${selectedMessage} - 送貨地址：${location}`;
    setSelectedMessage(fullMessage);
    setShowLocationModal(false);
  };

  if (!isOpen) return null;

  const bgColor = theme === 'dark' ? 'bg-[#0D1117]' : 'bg-gray-50';
  const cardBg = theme === 'dark' ? 'bg-[#161B22]' : 'bg-white';
  const borderColor = theme === 'dark' ? 'border-[#30363d]' : 'border-gray-200';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className={`fixed bottom-0 left-0 right-0 z-50 ${bgColor} rounded-t-3xl max-w-[393px] mx-auto animate-slide-up`}>
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {/* Product Info */}
          <div className={`${cardBg} border ${borderColor} rounded-xl p-4 mb-6`}>
            <div className="flex gap-3">
              <div className="w-16 h-16 bg-[#0D1117] rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-semibold text-sm mb-1 truncate ${textColor}`}>
                  {product.title}
                </h3>
                <p className="text-[#00E5B8] font-bold text-base mb-1">
                  {product.price}
                </p>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">
                  {product.condition}
                </span>
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className={`text-lg font-bold mb-4 ${textColor}`}>
            {language === 'zh' ? '快速訊息：' : 'Quick Messages:'}
          </h2>

          {/* Section 1: Quick Reply Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {quickMessages.map((msg) => {
              const messageText = language === 'zh' ? msg.textZh : msg.textEn;
              const isSelected = selectedMessage === messageText;

              return (
                <button
                  key={msg.id}
                  onClick={() => handleSelectMessage(messageText)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                      : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                  }`}
                >
                  {messageText}
                </button>
              );
            })}
          </div>

          {/* Section 2: Transaction Confirmation */}
          <h3 className={`text-base font-bold mb-3 ${textColor}`}>
            {language === 'zh' ? '交易確認' : 'Transaction Confirmation'}
          </h3>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {transactionMessages.map((msg) => {
              const messageText = language === 'zh' ? msg.textZh : msg.textEn;
              const isSelected = selectedMessage === messageText;

              return (
                <button
                  key={msg.id}
                  onClick={() => handleSelectMessage(messageText)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                      : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                  }`}
                >
                  {messageText}
                </button>
              );
            })}
          </div>

          {/* Section 3: Logistics Arrangement */}
          <h3 className={`text-base font-bold mb-3 ${textColor}`}>
            {language === 'zh' ? '物流安排' : 'Logistics Arrangement'}
          </h3>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {logisticsMessages.map((msg) => {
              const messageText = language === 'zh' ? msg.textZh : msg.textEn;
              const isSelected = selectedMessage.startsWith(messageText);

              return (
                <button
                  key={msg.id}
                  onClick={() => handleSelectMessage(messageText, msg.type)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                      : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                  }`}
                >
                  {messageText}
                </button>
              );
            })}
          </div>

          {/* Section 4: Other Common Messages */}
          <h3 className={`text-base font-bold mb-3 ${textColor}`}>
            {language === 'zh' ? '其他常用' : 'Other Common'}
          </h3>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {otherMessages.map((msg) => {
              const messageText = language === 'zh' ? msg.textZh : msg.textEn;
              const isSelected = selectedMessage === messageText;

              return (
                <button
                  key={msg.id}
                  onClick={() => handleSelectMessage(messageText)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                      : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                  }`}
                >
                  {messageText}
                </button>
              );
            })}
          </div>

          {/* Section 5: Share Payment Methods */}
          <h3 className={`text-base font-bold mb-3 ${textColor}`}>
            {language === 'zh' ? '分享我的付款方式' : 'Share My Payment Methods'}
          </h3>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {paymentMessages.map((msg) => {
              const messageText = language === 'zh' ? msg.textZh : msg.textEn;
              const isSelected = selectedMessage.includes('付款方式') || selectedMessage.includes('payment methods');

              return (
                <button
                  key={msg.id}
                  onClick={() => handlePaymentShare(msg.type)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                      : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                  }`}
                >
                  {messageText}
                </button>
              );
            })}
          </div>

          {/* Section 6: Upload Proof */}
          <h3 className={`text-base font-bold mb-3 ${textColor}`}>
            {language === 'zh' ? '上傳證明' : 'Upload Proof'}
          </h3>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {uploadMessages.map((msg) => {
              const messageText = language === 'zh' ? msg.textZh : msg.textEn;
              const isSelected = selectedMessage.includes('證明') || selectedMessage.includes('proof');

              return (
                <button
                  key={msg.id}
                  onClick={() => handleUploadProof(msg.type as 'payment' | 'delivery')}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                    isSelected
                      ? 'bg-[#00E5B8] text-[#0D1117] scale-95'
                      : 'bg-[#00E5B8]/20 text-[#00E5B8] hover:bg-[#00E5B8]/30 border border-[#00E5B8]/40'
                  }`}
                >
                  <Paperclip className="w-4 h-4" />
                  {messageText}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className={`flex-1 border-2 ${borderColor} ${textColor} py-3 rounded-xl font-semibold hover:bg-[#161B22] transition-colors`}
            >
              {language === 'zh' ? '略過' : 'Skip'}
            </button>
            <button
              onClick={handleSend}
              disabled={!selectedMessage}
              className={`flex-[2] py-3 rounded-xl font-semibold transition-colors ${
                selectedMessage
                  ? 'bg-[#00E5B8] text-[#0D1117] hover:bg-[#00d4aa]'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              {language === 'zh' ? '發送查詢' : 'Send Inquiry'}
            </button>
          </div>
        </div>
      </div>

      {/* Location/Fee Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 bg-black/80 z-60 flex items-center justify-center px-6">
          <div className={`${cardBg} rounded-2xl p-6 max-w-md w-full`}>
            <h3 className={`text-lg font-bold mb-4 ${textColor}`}>
              {locationType === 'meetup'
                ? (language === 'zh' ? '請輸入面交地點' : 'Enter Meetup Location')
                : (language === 'zh' ? '請輸入送貨地址' : 'Enter Delivery Address')
              }
            </h3>
            <input
              type="text"
              placeholder={locationType === 'meetup' ? 'MTR站、商場等' : '詳細地址'}
              className={`w-full ${theme === 'dark' ? 'bg-[#0D1117]' : 'bg-gray-50'} border ${borderColor} rounded-lg px-4 py-3 mb-4 ${textColor} focus:outline-none focus:border-[#00E5B8]`}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const input = e.target as HTMLInputElement;
                  if (input.value) {
                    handleLocationSubmit(input.value);
                  }
                }
              }}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowLocationModal(false)}
                className={`flex-1 border-2 ${borderColor} ${textColor} py-3 rounded-xl font-semibold`}
              >
                {language === 'zh' ? '取消' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  const input = document.querySelector('input') as HTMLInputElement;
                  if (input?.value) {
                    handleLocationSubmit(input.value);
                  }
                }}
                className="flex-1 bg-[#00E5B8] text-[#0D1117] py-3 rounded-xl font-semibold"
              >
                {language === 'zh' ? '確認' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Proof Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/80 z-60 flex items-center justify-center px-6">
          <div className={`${cardBg} rounded-2xl p-6 max-w-md w-full`}>
            <h3 className={`text-lg font-bold mb-4 ${textColor}`}>
              {language === 'zh' ? '選擇圖片上傳' : 'Select Image to Upload'}
            </h3>
            <p className={`text-sm mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {uploadType === 'payment'
                ? (language === 'zh' ? '請選擇付款證明截圖' : 'Please select payment proof screenshot')
                : (language === 'zh' ? '請選擇送貨證明照片' : 'Please select delivery proof photo')
              }
            </p>
            <div className="space-y-3 mb-6">
              <button
                onClick={handleImageUpload}
                className="w-full bg-[#00E5B8]/20 border-2 border-[#00E5B8]/40 text-[#00E5B8] py-4 rounded-xl font-semibold hover:bg-[#00E5B8]/30 transition-colors flex items-center justify-center gap-2"
              >
                <Paperclip className="w-5 h-5" />
                {language === 'zh' ? '從相簿選擇' : 'Choose from Gallery'}
              </button>
              <button
                onClick={handleImageUpload}
                className="w-full bg-[#00E5B8]/20 border-2 border-[#00E5B8]/40 text-[#00E5B8] py-4 rounded-xl font-semibold hover:bg-[#00E5B8]/30 transition-colors flex items-center justify-center gap-2"
              >
                <Paperclip className="w-5 h-5" />
                {language === 'zh' ? '拍攝新照片' : 'Take New Photo'}
              </button>
            </div>
            <button
              onClick={() => setShowUploadModal(false)}
              className={`w-full border-2 ${borderColor} ${textColor} py-3 rounded-xl font-semibold`}
            >
              {language === 'zh' ? '取消' : 'Cancel'}
            </button>
          </div>
        </div>
      )}

      {/* Payment Setup Warning Modal */}
      {showPaymentSetupWarning && (
        <div className="fixed inset-0 bg-black/80 z-60 flex items-center justify-center px-6">
          <div className={`${cardBg} rounded-2xl p-6 max-w-md w-full`}>
            <h3 className={`text-lg font-bold mb-4 text-center ${textColor}`}>
              {language === 'zh' ? '尚未設定收款方式' : 'Payment Method Not Set'}
            </h3>
            <p className={`text-sm mb-6 text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {language === 'zh'
                ? '您尚未設定收款帳戶資料，請先前往設定頁面填寫付款方式，方便買家付款。'
                : 'You have not set up your payment account details. Please go to settings to add payment methods for buyers.'
              }
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPaymentSetupWarning(false)}
                className={`flex-1 border-2 ${borderColor} ${textColor} py-3 rounded-xl font-semibold hover:bg-[#161B22] transition-colors`}
              >
                {language === 'zh' ? '稍後再說' : 'Later'}
              </button>
              <button
                onClick={handleGoToSettings}
                className="flex-1 bg-[#00E5B8] text-[#0D1117] py-3 rounded-xl font-semibold hover:bg-[#00d4aa] transition-colors"
              >
                {language === 'zh' ? '立即前往設定' : 'Go to Settings'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
