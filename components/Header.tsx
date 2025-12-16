import React from 'react';
import { BusFront, Home } from 'lucide-react';

interface HeaderProps {
  showBackButton: boolean;
  onBack: () => void;
}

export const Header: React.FC<HeaderProps> = ({ showBackButton, onBack }) => {
  return (
    <header className="bg-violet-700 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <BusFront className="w-6 h-6" />
          <h1 className="text-xl font-bold tracking-tight">CampusConnect</h1>
        </div>
        {showBackButton && (
          <button 
            onClick={onBack}
            className="text-sm bg-violet-800 hover:bg-violet-600 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-2"
          >
            <span>Home</span>
            <Home className="w-4 h-4" />
          </button>
        )}
      </div>
    </header>
  );
};
