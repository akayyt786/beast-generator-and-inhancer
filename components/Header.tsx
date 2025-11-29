
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  credits: number;
  currentView: AppView;
  onSetView: (view: AppView) => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ credits, currentView, onSetView, onLogout }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700/50 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm3.707 7.707a1 1 0 0 0-1.414-1.414L12 10.586 9.707 8.293a1 1 0 0 0-1.414 1.414L10.586 12l-2.293 2.293a1 1 0 1 0 1.414 1.414L12 13.414l2.293 2.293a1 1 0 0 0 1.414-1.414L13.414 12l2.293-2.293z"/>
            </svg>
            <h1 className="text-xl font-bold tracking-wider text-white">Beast's Generator</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onSetView(AppView.GENERATOR)}
              className={`text-sm font-medium transition-colors ${currentView === AppView.GENERATOR ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}
            >
              Generator
            </button>
            <button
              onClick={() => onSetView(AppView.ENHANCER)}
              className={`text-sm font-medium transition-colors ${currentView === AppView.ENHANCER ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}
            >
              Enhancer
            </button>
            <button
              onClick={() => onSetView(AppView.LIBRARY)}
              className={`text-sm font-medium transition-colors ${currentView === AppView.LIBRARY ? 'text-indigo-400' : 'text-gray-400 hover:text-white'}`}
            >
              My Library
            </button>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-800 px-3 py-1.5 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 0 0-.567-.267zM11.567 9.182c-.158.103-.346.196-.567.267V7.75a2.5 2.5 0 0 0 .567.267zM10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
            </svg>
            <span className="text-sm font-semibold">{credits} Credits</span>
          </div>
          <button
            onClick={onLogout}
            className="text-sm font-medium bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-full transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
