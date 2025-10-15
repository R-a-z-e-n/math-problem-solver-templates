import { TrigProblemData, CIProblemData } from './types';

export const TRIG_PROBLEM_1: TrigProblemData = {
  id: 'trig1',
  title: 'Trigonometry Problem 1: Sec C + Cot A',
  question: 'In a right triangle ABC, right-angled at B, if AB = 7 cm and BC = 24 cm, find the value of (Sec C + Cot A).',
  pythagoreanTriplet: {
    val1: 7,
    val2: 24,
    val3: 25,
    check: '25² - 24² = 7²',
  },
  calculation: {
    expression: '(Sec C + Cot A)',
    term1: '25',
    term2: '24',
    fraction1: { num: 25, den: 24 },
    operator: '+',
    fraction2: { num: 7, den: 24 },
    result: '4 / 3',
  },
  triangle: {
    pointA: 'A',
    pointB: 'B',
    pointC: 'C',
    sideAB: 7,
    sideBC: 24,
    sideAC: 25,
  },
  formulas: {
    formula1: { name: 'Sec', angle: 'C', numerator: 'Hypotenuse', denominator: 'Base' },
    formula2: { name: 'Cot', angle: 'A', numerator: 'Base', denominator: 'Perpendicular' },
  },
};

export const TRIG_PROBLEM_2: TrigProblemData = {
  id: 'trig2',
  title: 'Trigonometry Problem 2: Cosec R - Tan P',
  question: 'In a right triangle PQR, right-angled at Q, if PQ = 5 cm and QR = 12 cm, find the value of (Cosec R - Tan P).',
  pythagoreanTriplet: {
    val1: 5,
    val2: 12,
    val3: 13,
    check: '13² - 12² = 5²',
  },
  calculation: {
    expression: '(Cosec R - Tan P)',
    term1: '13',
    term2: '5',
    fraction1: { num: 13, den: 5 },
    operator: '-',
    fraction2: { num: 12, den: 5 },
    result: '1 / 5',
  },
  triangle: {
    pointA: 'P',
    pointB: 'Q',
    pointC: 'R',
    sideAB: 5,
    sideBC: 12,
    sideAC: 13,
  },
  formulas: {
    formula1: { name: 'Cosec', angle: 'R', numerator: 'Hypotenuse', denominator: 'Perpendicular' },
    formula2: { name: 'Tan', angle: 'P', numerator: 'Perpendicular', denominator: 'Base' },
  },
};

export const TRIG_PROBLEM_3: TrigProblemData = {
  id: 'trig3',
  title: 'Trigonometry Problem 3: Sin X + Tan Z',
  question: 'In a right triangle XYZ, right-angled at Y, if XY = 8 cm and YZ = 15 cm, find the value of (Sin X + Tan Z).',
  pythagoreanTriplet: {
    val1: 8,
    val2: 15,
    val3: 17,
    check: '17² - 15² = 8²',
  },
  calculation: {
    expression: '(Sin X + Tan Z)',
    term1: '15',
    term2: '17',
    fraction1: { num: 15, den: 17 },
    operator: '+',
    fraction2: { num: 8, den: 15 },
    result: '361/255',
  },
  triangle: {
    pointA: 'X',
    pointB: 'Y',
    pointC: 'Z',
    sideAB: 8,
    sideBC: 15,
    sideAC: 17,
  },
  formulas: {
    formula1: { name: 'Sin', angle: 'X', numerator: 'Perpendicular', denominator: 'Hypotenuse' },
    formula2: { name: 'Tan', angle: 'Z', numerator: 'Perpendicular', denominator: 'Base' },
  },
};

export const CI_PROBLEM_1: CIProblemData = {
  id: 'ci1',
  title: 'Compound Interest Problem 1: Find Rate & Future Amount',
  question: 'A sum of ₹5000 amounts to ₹6050 in 2 years at compound interest. Find the rate of interest and the amount of the same sum in 3 years.',
  initialStep: {
    principal: 5000,
    amount: 6050,
    rateVar: 'r',
    time: 2,
  },
  solveForRate: {
    amount: 6050,
    principal: 5000,
    simplifiedFraction: { num: 121, den: 100 },
    cubedRoot: { num: 11, den: 10 },
    finalRate: 10,
  },
  rightSide: {
    principal: 5000,
    time: 3,
    amount: 6050,
    rate: 10,
    fraction: { num: 11, den: 10 },
    finalAmount: 6655,
  },
};

export const CI_PROBLEM_2: CIProblemData = {
  id: 'ci2',
  title: 'Compound Interest Problem 2: Find Rate & Future Amount',
  question: 'At what rate percent per annum will ₹2000 amount to ₹2662 in 3 years, compounded annually? Then find the amount after 2 years.',
  initialStep: {
    principal: 2000,
    amount: 2662,
    rateVar: 'r',
    time: 3,
  },
  solveForRate: {
    amount: 2662,
    principal: 2000,
    simplifiedFraction: { num: 1331, den: 1000 },
    cubedRoot: { num: 11, den: 10 },
    finalRate: 10,
  },
  rightSide: {
    principal: 2000,
    time: 2,
    amount: 2662,
    rate: 10,
    fraction: { num: 11, den: 10 },
    finalAmount: 2420,
  },
};

export const CI_PROBLEM_3: CIProblemData = {
  id: 'ci3',
  title: 'Compound Interest Problem 3: Find the Principal',
  question: 'What sum of money will amount to ₹4913 in 3 years at 6.25% per annum compound interest? Also, find the amount for the same sum in 2 years.',
  initialStep: {
    principal: 0, // Principal is the unknown
    amount: 4913,
    rateVar: 'P',
    time: 3,
  },
  // Re-purposing this section to show the calculation for P
  solveForRate: {
    amount: 4913,
    principal: 1, // Represents the (1+r/100)^t part
    simplifiedFraction: { num: 4913, den: 4096 }, // (17/16)^3
    cubedRoot: { num: 17, den: 16 }, // Base fraction
    finalRate: 4096, // The calculated Principal
  },
  rightSide: {
    principal: 4096, // Use the calculated principal
    time: 2,
    amount: 4913,
    rate: 6.25,
    fraction: { num: 17, den: 16 },
    finalAmount: 4624,
  },
};