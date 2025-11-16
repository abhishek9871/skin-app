
import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import type { AnalysisResult } from '../types';

interface ResultDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
}

const Section: React.FC<{ title: string; children: React.ReactNode, icon: React.ReactNode }> = ({ title, children, icon }) => (
  <div className="mb-6">
    <h3 className="flex items-center text-xl font-bold text-brand-primary mb-3">
        <span className="mr-3">{icon}</span>
        {title}
    </h3>
    {children}
  </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  return (
    <Card className="animate-fade-in">
        <div className="p-4 bg-yellow-100 border-l-4 border-brand-accent text-yellow-800 rounded-r-lg mb-8">
            <p className="font-bold">Disclaimer</p>
            <p>{result.disclaimer}</p>
        </div>
        
        <Section title="Potential Issues" icon={<IconClipboardList />}>
            <div className="space-y-4">
            {result.potentialIssues.map((issue, index) => (
                <div key={index} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="font-bold text-lg text-blue-800">{issue.name} <span className="text-sm font-medium text-blue-600 bg-blue-200 py-0.5 px-2 rounded-full ml-2">{issue.confidence} confidence</span></p>
                    <p className="text-brand-text-light mt-1">{issue.description}</p>
                </div>
            ))}
            </div>
        </Section>
        
        <Section title="Possible Causes" icon={<IconSearch />}>
            <ul className="list-disc list-inside space-y-1 text-brand-text-light">
            {result.causalFactors.map((factor, index) => <li key={index}>{factor}</li>)}
            </ul>
        </Section>

        <Section title="Recommended Actions" icon={<IconChecklist />}>
            <ul className="list-decimal list-inside space-y-2 text-brand-text-light">
            {result.recommendedActions.map((action, index) => <li key={index}>{action}</li>)}
            </ul>
        </Section>

        <Section title="Suggested Routine" icon={<IconSunMoon />}>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-bold text-lg text-gray-700">☀️ Morning (AM)</h4>
                    <ul className="mt-2 space-y-2">
                        {result.recommendedRoutine.am.map((step, index) => (
                           <li key={index} className="flex items-center">
                                <span className="bg-brand-secondary text-brand-primary w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center mr-3">{index + 1}</span>
                                {step}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-bold text-lg text-gray-700">🌙 Evening (PM)</h4>
                     <ul className="mt-2 space-y-2">
                        {result.recommendedRoutine.pm.map((step, index) => (
                           <li key={index} className="flex items-center">
                                <span className="bg-brand-primary text-white w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center mr-3">{index + 1}</span>
                                {step}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Section>
      
      <div className="mt-8 text-center">
        <Button onClick={onReset} variant="secondary">Start New Analysis</Button>
      </div>
    </Card>
  );
};

// SVG Icons
const IconClipboardList: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
);
const IconSearch: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const IconChecklist: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const IconSunMoon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
);
