import { Prisma } from "@prisma/client";
import { z } from "zod";

export const loginFormSchema = z.object({
  username: z
    .string()
    .min(2)
    .max(50),
  password: z.string()
});

export interface Option extends Record<string, Prisma.JsonValue> {
  id: string;
  value: string;
}

export function isOptionArray(value: Prisma.JsonValue | null | undefined): value is Option[] {
  if (!value) return false
  
  // If it's a string (JSON string from DB), try to parse it
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value)
      if (!Array.isArray(parsed)) return false
      return parsed.every(item => 
        typeof item === 'object' && 
        item !== null && 
        'id' in item && 
        'value' in item &&
        typeof item.id === 'string' &&
        typeof item.value === 'string'
      )
    } catch {
      return false
    }
  }
  
  // If it's already an array (parsed JSON)
  if (Array.isArray(value)) {
    return value.every(item => 
      typeof item === 'object' && 
      item !== null && 
      'id' in item && 
      'value' in item &&
      typeof item.id === 'string' &&
      typeof item.value === 'string'
    )
  }

  return false
}
