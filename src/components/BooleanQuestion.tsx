import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
// import type { Question } from "@/types/feedback"
import { Control } from "react-hook-form"
import { Questions } from "@prisma/client"

interface BooleanQuestionProps {
  question: Questions
  control: Control<any>
}

export function BooleanQuestion({ question, control }: BooleanQuestionProps) {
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
              className="flex space-x-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="true" id={`${question.id}-yes`} />
                <Label htmlFor={`${question.id}-yes`}>Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="false" id={`${question.id}-no`} />
                <Label htmlFor={`${question.id}-no`}>No</Label>
              </div>
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

