"use client"

import { useState } from "react"
import { Sparkles } from 'lucide-react'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Feedback, Questions } from "@prisma/client";
import { FeedbackForm } from "./Questionaire";

interface QuestionnairePromptProps {
  feedback: Feedback & {questions: Questions[]};
  product_id: string;
  batch_id: string;
}

export function QuestionnairePrompt({ feedback, batch_id, product_id }: QuestionnairePromptProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSubmit = async (responses: Record<string, string>) => {
    console.log('Submitted responses:', responses)
    // Here you would typically send the responses to your API
    setIsOpen(false)
  }

  return (
    <>
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-indigo-100/20 dark:from-indigo-500/10">
        <div className="mx-auto max-w-7xl px-6 py-4 sm:py-6 lg:px-8">
          <div className="mx-auto max-w-2xl rounded-xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-lg px-8 py-6 shadow-lg">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-indigo-600/10 p-2 dark:bg-indigo-500/20">
                  <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <p className="text-sm font-medium leading-6">
                  To enjoy more bonuses and discounts please click here to take our questionnaire
                </p>
              </div>
              <Button 
                onClick={() => setIsOpen(true)}
                className="shrink-0 bg-[#007B51]"
              >
                Take Questionnaire
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Questionnaire</DialogTitle>
          </DialogHeader>
          <FeedbackForm 
            feedback={feedback}
            onSubmit={handleSubmit}
            batch_id={batch_id}
            product_id={product_id}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

