"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form } from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { TextQuestion } from "./TextQuestion"
import { BooleanQuestion } from "./BooleanQuestion"
import { NumberQuestion } from "./NumberQuestion"
import { MultipleChoiceQuestion } from "./MultipleOptionQuestion"
import { Feedback, Questions } from "@prisma/client"
import { createFeedbackResponse } from "@/lib/api-calls"
import { useToast } from "./ui/use-toast"
import { useQueryClient } from "@tanstack/react-query"
import { QUERY_KEY } from "@/lib/rbac"

interface FeedbackFormProps {
  feedback: Feedback & {questions: Questions[]}
  onSubmit: (responses: Record<string, string>) => void
  product_id: string;
  batch_id: string;
}

export function FeedbackForm({ feedback, batch_id, product_id, onSubmit }: FeedbackFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast();
  const queryClient = useQueryClient();

  console.error("tete: ", batch_id);

  // Create a dynamic validation schema based on required questions
  const validationSchema = z.object({
    responses: z.record(z.string())
  })

  const form = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      responses: {}
    }
  })

    const handleSubmit = async (data: { responses: Record<string, string> }) => {
      setIsSubmitting(true);
      const questions = Object.entries(data.responses).map(([question_id, value]) => ({
        question_id,
        value: String(value),
      }));
      const { data: response, error, validationErrors } = await createFeedbackResponse({product_id, batch_id, feedback_id: feedback.id, questions});
  
      if (response) {
        toast({
          variant: "default",
          description: "Feedback received successfully!",
          title: "Success"
        });
        queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_FEEDBACK] });
        form.reset();
      } else {
        console.error("Failed to submit", error);
  
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to submit feedback.",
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
      setIsSubmitting(false);
    };

  const renderQuestion = (question: Questions) => {
    switch (question.data_type) {
      case "multiple_choice":
        return <MultipleChoiceQuestion question={question} control={form.control} />
      case "text":
        return <TextQuestion question={question} control={form.control} />
      case "number":
        return <NumberQuestion question={question} control={form.control} />
      case "boolean":
        return <BooleanQuestion question={question} control={form.control} />
      default:
        return null
    }
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>{feedback?.name}</CardTitle>
        {feedback?.description && (
          <CardDescription>{feedback?.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
            {feedback?.questions?.map((question) => (
              <div key={question.id} className="space-y-4">
                {renderQuestion(question)}
              </div>
            ))}
            <Button type="submit" className="w-full bg-[#007B51]" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Feedback"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

