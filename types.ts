export interface TrigProblemData {
  id: string;
  title: string;
  question: string;
  pythagoreanTriplet: {
    val1: number;
    val2: number;
    val3: number;
    check: string;
  };
  calculation: {
    expression: string;
    term1: string;
    term2: string;
    fraction1: { num: number; den: number };
    operator: '+' | '-';
    fraction2: { num: number; den: number };
    result: string;
  };
  triangle: {
    pointA: string;
    pointB: string;
    pointC: string;
    sideAB: number;
    sideBC: number;
    sideAC: number;
  };
  formulas: {
    formula1: {
      name: string;
      angle: string;
      numerator: string;
      denominator: string;
    };
    formula2: {
      name: string;
      angle: string;
      numerator: string;
      denominator: string;
    };
  };
}

export interface CIProblemData {
  id: string;
  title: string;
  question: string;
  initialStep: {
    principal: number;
    amount: number;
    rateVar: string;
    time: number;
  };
  solveForRate: {
    amount: number;
    principal: number;
    simplifiedFraction: { num: number; den: number };
    cubedRoot: { num: number; den: number };
    finalRate: number;
  };
  rightSide: {
    principal: number;
    time: number;
    amount: number;
    rate: number;
    fraction: { num: number; den: number };
    finalAmount: number;
  };
}