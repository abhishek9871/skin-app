
import React, { useState } from 'react';
import { Header } from './components/Header';
import { SkinAnalyzer } from './components/SkinAnalyzer';
import { IngredientChecker } from './components/IngredientChecker';
import { MythDebunker } from './components/MythDebunker';
import { Tabs } from './components/Tabs';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Analyzer);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Analyzer:
        return <SkinAnalyzer />;
      case Tab.Ingredients:
        return <IngredientChecker />;
      case Tab.Myths:
        return <MythDebunker />;
      default:
        return <SkinAnalyzer />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans">
      <Header />
      <main className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-primary">Your Personal Skincare Guide</h1>
          <p className="mt-2 text-lg text-brand-text-light">
            AI-powered insights to help you understand and care for your skin.
          </p>
        </div>
        
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="mt-8">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center p-6 text-sm text-gray-500">
        <p>Disclaimer: This tool is for informational purposes only and not a substitute for professional medical advice. Always consult a dermatologist.</p>
        <p className="mt-1">&copy; {new Date().getFullYear()} Teen Skin AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
