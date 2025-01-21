import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Questions } from "@prisma/client"
// import type { Question } from "@/types/feedback"
import { Control } from "react-hook-form"

interface TextQuestionProps {
  question: Questions
  control: Control<any>
}

export function TextQuestion({ question, control }: TextQuestionProps) {
  return (
    <FormField
      control={control}
      name={`responses.${question.id}`}
      rules={{ required: question.is_required && "This question requires an answer" }}
      render={({ field }) => (
        <FormItem>
          <FormLabel>
            {question.name}
            {question.is_required && <span className="text-red-500 ml-1">*</span>}
          </FormLabel>
          {question.description && (
            <p className="text-sm text-muted-foreground">{question.description}</p>
          )}
          <FormControl>
            <Textarea 
              placeholder="Enter your answer here"
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

