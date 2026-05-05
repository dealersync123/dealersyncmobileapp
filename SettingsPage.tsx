import { ChevronRight, Globe, Moon, Sun, ChevronLeft, User, Bell, Shield, HelpCircle, FileText, LogOut } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useNavigate } from 'react-router';

export function SettingsPage() {
  const { language, setLanguage, theme, setTheme, t } = useApp();
  const navigate = useNavigate();

  const accountSettings = [
    { icon: User, label: 'Personal Info', labelZh: '個人資料', onClick: () => navigate('/account-settings') },
    { icon: Bell, label: 'Notifications', labelZh: '通知設定', onClick: () => {} },
    { icon: Shield, label: 'Privacy & Security', labelZh: '隱私與安全', onClick: () => {} }
  ];

  const moreSettings = [
    { icon: HelpCircle, label: 'Help Center', labelZh: '幫助中心' },
    { icon: FileText, label: 'Terms & Conditions', labelZh: '條款與細則' }
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const bgCard = theme === 'dark' ? 'bg-[#161B22]' : 'bg-white';
  const borderColor = theme === 'dark' ? 'border-[#30363d]' : 'border-gray-200';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const bgHover = theme === 'dark' ? 'hover:bg-[#0D1117]' : 'hover:bg-gray-50';

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className={`px-4 py-4 border-b ${borderColor} flex items-center gap-3`}>
        <button
          onClick={() => navigate('/profile')}
          className={`p-2 rounded-lg transition-colors ${bgHover}`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold">{t('settings')}</h1>
      </div>

      {/* Settings Options */}
      <div className="p-4 space-y-6">
        {/* Account Settings Section */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3 px-2">
            {language === 'zh' ? '帳戶設定' : 'Account Settings'}
          </h3>
          <div className={`${bgCard} border ${borderColor} rounded-xl overflow-hidden`}>
            {accountSettings.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className={`w-full flex items-center justify-between px-4 py-4 ${bgHover} transition-colors ${
                    idx !== accountSettings.length - 1 ? `border-b ${borderColor}` : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-gray-400" />
                    <span className="text-sm">{language === 'zh' ? item.labelZh : item.label}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              );
            })}
          </div>
        </div>

        {/* More Section */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3 px-2">
            {language === 'zh' ? '更多' : 'More'}
          </h3>
          <div className={`${bgCard} border ${borderColor} rounded-xl overflow-hidden`}>
            {moreSettings.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className={`w-full flex items-center justify-between px-4 py-4 ${bgHover} transition-colors ${
                    idx !== moreSettings.length - 1 ? `border-b ${borderColor}` : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-gray-400" />
                    <span className="text-sm">{language === 'zh' ? item.labelZh : item.label}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Appearance Section */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3 px-2">
            {language === 'zh' ? '外觀' : 'Appearance'}
          </h3>
          <div className={`${bgCard} border ${borderColor} rounded-xl overflow-hidden`}>
            {/* Language Setting */}
            <button
              onClick={toggleLanguage}
              className={`w-full flex items-center justify-between px-4 py-4 ${bgHover} transition-colors border-b ${borderColor}`}
            >
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-400" />
                <span className="text-sm">語言 / Language</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#00E5B8] font-medium">
                  {language === 'zh' ? '繁體中文' : 'English'}
                </span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>

            {/* Theme Setting */}
            <button
              onClick={toggleTheme}
              className={`w-full flex items-center justify-between px-4 py-4 ${bgHover} transition-colors`}
            >
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-gray-400" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-400" />
                )}
                <span className="text-sm">{language === 'zh' ? '主題' : 'Theme'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#00E5B8] font-medium">
                  {theme === 'dark' ? (language === 'zh' ? '深色模式' : 'Dark Mode') : (language === 'zh' ? '淺色模式' : 'Light Mode')}
                </span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <div className={`${bgCard} border ${borderColor} rounded-xl overflow-hidden`}>
          <button className={`w-full flex items-center justify-center gap-2 px-4 py-4 ${bgHover} transition-colors text-red-400`}>
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">{language === 'zh' ? '登出' : 'Logout'}</span>
          </button>
        </div>

        {/* App Info */}
        <div className="text-center pt-8">
          <p className="text-xs text-gray-500">Dealer Sync v1.0.0</p>
          <p className="text-xs text-gray-500 mt-1">NO CUT, ALL YOURS!</p>
        </div>
      </div>
    </div>
  );
}
