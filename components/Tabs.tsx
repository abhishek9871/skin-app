
import React from 'react';
import { Tab } from '../types';

interface TabsProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const tabOptions = [
  { id: Tab.Analyzer, label: 'Skin Analyzer', icon: '🔬' },
  { id: Tab.Ingredients, label: 'Ingredient Checker', icon: '🌿' },
  { id: Tab.Myths, label: 'Myth Debunker', icon: '💡' },
];

export const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex justify-center border-b border-gray-200">
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 bg-gray-100 p-2 rounded-xl" role="tablist">
        {tabOptions.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full sm:w-auto flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-opacity-50 ${
              activeTab === tab.id
                ? 'bg-brand-primary text-white shadow'
                : 'text-brand-text-light hover:bg-gray-200'
            }`}
            role="tab"
            aria-selected={activeTab === tab.id}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};
