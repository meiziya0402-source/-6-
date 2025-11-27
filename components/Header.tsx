import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-4 text-center">
      <h1 className="font-serif text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-studio-gold via-white to-studio-gold mb-4">
        AI Portrait Studio
      </h1>
      <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
        Upload one selfie, and our AI photographer will capture you in 6 distinct professional styles.
        Powered by Gemini Nano.
      </p>
    </header>
  );
};

export default Header;