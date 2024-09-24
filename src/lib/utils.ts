import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { ILine } from "./models/models";
import { Result } from "@prisma/client";
import prisma from "./prisma";

interface Line {
  value: string;
}

interface TLine {
  data_type: string;
  great: string;
  good: string;
  bad: string;
  value: string;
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

export const isStringDigit = (value: string): boolean => {
  return /^\d+$/.test(value); // Regular expression to check if the string contains only digits
};

export const convertToNumber = (value: string): number | null => {
  if (isStringDigit(value)) {
    return Number(value); // Convert the string to a number
  }
  return null; // Return null if it's not a valid digit
};



export interface ITestResult {
  failing_test: number;
  passing_test: number;
}

export const calculateTestResult = async (result_id: string): Promise<ITestResult> => {
  let failed_test = 0;
  let passed_test = 0;

  const result = await prisma.result.findUnique({
    where: {
      id: result_id,
    },
    include: {
      line: true,
    },
  });

  if (!result || !result.line) {
    throw new Error("Result or Line not found");
  }

 
  if (result.line.data_type === "number") {
    if (result.line.good || result.line.great) {
      passed_test += 1;
    }
    if (result.line.bad) {
      failed_test += 1;
    }
  }

  if (result.line.data_type === "trueOrFalse") {
    if (result.value === "yes") {
      passed_test += 1;
    }
    if (result.value === "no") {
      failed_test += 1;
    }
  }

  if (result.line.data_type === "multiOptions") {
    if (result.value === "good" || result.value === "great") {
      passed_test += 1;
    }
    if (result.value === "bad") {
      failed_test += 1;
    }
  }

 
  const finalResult: ITestResult = {
    failing_test: failed_test,
    passing_test: passed_test,
  };

  return finalResult;
};




