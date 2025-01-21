"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from "react";
import { FeedbackTable } from "./data-table";
import { feedbackColumns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { getFeedbacks, getTests } from "@/lib/api-calls";
import { QUERY_KEY } from "@/lib/rbac";
import { Button } from "@/components/ui/button";
import NewFeedbackForm from "@/components/NewFeedbackForm";
import { Feedback, Questions } from "@prisma/client";

const Tests = () => {
  const [feedback, setFeedback] = useState<(Feedback & {questions: Questions[]})[]>([]);

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_ALL_FEEDBACK],
    queryFn: async () => {
      const { data, error, validationErrors } = await getFeedbacks();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setFeedback(data);
      }

      return data;
    },
  });

  if(isLoading) {
    return (
      <div>Loading...</div>
    );
  }

  return (
    <div>
      <h2 className="font-semibold text-2xl">Feedbacks</h2>
      <div className="flex justify-end items-end float-right mx-5 my-2 overflow-hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
            New Feedback
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full">
            <SheetHeader>
              <SheetTitle>Create New Feedback</SheetTitle>
            </SheetHeader>
            <NewFeedbackForm />
          </SheetContent>
        </Sheet>
      </div>
      <FeedbackTable columns={feedbackColumns} data={feedback} />
    </div>
  );
};

export default Tests;
