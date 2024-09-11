import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { ILine } from "./models/models";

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