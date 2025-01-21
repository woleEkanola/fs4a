import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Questions } from "@prisma/client"
// import type { Question } from "@/types/feedback"
import { Control } from "react-hook-form"

interface NumberQuestionProps {
  question: Questions
  control: Control<any>
}

export function NumberQuestion({ question, control }: NumberQuestionProps) {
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
            <Input 
              // type="number"
              placeholder="Enter"
              {...field}
              onChange={(e) => field.onChange(e.target.value)}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

