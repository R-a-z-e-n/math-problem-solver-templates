import React, { useState } from 'react';

const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

const CopyToClipboardButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    if (!navigator.clipboard) {
        console.warn('Clipboard API not available');
        return;
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="text-center mb-6">
        <button
          onClick={handleCopy}
          className={`relative w-36 h-10 inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${
            isCopied
              ? 'bg-green-100 text-green-800 dark:bg-green-800/50 dark:text-green-200 focus:ring-green-500'
              : 'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 focus:ring-sky-500'
          }`}
          aria-live="polite"
        >
          <span className={`absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300 ease-in-out ${!isCopied ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <CopyIcon className="w-5 h-5" />
            <span>Copy Problem</span>
          </span>
          <span className={`absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300 ease-in-out ${isCopied ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <CheckIcon className="w-5 h-5" />
            <span>Copied!</span>
          </span>
        </button>
    </div>
  );
};

export default CopyToClipboardButton;