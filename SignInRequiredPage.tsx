import { useNavigate } from 'react-router';
import { useApp } from '../contexts/AppContext';

export function SignInRequiredPage() {
  const navigate = useNavigate();
  const { theme, t } = useApp();

  const bgColor = theme === 'dark' ? 'bg-[#0D1117]' : 'bg-gray-50';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const textSecondary = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className={`flex-1 ${bgColor} ${textColor} flex items-center justify-center px-6 pb-20`}>
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Title */}
        <h1 className={`text-2xl font-bold text-center mb-4 ${textColor}`}>
          {t('signInTitle')}
        </h1>

        {/* Subtitle */}
        <p className={`text-center mb-10 leading-relaxed ${textSecondary}`}>
          {t('signInSubtitle')}
        </p>

        {/* Buttons */}
        <div className="w-full space-y-4 mb-8">
          {/* Sign In Button */}
          <button
            onClick={() => navigate('/consent')}
            className="w-full bg-[#00E5B8] text-[#0D1117] py-4 rounded-xl font-bold text-base hover:bg-[#00d4aa] transition-colors"
          >
            {t('signInNow')}
          </button>

          {/* Sign Up Button */}
          <button
            onClick={() => navigate('/consent')}
            className="w-full border-2 border-[#00E5B8] text-[#00E5B8] py-4 rounded-xl font-bold text-base hover:bg-[#00E5B8]/10 transition-colors"
          >
            {t('signUpNew')}
          </button>
        </div>

        {/* Skip Link */}
        <button
          onClick={() => navigate(-1)}
          className={`text-sm hover:underline ${textSecondary}`}
        >
          {t('skipForNow')}
        </button>
      </div>
    </div>
  );
}
