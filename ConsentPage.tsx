import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Check, ExternalLink } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function ConsentPage() {
  const navigate = useNavigate();
  const { theme, t } = useApp();
  const [termsChecked, setTermsChecked] = useState(false);
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [codeChecked, setCodeChecked] = useState(false);
  const [mainConsent, setMainConsent] = useState(false);

  const bgColor = theme === 'dark' ? 'bg-[#0D1117]' : 'bg-gray-50';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';
  const textSecondary = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
  const cardBg = theme === 'dark' ? 'bg-[#161B22]' : 'bg-white';
  const borderColor = theme === 'dark' ? 'border-[#30363d]' : 'border-gray-200';

  const handleContinue = () => {
    if (mainConsent) {
      navigate('/login');
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const handleMainConsentToggle = () => {
    const newMainConsentState = !mainConsent;
    setMainConsent(newMainConsentState);

    // When checking the main consent, automatically check all three top checkboxes
    if (newMainConsentState) {
      setTermsChecked(true);
      setPrivacyChecked(true);
      setCodeChecked(true);
    }
    // When unchecking, keep the top checkboxes as they are (don't auto-uncheck)
  };

  const CheckboxButton = ({
    checked,
    onClick,
    label,
    url
  }: {
    checked: boolean;
    onClick: () => void;
    label: string;
    url?: string;
  }) => (
    <div className={`w-full flex items-center gap-3 px-4 py-4 hover:bg-[#0D1117] transition-colors`}>
      {/* Checkbox */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="flex-shrink-0"
      >
        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
          checked ? 'bg-[#00E5B8] border-[#00E5B8]' : 'border-gray-500'
        }`}>
          {checked && <Check className="w-4 h-4 text-[#0D1117]" strokeWidth={3} />}
        </div>
      </button>

      {/* Link */}
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 flex items-center justify-between text-sm hover:text-[#00E5B8] transition-colors ${textColor} group`}
        >
          <span>{label}</span>
          <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-[#00E5B8] transition-colors" />
        </a>
      ) : (
        <span className={`flex-1 text-sm ${textColor}`}>{label}</span>
      )}
    </div>
  );

  return (
    <div className={`flex-1 ${bgColor} ${textColor} flex items-center justify-center px-6 pb-20`}>
      <div className="w-full max-w-md flex flex-col">
        {/* Title */}
        <h1 className={`text-2xl font-bold text-center mb-4 ${textColor}`}>
          {t('consentTitle')}
        </h1>

        {/* Subtitle */}
        <p className={`text-center mb-8 text-sm leading-relaxed ${textSecondary}`}>
          {t('consentSubtitle')}
        </p>

        {/* Consent Items Box */}
        <div className={`${cardBg} border ${borderColor} rounded-xl mb-6 overflow-hidden divide-y ${borderColor}`}>
          <CheckboxButton
            checked={termsChecked}
            onClick={() => setTermsChecked(!termsChecked)}
            label={t('termsOfService')}
            url="https://dealersync.app/terms"
          />
          <CheckboxButton
            checked={privacyChecked}
            onClick={() => setPrivacyChecked(!privacyChecked)}
            label={t('privacyPolicy')}
            url="https://dealersync.app/privacy"
          />
          <CheckboxButton
            checked={codeChecked}
            onClick={() => setCodeChecked(!codeChecked)}
            label={t('businessCode')}
            url="https://dealersync.app/commercial-code"
          />
        </div>

        {/* Main Consent Checkbox */}
        <button
          onClick={handleMainConsentToggle}
          className="flex items-start gap-3 mb-8"
        >
          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
            mainConsent ? 'bg-[#00E5B8] border-[#00E5B8]' : 'border-gray-500'
          }`}>
            {mainConsent && <Check className="w-4 h-4 text-[#0D1117]" strokeWidth={3} />}
          </div>
          <span className={`text-sm text-left ${textColor}`}>
            {t('mainConsent')}
          </span>
        </button>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {/* Cancel Button */}
          <button
            onClick={handleCancel}
            className={`flex-1 border-2 ${borderColor} ${textColor} py-3 rounded-xl font-semibold hover:bg-[#161B22] transition-colors`}
          >
            {t('cancel')}
          </button>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            disabled={!mainConsent}
            className={`flex-[2] py-3 rounded-xl font-semibold transition-colors ${
              mainConsent
                ? 'bg-[#00E5B8] text-[#0D1117] hover:bg-[#00d4aa]'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            {t('continueLoginSignup')}
          </button>
        </div>
      </div>
    </div>
  );
}
