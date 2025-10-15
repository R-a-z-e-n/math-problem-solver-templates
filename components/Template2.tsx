import React from 'react';
import type { CIProblemData } from '../types';
import CopyToClipboardButton from './CopyToClipboardButton';
import ConceptExplanation from './ConceptExplanation';


const InterestIcon: React.FC = () => (
  <svg className="w-24 h-32 text-green-500 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 10v-1m0 0c-1.11 0-2.08-.402-2.599-1M9.401 16c-.519-.598-.9-1.402-.9-2.5C8.5 12.015 9.895 11 11.5 11c1.605 0 3 .985 3 2.5 0 1.098-.38 1.902-.9 2.5m-3.2 0h3.2M3 10h18M3 14h18m-9-4v8"></path>
  </svg>
);

const LongArrow: React.FC = () => (
  <div className="absolute top-[3.25rem] left-1/2 -translate-x-1/2 z-0">
    <div className="w-0.5 h-[50px] bg-white dark:bg-black mx-auto"></div>
    <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent border-t-white dark:border-t-black"></div>
  </div>
);

const Template2: React.FC<{ data: CIProblemData }> = ({ data }) => {
  const { initialStep, solveForRate, rightSide } = data;
  const power = initialStep.time;
  const interactiveClass = "transition-all duration-200 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-sky-400 dark:hover:ring-sky-400 cursor-pointer rounded-md";
  
  return (
    <div className="font-['Calibri']">
      <h2 className="text-3xl font-bold text-center mb-2 text-slate-700 dark:text-slate-200">{data.title}</h2>
      <p className="text-xl text-center mb-4 text-slate-500 dark:text-slate-400 max-w-4xl mx-auto">{data.question}</p>
      <CopyToClipboardButton textToCopy={`${data.title}\n\n${data.question}`} />
      <div className="max-w-6xl mx-auto flex gap-0 shadow-lg dark:shadow-2xl dark:shadow-sky-900/20 rounded-xl p-12 relative bg-slate-50 dark:bg-slate-800 text-2xl font-bold text-slate-800 dark:text-slate-200 transition-colors duration-300">
        <div className="w-10 relative mr-2.5">
          {[50, 216, 369, 525, 647].map((top, i) => (
            <div key={i} className="absolute left-0 text-3xl text-slate-500 dark:text-slate-400" style={{ top: `${top}px` }}>➜</div>
          ))}
        </div>

        <div className="flex-[1.2_1_0%] flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <span className={`bg-white dark:bg-slate-700 py-0.5 px-3 shadow-sm z-10 ${interactiveClass}`}>{initialStep.principal}</span>
            <span>=</span>
            <div className="bg-[#ffeaea] dark:bg-rose-900/30 p-2.5 flex items-center rounded-lg shadow-md">
              <span className="text-8xl font-thin">[</span> 1 +
              <div className="inline-flex flex-col items-center justify-center mx-1">
                <span className={`py-1 px-4 inline-block mx-1 shadow-sm bg-[#EBE0C7] text-black ${interactiveClass}`}>{initialStep.rateVar}</span>
                <span className="border-t-2 border-black dark:border-slate-300 py-0 px-1.5">100</span>
              </div>
              <span className="text-8xl font-thin">]</span>
              <sup className="text-2xl -top-4">{power}</sup>
            </div>
            <span>=</span>
            <span className={`bg-white dark:bg-slate-700 py-0.5 px-3 shadow-sm z-10 ${interactiveClass}`}>{initialStep.amount}</span>
          </div>

          <div className="relative left-[130px] flex flex-col gap-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="bg-[#ffeaea] dark:bg-rose-900/30 p-2.5 flex items-center rounded-lg shadow-md">
                <span className="text-8xl font-thin">[</span> 1 +
                <div className="inline-flex flex-col items-center justify-center mx-1">
                  <span className={`py-1 px-4 inline-block mx-1 shadow-sm bg-[#EBE0C7] text-black ${interactiveClass}`}>{initialStep.rateVar}</span>
                  <span className="border-t-2 border-black dark:border-slate-300 py-0 px-1.5">100</span>
                </div>
                <span className="text-8xl font-thin">]</span><sup className="text-2xl -top-4">{power}</sup>
              </div>
              <span>=</span>
              <div className="inline-flex flex-col items-center justify-center mx-1">
                <span className={`py-1 px-4 ${interactiveClass}`}>{solveForRate.amount}</span>
                <span className="border-t-2 border-black dark:border-slate-300 w-full text-center"><span className={`py-1 px-4 inline-block ${interactiveClass}`}>{solveForRate.principal}</span></span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="bg-[#ffeaea] dark:bg-rose-900/30 p-2.5 flex items-center rounded-lg shadow-md">
                <span className="text-8xl font-thin">[</span> 1 +
                <div className="inline-flex flex-col items-center justify-center mx-1">
                  <span className={`py-1 px-4 inline-block mx-1 shadow-sm bg-[#EBE0C7] text-black ${interactiveClass}`}>{initialStep.rateVar}</span>
                  <span className="border-t-2 border-black dark:border-slate-300 py-0 px-1.5">100</span>
                </div>
                <span className="text-8xl font-thin">]</span><sup className="text-2xl -top-4">{power}</sup>
              </div>
              <span>=</span>
              <div className="inline-flex flex-col items-center justify-center mx-1">
                <span className={`py-1 px-4 ${interactiveClass}`}>{solveForRate.simplifiedFraction.num}</span>
                <span className="border-t-2 border-black dark:border-slate-300 w-full text-center"><span className={`py-1 px-4 inline-block ${interactiveClass}`}>{solveForRate.simplifiedFraction.den}</span></span>
              </div>
            </div>

            <div className="flex justify-between gap-5 relative items-center">
              <div className="bg-[#ffeaea] dark:bg-rose-900/30 p-2.5 flex items-center rounded-lg shadow-md">
                <span className="text-8xl font-thin">[</span> 1 +
                <div className="inline-flex flex-col items-center justify-center mx-1">
                  <span className={`py-1 px-4 inline-block mx-1 shadow-sm bg-[#EBE0C7] text-black ${interactiveClass}`}>{initialStep.rateVar}</span>
                  <span className="border-t-2 border-black dark:border-slate-300 py-0 px-1.5">100</span>
                </div>
                <span className="text-8xl font-thin">]</span>
              </div>
              <span>=</span>
              <div className="inline-flex flex-col items-center justify-center mx-1">
                <span className={`py-1 px-4 bg-white dark:bg-slate-700 shadow-sm bg-[#FFB686] text-black ${interactiveClass}`}>{solveForRate.cubedRoot.num}</span>
                <span className="border-t-2 border-black dark:border-slate-300 w-full text-center py-1 px-4 bg-white dark:bg-slate-700 shadow-sm bg-[#F3DDFF] text-black"><span className={interactiveClass}>{solveForRate.cubedRoot.den}</span></span>
              </div>
              <div className="w-0 border-l-2 border-dashed border-black dark:border-slate-400 h-16 relative top-1"></div>
              <div className="bg-slate-800 dark:bg-slate-200 text-white dark:text-black py-2.5 px-3.5 rounded-lg text-2xl shadow-lg flex gap-2.5 transition-colors duration-300">
                {solveForRate.cubedRoot.num}³ = {solveForRate.simplifiedFraction.num}<br />
                {solveForRate.cubedRoot.den}³ = {solveForRate.simplifiedFraction.den}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className={`py-1 px-4 inline-block mx-1 shadow-sm bg-[#EBE0C7] text-black ${interactiveClass}`}>{initialStep.rateVar}</span>
            <span>=</span>
            <div className="inline-flex flex-col items-center justify-center mx-1">
              <span className={`py-1 px-4 bg-white dark:bg-slate-700 shadow-sm bg-[#F8BACA] text-black ${interactiveClass}`}>{solveForRate.cubedRoot.num - solveForRate.cubedRoot.den}</span>
              <span className="border-t-2 border-black dark:border-slate-300 w-full text-center py-1 px-4 bg-white dark:bg-slate-700 shadow-sm bg-[#F3DDFF] text-black"><span className={interactiveClass}>{solveForRate.cubedRoot.den}</span></span>
            </div>
            <span>× 100</span>
            <span className={`py-1 px-4 inline-block mx-1 shadow-sm bg-[#EBE0C7] text-black ml-20 ${interactiveClass}`}>{initialStep.rateVar}</span>
            <span>=</span>
            <span className={`bg-white dark:bg-slate-700 py-0.5 px-3 shadow-sm z-10 ${interactiveClass}`}>{solveForRate.finalRate}%</span>
          </div>
        </div>

        <div className="flex-[1.2_1_0%] flex flex-col gap-4 pl-14">
          <div className="flex items-center gap-2.5 bg-white dark:bg-slate-700/50 border-2 border-dashed border-slate-500 dark:border-slate-500 p-2.5 rounded-xl transition-colors duration-300">
            <InterestIcon />
            <div className="flex flex-col gap-1">
              <span>Interest Compounded Annually</span>
              <div className="relative">
                <div className="bg-slate-800 dark:bg-slate-200 text-black p-4 rounded-lg shadow-lg text-center flex gap-8 z-10 relative transition-colors duration-300">
                  <span className={`bg-white dark:bg-slate-700 dark:text-slate-200 py-0.5 px-3 shadow-sm z-10 ${interactiveClass}`}>{rightSide.principal}</span>
                  <span className={`bg-white dark:bg-slate-700 dark:text-slate-200 py-0.5 px-3 shadow-sm z-10 bg-[#FFBFBD] text-black ${interactiveClass}`}>{rightSide.time}</span>
                  <span className={`bg-white dark:bg-slate-700 dark:text-slate-200 py-0.5 px-3 shadow-sm z-10 ${interactiveClass}`}>{rightSide.amount}</span>
                </div>
                <LongArrow />
              </div>
              <span className="text-center">years</span>
            </div>
          </div>

          <div className="bg-slate-800 dark:bg-slate-200 text-white dark:text-black p-4 rounded-lg shadow-lg text-center leading-tight transition-colors duration-300">
            Amount of the same sum in {rightSide.time} years at<br /> the same rate of compound interest
          </div>

          <div className="relative left-[126px] flex flex-col gap-y-5">
            <div className="flex items-center gap-2.5">
              <span>=</span>
              <span className={`bg-white dark:bg-slate-700 py-0.5 px-3 shadow-sm z-10 ${interactiveClass}`}>{rightSide.principal}</span>
              <div className="bg-[#ffeaea] dark:bg-rose-900/30 p-2.5 flex items-center rounded-lg shadow-md">
                <span className="text-8xl font-thin">[</span>1 +
                <div className="inline-flex flex-col items-center justify-center mx-1">
                  <span className={`py-1 px-4 ${interactiveClass}`}>{rightSide.rate}</span>
                  <span className="border-t-2 border-black dark:border-slate-300 w-full text-center">100</span>
                </div>
                <span className="text-8xl font-thin">]</span>
                <sup className="text-2xl -top-4">{rightSide.time}</sup>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span>=</span>
              <span className={`bg-white dark:bg-slate-700 py-0.5 px-3 shadow-sm z-10 ${interactiveClass}`}>{rightSide.principal}</span>
              <span>×</span>
              {Array.from({ length: rightSide.time }).map((_, i) => (
                <React.Fragment key={i}>
                  <div className="inline-flex flex-col items-center justify-center mx-1">
                    <span className={`py-1 px-4 ${interactiveClass}`}>{rightSide.fraction.num}</span>
                    <span className="border-t-2 border-black dark:border-slate-300 w-full text-center"><span className={interactiveClass}>{rightSide.fraction.den}</span></span>
                  </div>
                  {i < rightSide.time - 1 && <span>×</span>}
                </React.Fragment>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <span>=</span>
              <span className={`bg-[#1bad83] text-white py-0.5 px-3 shadow-sm text-3xl ${interactiveClass}`}>
                {rightSide.finalAmount}
              </span>
            </div>
          </div>
        </div>
      </div>
      <ConceptExplanation 
        title="Key Concept: Compound Interest"
        problemTitle={data.title}
        problemQuestion={data.question}
      >
        <div className="text-lg space-y-4 text-slate-700 dark:text-slate-300">
            <div>
                <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">Compound Interest Formula</h3>
                <p>This formula calculates the future value of an investment, where interest is calculated on the initial principal and also on the accumulated interest from previous periods.</p>
                <p className="font-mono mt-2 p-3 bg-slate-100 dark:bg-slate-700 rounded-md text-center">A = P (1 + r/n)<sup>nt</sup></p>
            </div>
            <div>
                <ul className="list-none mt-2 space-y-2">
                    <li><strong className="w-8 inline-block">A</strong> = Amount (future value)</li>
                    <li><strong className="w-8 inline-block">P</strong> = Principal (initial amount)</li>
                    <li><strong className="w-8 inline-block">r</strong> = Annual interest rate (in decimal form)</li>
                    <li><strong className="w-8 inline-block">n</strong> = Number of times interest is compounded per year</li>
                    <li><strong className="w-8 inline-block">t</strong> = Number of years</li>
                </ul>
                 <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 italic">For these problems, interest is compounded annually, so 'n' is equal to 1.</p>
            </div>
        </div>
      </ConceptExplanation>
    </div>
  );
};

export default Template2;