import React from 'react';
import { useLanguage } from '../LanguageContext';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="py-8 px-4 relative max-w-7xl mx-auto">
      {/* Language Switcher */}
      <div className="absolute right-4 top-4 md:top-8">
        <div className="inline-flex bg-studio-800 rounded-full p-1 border border-studio-700 shadow-lg">
          <button
            onClick={() => setLanguage('zh')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
              language === 'zh'
                ? 'bg-studio-gold text-studio-900 shadow'
                : 'text-gray-400 hover:text-white'
            }`}
            id="lang-zh"
          >
            中文
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
              language === 'en'
                ? 'bg-studio-gold text-studio-900 shadow'
                : 'text-gray-400 hover:text-white'
            }`}
            id="lang-en"
          >
            EN
          </button>
        </div>
      </div>

      <div className="text-center mt-8 md:mt-4">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-studio-gold via-white to-studio-gold mb-4">
          {t('headerTitle')}
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
          {t('headerSubtitle')}
        </p>
      </div>
    </header>
  );
};

export default Header;