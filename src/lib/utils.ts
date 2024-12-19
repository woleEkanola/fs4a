import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { getSingleProduct } from "./api-calls";
import { PROJECT_THRESHOLD } from "./constants";

interface ITestResult {
  failing_test: number;
  passing_test: number;
  threshold: number;
}

interface TestResult {
  testName: string;
  failing_test: number;
  passing_test: number;
  summary: string; 
  threshold: number
}


export function cn (...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function evaluateResultRating(data_type: string, great: string, good: string, bad: string, value: string): string {

  if (data_type === "number") {
    const lineValueAsNumber = parseFloat(value);
    const badThreshold = parseFloat(bad);
    const goodThreshold = parseFloat(good);
    const greatThreshold = parseFloat(great);

    if (isNaN(lineValueAsNumber) || isNaN(badThreshold) || isNaN(goodThreshold) || isNaN(greatThreshold)) {
      throw new Error("Invalid number format");
    }

    if (lineValueAsNumber >= badThreshold) {
      return "bad";
    } else if (lineValueAsNumber >= goodThreshold && lineValueAsNumber < badThreshold) {
      return "good";
    } else if (lineValueAsNumber <= greatThreshold) {
      return "great";
    } 
  }
  
  if (data_type === "trueOrFalse") {
    return value
  }
  
  if (data_type === "multiOptions") {
    const lineValues = value.split(',').map(value => value.trim());
    const badValues = bad.split(',').map(value => value.trim());
    const goodValues = good.split(',').map(value => value.trim());
    const greatValues = great.split(',').map(value => value.trim());

    for (const value of lineValues) {
      if (greatValues.includes(value)) {
        return "great";
      } else if (goodValues.includes(value)) {
        return "good";
      } else if (badValues.includes(value)) {
        return "bad";
      }
    }
  }

  return "unknown";
}

export function evaluateTestResultRating(data_type: string, project_threshold: number, value: string): string {

  if (data_type === "number") {
    const lineValueAsNumber = parseFloat(value);


    if (lineValueAsNumber > project_threshold) {
      return PROJECT_THRESHOLD.GREATER;
    } else if (lineValueAsNumber < project_threshold ) {
      return PROJECT_THRESHOLD.LESS;
    } else {
      return PROJECT_THRESHOLD.EQUAL;
    } 
  }
  
  if (data_type === "trueOrFalse") {
    return value
  }

  return "unknown";
}

export const isStringDigit = (value: string): boolean => {
  return /^\d+$/.test(value); // Regular expression to check if the string contains only digits
};

export const convertToNumber = (value: string): number | null => {
  if (isStringDigit(value)) {
    return Number(value); // Convert the string to a number
  }
  return null; // Return null if it's not a valid digit
};

export const calculateTestResult = async (result_id: string): Promise<TestResult[]> => {
  const { data: product, error: productError } = await getSingleProduct({id: result_id});

  if (productError) {
    console.error("calculate Test Error: " + productError);
  }

  if (!product || !product.result) {
    throw new Error("Result or Line not found");
  }

  const testResults: Record<string, ITestResult> = {};

  for (const item of product.result) {
    const testName = item.test.name;
    const threshold = item.test.resultThreshold;

    if (!testResults[testName]) {
      testResults[testName] = { failing_test: 0, passing_test: 0, threshold: threshold };
    }

    if (item.line.data_type === "trueOrFalse") {
      if (item.rating === "true") {
        testResults[testName].passing_test += 1;
      }
      if (item.rating === "false") {
        testResults[testName].failing_test += 1;
      }
    }

    if (item.line.data_type === "multiOptions" || item.line.data_type === "number") {
      if (item.rating === "good" || item.rating === "great") {
        testResults[testName].passing_test += 1;
      }
      if (item.rating === "bad") {
        testResults[testName].failing_test += 1;
      }
    }
  }

  const resultArray: TestResult[] = Object.entries(testResults).map(([testName, { failing_test, passing_test, threshold }]) => {
    const summary = passing_test >= threshold ? 'passed' : 'failed';

    return {
      testName,
      failing_test,
      passing_test,
      summary,
      threshold
    };
  });

  return resultArray;
};

export const calculateTestResult2 = async (result_id: string): Promise<{totalTest: number; passedTest: number}> => {
  const { data: product, error: productError } = await getSingleProduct({id: result_id});

  if (productError) {
    console.error("calculate Test Error: " + productError);
  }

  if (!product || !product.result) {
    throw new Error("Result or Line not found");
  }

  const batchResult = product.batch.find(b => b.latest);
  
  if (!batchResult) {
    throw new Error("Batch result not found");
  }

  const totalTest = batchResult.result.reduce((sum, line) => sum + (line.line.priority_level), 0)
  const passedTest = batchResult.result.filter(r => r.rating === PROJECT_THRESHOLD.LESS).reduce((sum, line) => sum + (line.line.priority_level), 0)


  return {totalTest, passedTest};
};

