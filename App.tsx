
import React, { useState, useCallback } from 'react';
import { AppView, GeneratedImage } from './types';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import ImageGenerator from './components/ImageGenerator';
import ImageEnhancer from './components/ImageEnhancer';
import Library from './components/Library';
import CreditModal from './components/CreditModal';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [credits, setCredits] = useState<number>(0);
  const [view, setView] = useState<AppView>(AppView.GENERATOR);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isCreditModalOpen, setIsCreditModalOpen] = useState<boolean>(false);

  const handleLogin = useCallback(() => {
    setIsAuthenticated(true);
    setCredits(10); // Grant 10 free trial credits on login
  }, []);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setCredits(0);
    setGeneratedImages([]);
    setView(AppView.GENERATOR);
  }, []);

  const handleSuccess = useCallback((newImage: GeneratedImage) => {
    setGeneratedImages(prev => [newImage, ...prev]);
    setCredits(prev => Math.max(0, prev - 1));
  }, []);

  const handlePurchaseCredits = useCallback(() => {
    setCredits(prev => prev + 50); // Add 50 credits from "Basic Pack"
    setIsCreditModalOpen(false);
  }, []);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header
        credits={credits}
        currentView={view}
        onSetView={setView}
        onLogout={handleLogout}
      />
      <main className="pt-20">
        {view === AppView.GENERATOR && (
          <ImageGenerator
            onGenerationSuccess={handleSuccess}
            credits={credits}
            onRequireCredits={() => setIsCreditModalOpen(true)}
          />
        )}
        {view === AppView.ENHANCER && (
          <ImageEnhancer
            onEnhancementSuccess={handleSuccess}
            credits={credits}
            onRequireCredits={() => setIsCreditModalOpen(true)}
          />
        )}
        {view === AppView.LIBRARY && (
          <Library images={generatedImages} />
        )}
      </main>
      {isCreditModalOpen && (
        <CreditModal
          onClose={() => setIsCreditModalOpen(false)}
          onPurchase={handlePurchaseCredits}
        />
      )}
    </div>
  );
};

export default App;
