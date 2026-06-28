import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import ResultCard from './components/ResultCard';
import { PORTRAIT_STYLES } from './constants';
import { GeneratedImage, GenerationMap, GenerationStatus, StyleConfig } from './types';
import { generatePortrait } from './services/geminiService';
import { LanguageProvider, useLanguage } from './LanguageContext';

const AppContent: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const { t } = useLanguage();
  
  // Initialize state map for all styles
  const [generations, setGenerations] = useState<GenerationMap>(() => {
    const initial: GenerationMap = {};
    PORTRAIT_STYLES.forEach(style => {
      initial[style.id] = { styleId: style.id, status: GenerationStatus.IDLE };
    });
    return initial;
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const updateGenerationStatus = (id: string, status: GenerationStatus, imageUrl?: string, error?: string) => {
    setGenerations(prev => ({
      ...prev,
      [id]: {
        styleId: id,
        status,
        imageUrl,
        error
      }
    }));
  };

  const processGeneration = async (style: StyleConfig, image: string) => {
    try {
      updateGenerationStatus(style.id, GenerationStatus.LOADING);
      const resultUrl = await generatePortrait(image, style.prompt);
      updateGenerationStatus(style.id, GenerationStatus.SUCCESS, resultUrl);
    } catch (err: any) {
      updateGenerationStatus(style.id, GenerationStatus.ERROR, undefined, err.message || 'Unknown error');
    }
  };

  const handleStartGeneration = async () => {
    if (!sourceImage) return;
    
    setIsGenerating(true);

    // We trigger all generations. 
    // Note: Gemini API allows concurrent requests, but browser limits might apply. 
    // Since we want 6 distinct results, parallel execution is best for UX.
    const promises = PORTRAIT_STYLES.map(style => processGeneration(style, sourceImage));
    
    await Promise.allSettled(promises);
    setIsGenerating(false);
  };

  const handleRetry = (styleId: string) => {
    if (!sourceImage) return;
    const style = PORTRAIT_STYLES.find(s => s.id === styleId);
    if (style) {
      processGeneration(style, sourceImage);
    }
  };

  // Fix: Explicitly type 'g' as GeneratedImage to avoid "Property 'status' does not exist on type 'unknown'" error
  const hasStarted = Object.values(generations).some((g: GeneratedImage) => g.status !== GenerationStatus.IDLE);

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="container mx-auto max-w-7xl px-4">
        <UploadSection 
          onImageSelected={(img) => {
            setSourceImage(img);
            // Reset generations when new image uploaded
            const reset: GenerationMap = {};
            PORTRAIT_STYLES.forEach(style => {
              reset[style.id] = { styleId: style.id, status: GenerationStatus.IDLE };
            });
            setGenerations(reset);
          }}
          isProcessing={isGenerating}
        />

        {sourceImage && !hasStarted && (
           <div className="flex justify-center mb-16">
             <button
                onClick={handleStartGeneration}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-studio-gold font-serif text-lg rounded-full hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-studio-gold ring-offset-studio-900"
                id="generate-button"
             >
               <span className="mr-2">✨</span>
               {t('generateButton')}
               <span className="absolute -right-1 -top-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-100 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                </span>
             </button>
           </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTRAIT_STYLES.map((style) => (
            <ResultCard
              key={style.id}
              styleConfig={style}
              data={generations[style.id]}
              onRetry={() => handleRetry(style.id)}
            />
          ))}
        </div>
      </main>
      
      <footer className="mt-20 py-8 text-center text-gray-600 text-sm border-t border-studio-800">
        <p id="copyright-text">{t('copyright')}</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;