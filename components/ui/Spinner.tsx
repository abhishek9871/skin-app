
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="w-16 h-16 border-4 border-brand-secondary border-t-brand-primary rounded-full animate-spin"></div>
    </div>
  );
};
