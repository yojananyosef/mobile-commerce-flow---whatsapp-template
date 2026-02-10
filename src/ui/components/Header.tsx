
import React from 'react';
import { STORE_CONFIG } from '../../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-white px-4 pt-6 pb-4 border-b border-gray-100 shadow-sm">
      <div className="flex flex-col items-center text-center">
        <img 
          src={STORE_CONFIG.logo} 
          alt={STORE_CONFIG.name} 
          className="w-20 h-20 rounded-full object-cover shadow-md mb-3 border-2 border-white ring-2 ring-gray-100"
        />
        <h1 className="text-2xl font-bold text-gray-900">{STORE_CONFIG.name}</h1>
        <p className="text-sm font-medium text-primary mb-2">
          {STORE_CONFIG.tagline}
        </p>
        <p className="text-sm text-gray-500 max-w-xs mx-auto">
          {STORE_CONFIG.description}
        </p>
      </div>
    </header>
  );
};

export default Header;
