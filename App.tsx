import React, { useState, useEffect } from 'react';
import Template1 from './components/Template1';
import Template2 from './components/Template2';
import ThemeToggle from './components/ThemeToggle';
import { TRIG_PROBLEM_1, TRIG_PROBLEM_2, TRIG_PROBLEM_3, CI_PROBLEM_1, CI_PROBLEM_2, CI_PROBLEM_3 } from './constants';

type ProblemId = 'trig1' | 'trig2' | 'trig3' | 'ci1' | 'ci2' | 'ci3';

const problemMap = {
  trig1: { component: Template1, data: TRIG_PROBLEM_1 },
  trig2: { component: Template1, data: TRIG_PROBLEM_2 },
  trig3: { component: Template1, data: TRIG_PROBLEM_3 },
  ci1: { component: Template2, data: CI_PROBLEM_1 },
  ci2: { component: Template2, data: CI_PROBLEM_2 },
  ci3: { component: Template2, data: CI_PROBLEM_3 },
};

const App: React.FC = () => {
  const [activeProblem, setActiveProblem] = useState<ProblemId>('trig1');
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme');
      if (storedTheme) {
        return storedTheme;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const renderProblem = () => {
    const { component: Component, data } = problemMap[activeProblem];
    // @ts-ignore
    return <Component data={data} />;
  };

  const NavButton: React.FC<{ problemId: ProblemId; label: string }> = ({ problemId, label }) => (
    <button
      onClick={() => setActiveProblem(problemId)}
      className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
        activeProblem === problemId
          ? 'bg-sky-600 text-white shadow-md'
          : 'bg-white text-sky-600 hover:bg-sky-100 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-slate-100 dark:bg-slate-900 min-h-screen p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      <header className="text-center mb-8 relative">
        <div className="absolute top-0 right-0">
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
          Math Problem Solver
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          Using Visual Templates for Trigonometry & Compound Interest
        </p>
      </header>

      <nav className="flex justify-center flex-wrap gap-3 mb-8 p-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-sm sticky top-4 z-50 max-w-fit mx-auto">
        <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="font-bold text-slate-600 dark:text-slate-300 mr-2">Template 1:</span>
            <NavButton problemId="trig1" label="Trigonometry #1" />
            <NavButton problemId="trig2" label="Trigonometry #2" />
            <NavButton problemId="trig3" label="Trigonometry #3" />
        </div>
        <div className="w-px bg-slate-300 dark:bg-slate-600 h-8 hidden sm:block mx-2"></div>
        <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="font-bold text-slate-600 dark:text-slate-300 mr-2">Template 2:</span>
            <NavButton problemId="ci1" label="Compound Interest #1" />
            <NavButton problemId="ci2" label="Compound Interest #2" />
            <NavButton problemId="ci3" label="Compound Interest #3" />
        </div>
      </nav>

      <main className="animate-fadeIn" key={activeProblem}>
        {renderProblem()}
      </main>
      
      <footer className="text-center mt-12 text-slate-500 dark:text-slate-400 text-sm space-y-1">
        <p>Built by Md Razeen</p>
        <p>
          <a href="mailto:mohammadrazeeniqbal@gmail.com" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Email: mohammadrazeeniqbal@gmail.com</a>
          <span className="mx-2">|</span>
          <a href="tel:7207216883" className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">Phone: 7207216883</a>
        </p>
      </footer>
    </div>
  );
};

export default App;