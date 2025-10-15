import React from 'react';

const LightbulbIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
);

interface ConceptExplanationProps {
  title: string;
  problemTitle: string;
  problemQuestion: string;
  children: React.ReactNode;
}

const ConceptExplanation: React.FC<ConceptExplanationProps> = ({ title, problemTitle, problemQuestion, children }) => {
  return (
    <div className="max-w-5xl mx-auto mt-12 bg-sky-50/70 dark:bg-slate-800/50 border border-sky-200 dark:border-slate-700 rounded-xl shadow-sm overflow-hidden transition-colors duration-300">
      <div className="bg-white dark:bg-slate-800 p-6 border-b border-sky-200 dark:border-slate-700 transition-colors duration-300">
          <h3 className="font-bold text-lg text-slate-500 dark:text-slate-400 mb-1">Context for the explanation below:</h3>
          <p className="text-xl font-semibold text-slate-800 dark:text-slate-100">{problemTitle}</p>
          <p className="mt-2 text-slate-600 dark:text-slate-300 italic">"{problemQuestion}"</p>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-shrink-0">
            <LightbulbIcon className="w-8 h-8 text-sky-500 dark:text-sky-400" />
          </div>
          <h2 className="text-2xl font-bold text-sky-800 dark:text-sky-300">{title}</h2>
        </div>
        <div className="prose prose-lg max-w-none">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ConceptExplanation;