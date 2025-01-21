"use client"

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Control } from "react-hook-form"
import { Questions } from "@prisma/client"
import { isOptionArray, Option } from "@/lib/dtos"

interface MultipleChoiceQuestionProps {
  question: Questions
  control: Control<any>
}

export function MultipleChoiceQuestion({ question, control }: MultipleChoiceQuestionProps) {
  // Parse and validate options
  let options: Option[] = []
  
  if (typeof question.options === 'string') {
    try {
      const parsed = JSON.parse(question.options)
      if (isOptionArray(parsed)) {
        options = parsed
      }
    } catch {
      console.error('Failed to parse options JSON')
    }
  } else if (isOptionArray(question.options)) {
    options = question.options
  }

  if (options.length === 0) {
    return (
      <div className="text-destructive">
        Invalid or missing options for multiple choice question
      </div>
    )
  }

  return (
    <FormField
      control={control}
      name={`responses.${question.id}`}
      rules={{ required: question.is_required && "This question requires an answer" }}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel>
            {question.name}
            {question.is_required && <span className="text-red-500 ml-1">*</span>}
          </FormLabel>
          {question.description && (
            <p className="text-sm text-muted-foreground">{question.description}</p>
          )}
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className="space-y-1"
            >
              {options.map((option) => (
                <div key={option.id} className="flex items-center space-x-3 space-y-0">
                  <RadioGroupItem value={option.id} id={option.id} />
                  <Label htmlFor={option.id}>{option.value}</Label>
                </div>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}