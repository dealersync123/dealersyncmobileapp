import { Search, User, Clock } from 'lucide-react';
import csLogo from '@/imports/Dealer_Sing_(3).png';
import { useApp } from '../contexts/AppContext';

export function MessagesPage() {
  const { t } = useApp();
  const conversations = [
    {
      id: 1,
      user: 'TechDealer',
      avatar: '👨‍💻',
      lastMessage: '可以平$500嗎？',
      time: '10分鐘前',
      unread: 2,
      product: 'MacBook Pro M3'
    },
    {
      id: 2,
      user: 'LuxuryHK',
      avatar: '👜',
      lastMessage: '可以，MTR站交收',
      time: '2小時前',
      unread: 0,
      product: 'LV Neverfull MM'
    },
    {
      id: 3,
      user: 'SneakerHub',
      avatar: '👟',
      lastMessage: '你好，請問可以面交嗎？',
      time: '昨天',
      unread: 1,
      product: 'Nike Air Jordan 1'
    },
    {
      id: 4,
      user: 'WatchPro',
      avatar: '⌚',
      lastMessage: '附送原裝盒同單據',
      time: '2天前',
      unread: 0,
      product: 'Rolex Submariner'
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#30363d]">
        <h1 className="text-2xl font-bold mb-1">{t('messagesTitle')}</h1>
        <p className="text-sm text-gray-400">{conversations.filter(c => c.unread > 0).length} {t('unreadMessages')}</p>
      </div>

      {/* Search */}
      <div className="px-4 pt-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={t('searchConversations')}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#00E5B8] transition-colors placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Conversations */}
      <div className="divide-y divide-[#30363d]">
        {/* Customer Service - Always at Top */}
        <div className="px-4 py-4 bg-[#00E5B8]/5 border-b-2 border-[#00E5B8]/20 hover:bg-[#00E5B8]/10 transition-colors cursor-pointer">
          <div className="flex gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 bg-white">
              <img src={csLogo} alt="Customer Service" className="w-full h-full object-cover scale-110" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm text-[#00E5B8] mb-1">{t('customerService')}</h3>
              <p className="text-sm text-gray-300">{t('haveQuestions')}</p>
            </div>
          </div>
        </div>

        {/* User Conversations */}
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className="px-4 py-4 hover:bg-[#161B22] transition-colors cursor-pointer"
          >
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-[#00E5B8]/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                {conv.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <h3 className="font-semibold text-sm">{conv.user}</h3>
                    <p className="text-xs text-gray-500">{conv.product}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-gray-500">{conv.time}</span>
                    {conv.unread > 0 && (
                      <div className="w-5 h-5 bg-[#00E5B8] rounded-full flex items-center justify-center">
                        <span className="text-[#0D1117] text-xs font-bold">{conv.unread}</span>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-400 truncate">{conv.lastMessage}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {conversations.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-16 h-16 bg-[#161B22] rounded-full flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="font-semibold text-lg mb-2">{t('noConversations')}</h3>
          <p className="text-sm text-gray-400 text-center">
            {t('noConversationsDesc')}
          </p>
        </div>
      )}
    </div>
  );
}
