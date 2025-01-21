"use client"

// import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import { Trash2 } from 'lucide-react'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { QuestionSchema, questionSchema } from "@/lib/models/validation-schema"
import { createQuestion } from "@/lib/api-calls"
import { useToast } from "./ui/use-toast"
import { useQueryClient } from "@tanstack/react-query"
import { z } from "zod"
import { QUERY_KEY } from "@/lib/rbac"

interface LineFormProps {
  test_id: string;
}

export default function QuestionBuilder({test_id}: LineFormProps) {
  const form = useForm<QuestionSchema>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      text: "",
      feedback_id: test_id,
      type: "text",
      isRequired: false,
      options: [
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    name: "options",
    control: form.control,
  })

  const questionType = form.watch("type")
  const { toast } = useToast();
  const queryClient = useQueryClient();
  type TFormData = z.infer<typeof questionSchema>;

  const onSubmit = async (input: TFormData) => {
    const { data, error, validationErrors } = await createQuestion(input);

    if (data) {
      toast({
        variant: "default",
        description: "Question created successfully!",
        title: "Success"
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_FEEDBACK] });
      form.reset();
    } else {
      console.error("Failed to Create Question", error);

      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to create Question.",
      });
    }

    if (validationErrors?.length) {
      toast({
        variant: "destructive",
        title: "Error",
        description: validationErrors[0].message
      });

      return;
    }
  };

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

              {/* Question Type */}
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Question Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select question type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                        <SelectItem value="text">Text</SelectItem>
                        <SelectItem value="number">Number</SelectItem>
                        <SelectItem value="boolean">Yes/No</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Multiple Choice Options */}
              {questionType === "multiple_choice" && (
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
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">
                Save Question
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>

      {/* Preview Section */}
      {/* {questionText && (
        <Card>
          <CardHeader>
            <CardTitle>Question Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="font-medium">
                {questionText}
                {isRequired && <span className="text-red-500 ml-1">*</span>}
              </p>
              {questionType === "multiple_choice" && options && (
                <div className="space-y-2">
                  {options.map((option) => (
                    <div key={option.id} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="preview"
                        id={`preview-${option.id}`}
                        disabled
                      />
                      <FormLabel htmlFor={`preview-${option.id}`}>
                        {option.value || "Empty option"}
                      </FormLabel>
                    </div>
                  ))}
                </div>
              )}
              {questionType === "text" && (
                <Input disabled placeholder="Text answer" />
              )}
              {questionType === "number" && (
                <Input type="number" disabled placeholder="Number answer" />
              )}
              {questionType === "boolean" && (
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <input type="radio" name="preview-bool" id="preview-yes" disabled />
                    <FormLabel htmlFor="preview-yes">Yes</FormLabel>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="radio" name="preview-bool" id="preview-no" disabled />
                    <FormLabel htmlFor="preview-no">No</FormLabel>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )} */}
    </div>
  )
}

