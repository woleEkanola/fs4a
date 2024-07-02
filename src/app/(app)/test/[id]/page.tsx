"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from "react";
import { SingleTestTable } from "./data-table";
import { columns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { getSingleTest } from "@/lib/api-calls";
import { QUERY_KEY } from "@/lib/rbac";
import { ILine, ITest } from "@/lib/models/models";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import NewLineForm from "@/components/NewLineForm";

const Tests = () => {
  const [test, setTest] = useState<ITest>();
  const [lines, setLines] = useState<ILine[]>([]);
  const params = useParams() as { id: string };

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_SINGLE_TEST],
    queryFn: async () => {
      if (!params.id) return;
      const { data, error, validationErrors } = await getSingleTest(params.id);

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setTest(data);
        setLines(data.lines);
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
      <h2 className="font-semibold text-2xl">Test Details</h2>
      <div className="grid grid-cols-2 my-4 w-[50%] min-w-[350px] shadow p-4">
        <p>Test Name: </p>
        <p>{test?.name}</p>

        <p>Test Description: </p>
        <p>{test?.description}</p>
      </div>
      <div className="flex justify-end items-end float-right mx-5 my-2 overflow-hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
            New Line
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full overflow-scroll">
            <SheetHeader>
              <SheetTitle>Create New Line</SheetTitle>
            </SheetHeader>
            <NewLineForm test_id={test?.id ?? ""} />
          </SheetContent>
        </Sheet>
      </div>
      <SingleTestTable columns={columns} data={lines} />
    </div>
  );
};

export default Tests;
