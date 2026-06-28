import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'zh' | 'en';

export interface Translations {
  headerTitle: string;
  headerSubtitle: string;
  uploadTitle: string;
  uploadDesc: string;
  clickToChange: string;
  readyToGenerate: string;
  generateButton: string;
  generatingButton: string;
  copyright: string;
  developing: string;
  failed: string;
  retry: string;
  download: string;
  style_professional_title: string;
  style_professional_desc: string;
  style_fashion_title: string;
  style_fashion_desc: string;
  style_gallery_title: string;
  style_gallery_desc: string;
  style_bnw_art_title: string;
  style_bnw_art_desc: string;
  style_magazine_title: string;
  style_magazine_desc: string;
  style_cinematic_title: string;
  style_cinematic_desc: string;
}

const translations: Record<Language, Translations> = {
  zh: {
    headerTitle: 'AI 肖像工坊',
    headerSubtitle: '上传一张自拍，我们的 AI 摄影师将为您捕捉 6 种不同风格的专业肖像。由 Gemini Nano 强力驱动。',
    uploadTitle: '上传您的肖像自拍',
    uploadDesc: '拖拽到此处，或点击浏览文件。\n为获得最佳效果，请使用清晰且光照良好的面部照片。',
    clickToChange: '点击更换照片',
    readyToGenerate: '准备就绪，可以生成',
    generateButton: '生成 6 款肖像',
    generatingButton: '正在生成中的肖像...',
    copyright: '© 2025 AI 肖像工坊. 基于 Google Gemini Nano Banana 构建。',
    developing: '正在冲洗照片...',
    failed: '生成失败',
    retry: '重试',
    download: '下载高清原图',
    style_professional_title: '职业肖像',
    style_professional_desc: '美式专业职场风格',
    style_fashion_title: '时尚写真',
    style_fashion_desc: '高端商业写真风格',
    style_gallery_title: '美术馆迷失',
    style_gallery_desc: '现代艺术馆抓拍风格',
    style_bnw_art_title: '黑白艺术',
    style_bnw_art_desc: '细腻胶片质感',
    style_magazine_title: '杂志封面',
    style_magazine_desc: '复古好莱坞优雅风格',
    style_cinematic_title: '电影肖像',
    style_cinematic_desc: 'Moody 电影质感',
  },
  en: {
    headerTitle: 'AI Portrait Studio',
    headerSubtitle: 'Upload one selfie, and our AI photographer will capture you in 6 distinct professional styles. Powered by Gemini Nano.',
    uploadTitle: 'Upload your Portrait',
    uploadDesc: 'Drag and drop or click to browse.\nFor best results, use a clear, well-lit photo of your face.',
    clickToChange: 'Click to change photo',
    readyToGenerate: 'Ready to Generate',
    generateButton: 'Generate 6 Portraits',
    generatingButton: 'Generating portraits...',
    copyright: '© 2025 AI Portrait Studio. Created with Google Gemini Nano Banana.',
    developing: 'Developing photo...',
    failed: 'Generation failed',
    retry: 'Retry',
    download: 'Download High Res',
    style_professional_title: 'Professional',
    style_professional_desc: 'American professional workplace style',
    style_fashion_title: 'Fashion',
    style_fashion_desc: 'High-end commercial fashion style',
    style_gallery_title: 'Art Gallery',
    style_gallery_desc: 'Modern art gallery candid style',
    style_bnw_art_title: 'B&W Art',
    style_bnw_art_desc: 'Exquisite fine-art film texture',
    style_magazine_title: 'Magazine Cover',
    style_magazine_desc: 'Vintage Hollywood elegance style',
    style_cinematic_title: 'Cinematic',
    style_cinematic_desc: 'Moody cinematic film texture',
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('app_language');
    if (stored === 'zh' || stored === 'en') {
      return stored;
    }
    return 'zh'; // Default language is Chinese
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language', lang);
  };

  const t = (key: keyof Translations): string => {
    return translations[language][key] || translations['zh'][key] || '';
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
