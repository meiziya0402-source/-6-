import React, { useCallback, useState } from 'react';
import { useLanguage } from '../LanguageContext';

interface UploadSectionProps {
  onImageSelected: (base64: string) => void;
  isProcessing: boolean;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onImageSelected, isProcessing }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const { t } = useLanguage();

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onImageSelected(result);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelected]);

  return (
    <div className="max-w-xl mx-auto mb-12 px-4" id="upload-section">
      <div className={`relative group border-2 border-dashed rounded-2xl transition-all duration-300 ${
        preview ? 'border-studio-gold/50 bg-studio-800/50' : 'border-gray-600 hover:border-gray-400 hover:bg-studio-800'
      }`}>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isProcessing}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 disabled:cursor-not-allowed"
          id="upload-input"
        />
        
        <div className="p-10 flex flex-col items-center justify-center min-h-[300px] text-center">
          {preview ? (
            <div className="relative w-full h-64 flex items-center justify-center">
              <img 
                src={preview} 
                alt="Upload preview" 
                className="max-h-full max-w-full rounded-lg shadow-2xl object-contain"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                <p className="text-white font-medium" id="upload-change-text">{t('clickToChange')}</p>
              </div>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 mb-4 rounded-full bg-studio-700 flex items-center justify-center text-gray-400 group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-white mb-2" id="upload-title">{t('uploadTitle')}</h3>
              <p className="text-gray-400 text-sm whitespace-pre-line" id="upload-desc">
                {t('uploadDesc')}
              </p>
            </>
          )}
        </div>
      </div>
      
      {preview && !isProcessing && (
        <div className="text-center mt-6">
           <p className="text-studio-gold animate-pulse text-sm uppercase tracking-widest font-semibold" id="upload-ready-text">{t('readyToGenerate')}</p>
        </div>
      )}
    </div>
  );
};

export default UploadSection;