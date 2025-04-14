"use client"

import { useEffect, useState } from "react"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { Control } from "react-hook-form"
import type { Questions } from "@prisma/client"
import { isOptionArray, type Option } from "@/lib/dtos"

interface MultipleChoiceQuestionProps {
  question: Questions
  control: Control<any>
}

export function MultipleChoiceQuestion({ question, control }: MultipleChoiceQuestionProps) {
  // Parse and validate options
  let options: Option[] = []

  if (typeof question.options === "string") {
    try {
      const parsed = JSON.parse(question.options)
      if (isOptionArray(parsed)) {
        options = parsed
      }
    } catch {
      console.error("Failed to parse options JSON")
    }
  } else if (isOptionArray(question.options)) {
    options = question.options
  }

  if (options.length === 0) {
    return <div className="text-destructive">Invalid or missing options for multiple choice question</div>
  }

  // Check if this question allows multiple selections
  // You can add a field to your Questions model or infer it from the question name
  const allowMultiple =
    question.allow_multiple ||
    question.name.toLowerCase().includes("multiple") ||
    question.name.toLowerCase().includes("select all")

  // Initialize selectedValues at the top level
  const [selectedValues, setSelectedValues] = useState<string[]>([])

  return (
    <FormField
      control={control}
      name={`responses.${question.id}`}
      rules={{ required: question.is_required && "This question requires an answer" }}
      render={({ field }) => {
        // Parse initial value if it exists
        useEffect(() => {
          if (field.value && typeof field.value === "string") {
            setSelectedValues(field.value.split(",").filter(Boolean))
          }
        }, [field.value])

        // Update form value when selections change
        const handleCheckboxChange = (checked: boolean, value: string) => {
          const updatedValues = checked ? [...selectedValues, value] : selectedValues.filter((v) => v !== value)

          setSelectedValues(updatedValues)
          field.onChange(updatedValues.join(","))
        }

        return (
          <FormItem className="space-y-3">
            <FormLabel>
              {question.name}
              {question.is_required && <span className="text-red-500 ml-1">*</span>}
            </FormLabel>
            {question.description && <p className="text-sm text-muted-foreground">{question.description}</p>}
            <FormControl>
              {allowMultiple ? (
                // Multiple selection with checkboxes
                <div className="space-y-2">
                  {options.map((option) => (
                    <div key={option.id} className="flex items-center space-x-3 space-y-0">
                      <Checkbox
                        id={`checkbox-${question.id}-${option.id}`}
                        checked={selectedValues.includes(option.value)}
                        onCheckedChange={(checked) => {
                          handleCheckboxChange(checked as boolean, option.value)
                        }}
                      />
                      <Label htmlFor={`checkbox-${question.id}-${option.id}`}>{option.value}</Label>
                    </div>
                  ))}
                </div>
              ) : (
                // Single selection with radio buttons (keep existing behavior)
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-1">
                  {options.map((option) => (
                    <div key={option.id} className="flex items-center space-x-3 space-y-0">
                      <RadioGroupItem value={option.value} id={option.id} />
                      <Label htmlFor={option.id}>{option.value}</Label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}
