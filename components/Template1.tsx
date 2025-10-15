import React from 'react';
import type { TrigProblemData } from '../types';
import CopyToClipboardButton from './CopyToClipboardButton';
import ConceptExplanation from './ConceptExplanation';

const ArrowIcon: React.FC = () => (
  <svg className="w-12 h-12 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
  </svg>
);

const Template1: React.FC<{ data: TrigProblemData }> = ({ data }) => {
  const { pythagoreanTriplet, calculation, triangle, formulas } = data;
  const interactiveClass = "transition-all duration-200 ease-in-out hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-sky-400 dark:hover:ring-sky-400 cursor-pointer rounded-md";

  return (
    <div className="font-['Calibri']">
      <h2 className="text-3xl font-bold text-center mb-2 text-slate-700 dark:text-slate-200">{data.title}</h2>
      <p className="text-xl text-center mb-4 text-slate-500 dark:text-slate-400 max-w-3xl mx-auto">{data.question}</p>
      <CopyToClipboardButton textToCopy={`${data.title}\n\n${data.question}`} />
      <div className="flex justify-center mx-auto bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-sky-900/20 gap-20 max-w-5xl text-slate-800 dark:text-slate-200 transition-colors duration-300">
        <div>
          <div className="rounded-xl p-4 mb-5 shadow-sm flex flex-col w-fit gap-5 items-center bg-slate-50 dark:bg-slate-700/50 transition-colors duration-300">
            <div className="rounded-xl py-2.5 px-5 my-2.5 font-bold inline-block text-center text-2xl">
              <span className="bg-[#ED8392] text-black py-1 px-2 rounded-md shadow-md">{triangle.pointA}</span>
              <span className="bg-[#B7F3F0] text-black py-1 px-2 rounded-md shadow-md">{triangle.pointC}</span>
              <span className="mx-1">²</span>
              <span> - </span>
              <span className="bg-[#7BC3EC] text-black py-1 px-2 rounded-md shadow-md">{triangle.pointA}</span>
              <span className="bg-[#B7F3F0] text-black py-1 px-2 rounded-md shadow-md">{triangle.pointB}</span>
              <span className="mx-1">²</span>
              <span> = </span>
              <span className="bg-[#ED8392] text-black py-1 px-2 rounded-md shadow-md">{triangle.pointB}</span>
              <span className="bg-[#B7F3F0] text-black py-1 px-2 rounded-md shadow-md">{triangle.pointC}</span>
              <span className="mx-1">²</span>
            </div>
            <div className="border-2 border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 p-4 text-2xl transition-colors duration-300">
              <div className="math-box text-center">
                <div>
                  <span className={`inline-block px-1 ${interactiveClass}`}>{pythagoreanTriplet.val3}</span>² - <span className={`inline-block px-1 ${interactiveClass}`}>{pythagoreanTriplet.val2}</span>² = <span className={`inline-block px-1 ${interactiveClass}`}>{pythagoreanTriplet.val1}</span>²
                </div>
                <div className="flex justify-center items-center transform -rotate-90 scale-75 my-[-10px]"><ArrowIcon /></div>
                <div><span className={`inline-block px-1 ${interactiveClass}`}>{pythagoreanTriplet.val1}</span>, <span className={`inline-block px-1 ${interactiveClass}`}>{pythagoreanTriplet.val2}</span>, <span className={`inline-block px-1 ${interactiveClass}`}>{pythagoreanTriplet.val3}</span> is a Pythagorean triplet</div>
              </div>
            </div>
            <div className="flex items-center justify-start gap-1.5 text-2xl">
              <span>{calculation.expression} =</span>
              <div className="flex flex-col items-center">
                <div className={interactiveClass}>{calculation.fraction1.num}</div>
                <div className="w-10 h-0.5 bg-slate-500 dark:bg-slate-400"></div>
                <div className={interactiveClass}>{calculation.fraction1.den}</div>
              </div>
              <span className="mx-2">{calculation.operator}</span>
              <div className="flex flex-col items-center">
                <div className={interactiveClass}>{calculation.fraction2.num}</div>
                <div className="w-10 h-0.5 bg-slate-500 dark:bg-slate-400"></div>
                <div className={interactiveClass}>{calculation.fraction2.den}</div>
              </div>
            </div>
            <div className="flex items-center justify-start gap-1.5 ml-48">
              <span>=</span>
              <div className={`text-3xl bg-[#1BAD83] text-white py-1.5 px-5 rounded-lg font-bold ml-2.5 shadow-md ${interactiveClass}`}>{calculation.result}</div>
            </div>
          </div>
        </div>
        <div className="flex flex-col text-2xl">
          <div className="relative w-60 h-36 my-10 mx-auto">
            <div className="absolute left-0 bottom-0 w-1 h-36 bg-black dark:bg-slate-300"></div>
            <div className="absolute left-0 bottom-0 w-60 h-1 bg-black dark:bg-slate-300"></div>
            <svg className="absolute left-0 bottom-0" width="240" height="140">
              <polygon points="0,140 4,140 4,0 240,136 0,136" fill="rgba(173, 216, 230, 0.2)" className="dark:fill-sky-400/10"/>
              <line x1="4" y1="0" x2="240" y2="136" stroke="black" strokeWidth="4" className="dark:stroke-slate-300"/>
            </svg>
            <div className="absolute font-bold bg-white py-0.5 px-1.5 rounded-md shadow-md text-black top-[-20px] left-[-15px] bg-[#ED8392]">{triangle.pointA}</div>
            <div className="absolute font-bold bg-white py-0.5 px-1.5 rounded-md shadow-md text-black bottom-[-25px] left-[-15px] bg-[#7BC3EC]">{triangle.pointB}</div>
            <div className="absolute font-bold bg-white py-0.5 px-1.5 rounded-md shadow-md text-black bottom-[-25px] right-[-15px] bg-[#B7F3F0]">{triangle.pointC}</div>
            <div className={`absolute bg-blue-100 dark:bg-blue-900/70 py-0.5 px-1.5 rounded-xl shadow-md left-[-50px] top-[45px] ${interactiveClass}`}>{triangle.sideAB} cm</div>
            <div className={`absolute bg-purple-100 dark:bg-purple-900/70 py-0.5 px-1.5 rounded-xl shadow-md bottom-[-35px] left-[90px] ${interactiveClass}`}>{triangle.sideBC} cm</div>
            <div className={`absolute bg-orange-100 dark:bg-orange-900/70 py-0.5 px-1.5 rounded-xl shadow-md top-[40px] right-[90px] ${interactiveClass}`}>{triangle.sideAC} cm</div>
          </div>
          <div className="w-[320px] flex flex-col gap-0.5 mt-2.5">
            <div className="bg-slate-800 dark:bg-slate-200 text-white dark:text-black rounded-t-lg p-4 flex flex-col transition-colors duration-300">
              <div className="flex items-center justify-start gap-1.5">
                {formulas.formula1.name} <span className="bg-[#b3d8f1] text-black py-1 px-2 rounded-md">{formulas.formula1.angle}</span> =
                <div className="flex flex-col items-center ml-2">
                  <div>{formulas.formula1.numerator}</div>
                  <div className="w-36 h-0.5 bg-white dark:bg-black"></div>
                  <div>{formulas.formula1.denominator}</div>
                </div>
              </div>
            </div>
            <div className="bg-slate-800 dark:bg-slate-200 text-white dark:text-black rounded-b-lg p-4 flex flex-col transition-colors duration-300">
              <div className="flex items-center justify-start gap-1.5">
                {formulas.formula2.name} <span className="bg-[#f79ba2] text-black py-1 px-2 rounded-md">{formulas.formula2.angle}</span> =
                <div className="flex flex-col items-center ml-2">
                  <div>{formulas.formula2.numerator}</div>
                  <div className="w-36 h-0.5 bg-white dark:bg-black"></div>
                  <div>{formulas.formula2.denominator}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ConceptExplanation 
        title="Key Concepts: Trigonometry"
        problemTitle={data.title}
        problemQuestion={data.question}
      >
        <div className="text-lg space-y-4 text-slate-700 dark:text-slate-300">
            <div>
                <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">Pythagorean Theorem</h3>
                <p>In a right-angled triangle, the square of the hypotenuse (the side opposite the right angle) is equal to the sum of the squares of the other two sides (legs).</p>
                <p className="font-mono mt-2 p-2 bg-slate-100 dark:bg-slate-700 rounded-md inline-block">a² + b² = c²</p>
            </div>
            <div>
                <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100">Trigonometric Ratios</h3>
                <p>These ratios relate the angles of a right triangle to the ratios of its sides.</p>
                <ul className="list-none mt-2 space-y-2">
                    <li><strong>Secant (sec):</strong> The ratio of the hypotenuse to the adjacent side. <code className="text-base bg-slate-100 dark:bg-slate-700 rounded px-2 py-1">sec(θ) = Hypotenuse / Base</code></li>
                    <li><strong>Cotangent (cot):</strong> The ratio of the adjacent side to the opposite side. <code className="text-base bg-slate-100 dark:bg-slate-700 rounded px-2 py-1">cot(θ) = Base / Perpendicular</code></li>
                    <li><strong>Cosecant (csc):</strong> The ratio of the hypotenuse to the opposite side. <code className="text-base bg-slate-100 dark:bg-slate-700 rounded px-2 py-1">csc(θ) = Hypotenuse / Perpendicular</code></li>
                    <li><strong>Tangent (tan):</strong> The ratio of the opposite side to the adjacent side. <code className="text-base bg-slate-100 dark:bg-slate-700 rounded px-2 py-1">tan(θ) = Perpendicular / Base</code></li>
                </ul>
            </div>
        </div>
      </ConceptExplanation>
    </div>
  );
};

export default Template1;