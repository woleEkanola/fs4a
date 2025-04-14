"use client"

import { useState, useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { type QuestionSchema, questionSchema } from "@/lib/models/validation-schema"
import { updateQuestion } from "@/lib/api-calls"
import { useToast } from "./ui/use-toast"
import { useQueryClient } from "@tanstack/react-query"
import type { z } from "zod"
import { QUERY_KEY } from "@/lib/rbac"
import { IEditQuestion } from "@/lib/models/models"
// import type { IQuestion } from "@/lib/models/types"

interface QuestionEditorProps {
  question: IEditQuestion
}

export default function QuestionEditor({ question }: QuestionEditorProps) {
  // Parse options from JSON string if they exist
  const parsedOptions = question.options ? JSON.parse(question.options) : []

  // Use state to track the selected type
  const [selectedType, setSelectedType] = useState(question.type || "text")

  const form = useForm<QuestionSchema>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      text: question.name,
      feedback_id: question.feedback_id,
      type: question.type || "text",
      isRequired: question.is_required || false,
      options: parsedOptions,
      description: question.description || "",
    },
  })

  // Update the form value when selectedType changes
  useEffect(() => {
    form.setValue("type", selectedType)
  }, [selectedType, form])

  const { fields, append, remove } = useFieldArray({
    name: "options",
    control: form.control,
  })

  const { toast } = useToast()
  const queryClient = useQueryClient()
  type TFormData = z.infer<typeof questionSchema>

  const onSubmit = async (input: TFormData) => {
    // Make sure the type from state is used
    input.type = selectedType

    const { data, error, validationErrors } = await updateQuestion(question.id, input)

    if (data) {
      toast({
        variant: "default",
        description: "Question updated successfully!",
        title: "Success",
      })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_FEEDBACK] })
    } else {
      console.error("Failed to Update Question", error)

      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update Question.",
      })
    }

    if (validationErrors?.length) {
      toast({
        variant: "destructive",
        title: "Error",
        description: validationErrors[0].message,
      })
    }
  }

  return (
    <div className="w-full border-none mt-8 mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit, (error) => console.error("form error: ", error))}>
          <Card>
            <CardContent className="space-y-6">
              {/* Question Text */}
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Question Text</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your question here" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description (Optional) */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Add a description for this question" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Question Type - Using controlled component approach */}
              <FormItem>
                <FormLabel>Question Type</FormLabel>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select question type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="number">Number</SelectItem>
                    <SelectItem value="boolean">Yes/No</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>

              {/* Multiple Choice Options */}
              {selectedType === "multiple_choice" && (
                <div className="space-y-4">
                  <FormLabel>Options</FormLabel>
                  {fields.map((field, index) => (
                    <div key={field.id} className="flex items-center gap-2">
                      <FormField
                        control={form.control}
                        name={`options.${index}.value`}
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input placeholder="Enter option text" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => fields.length > 2 && remove(index)}
                        disabled={fields.length <= 2}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => append({ id: crypto.randomUUID(), value: "" })}
                    className="w-full"
                  >
                    Add Option
                  </Button>
                </div>
              )}

              {/* Required Toggle */}
              <FormField
                control={form.control}
                name="isRequired"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between">
                    <FormLabel>Required Question</FormLabel>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">
                Update Question
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  )
}
