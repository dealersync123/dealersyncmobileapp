import { Outlet, useLocation, Link, useNavigate } from "react-router";
import { Home, Plus, Heart, MessageCircle, Package, User, Globe, Moon, Sun } from 'lucide-react';
import logo from '@/imports/Dealer_Sync.png';
import { useApp } from '../contexts/AppContext';

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, t, isAuthenticated, language, setLanguage, setTheme } = useApp();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const protectedPaths = ['/sell', '/orders', '/profile', '/messages'];

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    if (protectedPaths.includes(path) && !isAuthenticated) {
      e.preventDefault();
      navigate('/sign-in-required');
    }
  };

  const navItems = [
    { path: '/', icon: Home, label: t('browse') },
    { path: '/sell', icon: Plus, label: t('sell'), protected: true },
    { path: '/favorites', icon: Heart, label: t('favorites') },
    { path: '/messages', icon: MessageCircle, label: t('messages'), badge: true, protected: true },
    { path: '/orders', icon: Package, label: t('orders'), protected: true },
    { path: '/profile', icon: User, label: t('profile'), protected: true },
  ];

  const bgColor = theme === 'dark' ? 'bg-[#0D1117]' : 'bg-gray-50';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const cardBg = theme === 'dark' ? 'bg-[#161B22]' : 'bg-white';
  const borderColor = theme === 'dark' ? 'border-[#30363d]' : 'border-gray-200';

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} flex justify-center`}>
      <div className="w-full max-w-[393px] relative flex flex-col h-screen">
        {/* Top Bar */}
        <div className={`flex items-center justify-between px-4 py-3 border-b ${borderColor}`}>
          <img
            src={logo}
            alt="Dealer Sync"
            className="h-12 w-auto object-contain"
          />

          {/* Toggle Buttons */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-[#161B22]' : 'hover:bg-gray-100'}`}
              title={language === 'zh' ? 'Switch to English' : '切換至繁體中文'}
            >
              <Globe className="w-5 h-5 text-[#00E5B8]" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-[#161B22]' : 'hover:bg-gray-100'}`}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-[#00E5B8]" />
              ) : (
                <Sun className="w-5 h-5 text-[#00E5B8]" />
              )}
            </button>
          </div>
        </div>

        <Outlet />

        {/* Bottom Navigation */}
        <div className={`absolute bottom-0 left-0 right-0 ${cardBg} border-t ${borderColor} px-2 py-2`}>
          <div className="flex items-center justify-around">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={`flex flex-col items-center gap-1 px-3 py-2 transition-colors relative ${
                    active ? 'text-[#00E5B8]' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                  {item.badge && (
                    <div className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full"></div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
