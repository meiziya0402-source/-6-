import React from 'react';
import { GeneratedImage, GenerationStatus, StyleConfig } from '../types';
import { useLanguage, Translations } from '../LanguageContext';

interface ResultCardProps {
  styleConfig: StyleConfig;
  data: GeneratedImage;
  onRetry: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ styleConfig, data, onRetry }) => {
  const { t } = useLanguage();
  const isLoading = data.status === GenerationStatus.LOADING;
  const isError = data.status === GenerationStatus.ERROR;
  const isSuccess = data.status === GenerationStatus.SUCCESS;

  const titleKey = `style_${styleConfig.id}_title` as keyof Translations;
  const descKey = `style_${styleConfig.id}_desc` as keyof Translations;
  const title = t(titleKey) || styleConfig.title;
  const description = t(descKey) || styleConfig.description;

  return (
    <div className="bg-studio-800 rounded-xl overflow-hidden shadow-lg border border-studio-700 flex flex-col h-full transition-transform duration-300 hover:scale-[1.02]" id={`card-${styleConfig.id}`}>
      {/* Image Area */}
      <div className="relative aspect-[3/4] bg-studio-900 w-full">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <div className="w-12 h-12 border-4 border-studio-gold/30 border-t-studio-gold rounded-full animate-spin mb-4" id={`loader-spinner-${styleConfig.id}`}></div>
            <p className="text-gray-400 text-sm animate-pulse text-center" id={`loader-text-${styleConfig.id}`}>{t('developing')}</p>
          </div>
        )}

        {isError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-red-400 mb-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <p className="text-red-300 text-sm mb-4" id={`error-text-${styleConfig.id}`}>{t('failed')}</p>
            <button 
              onClick={onRetry}
              className="px-4 py-2 bg-studio-700 hover:bg-studio-600 rounded text-xs text-white uppercase tracking-wider transition-colors"
              id={`retry-btn-${styleConfig.id}`}
            >
              {t('retry')}
            </button>
          </div>
        )}

        {isSuccess && data.imageUrl && (
          <>
            <img 
              src={data.imageUrl} 
              alt={title} 
              className="w-full h-full object-cover"
              id={`image-${styleConfig.id}`}
            />
            {/* Download Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <a 
                href={data.imageUrl} 
                download={`portrait-${styleConfig.id}.png`}
                className="p-3 bg-white/10 backdrop-blur hover:bg-white/20 rounded-full text-white transition-colors"
                title={t('download')}
                id={`download-link-${styleConfig.id}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
              </a>
            </div>
          </>
        )}
        
        {/* Empty State */}
        {data.status === GenerationStatus.IDLE && (
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
        )}
      </div>

      {/* Info Area */}
      <div className="p-4 bg-studio-800 flex-grow border-t border-studio-700">
        <h3 className="text-lg font-serif font-semibold text-gray-100" id={`title-${styleConfig.id}`}>{title}</h3>
        <p className="text-xs text-gray-400 mt-1 line-clamp-2" id={`desc-${styleConfig.id}`}>{description}</p>
      </div>
    </div>
  );
};

export default ResultCard;