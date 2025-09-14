
import React from 'react';

const SparklesIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M19 3v4M17 5h4M12 21l-2.5-5.5L4 13l5.5-2.5L12 5l2.5 5.5L20 13l-5.5 2.5L12 21z" />
  </svg>
);

export default SparklesIcon;
