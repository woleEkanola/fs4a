"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from "react";
import { SingleFeedbackTable } from "./data-table";
import { questionColumns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { getSingleFeedback, getSingleTest } from "@/lib/api-calls";
import { QUERY_KEY } from "@/lib/rbac";
import { IEditQuestion, IFeedback, ILine, IQuestion, ITest } from "@/lib/models/models";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import NewQuestionForm from "@/components/NewQuestionForm";

const Tests = () => {
  const [feedback, setFeedback] = useState<IFeedback>();
  const [questions, setQuestionss] = useState<IEditQuestion[]>([]);
  const params = useParams() as { id: string };

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_SINGLE_FEEDBACK],
    queryFn: async () => {
      if (!params.id) return;
      const { data, error, validationErrors } = await getSingleFeedback(params.id);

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
        setQuestionss(data.questions);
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
      <h2 className="font-semibold text-2xl">Feedback Details</h2>
      <div className="grid grid-cols-2 my-4 w-[50%] min-w-[350px] shadow p-4">
        <p>Feedback Name: </p>
        <p>{feedback?.name}</p>

        <p>Feedback Description: </p>
        <p>{feedback?.description}</p>
      </div>
      <div className="flex justify-end items-end float-right my-2 overflow-hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
            New Question
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full overflow-y-scroll">
            <SheetHeader>
              <SheetTitle>Create New Question</SheetTitle>
            </SheetHeader>
            <NewQuestionForm test_id={feedback?.id ?? ""} />
          </SheetContent>
        </Sheet>
      </div>
      <SingleFeedbackTable columns={questionColumns} data={questions} />
    </div>
  );
};

export default Tests;
