"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from "react";
import { BatchTable } from "./data-table";
import { testColumns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { getTests } from "@/lib/api-calls";
import { QUERY_KEY } from "@/lib/rbac";
import { ITest } from "@/lib/models/models";
import { Button } from "@/components/ui/button";
import NewTestForm from "@/components/NewTestForm";

const Tests = () => {
  const [tests, setTests] = useState<ITest[]>([]);

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_ALL_TESTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getTests();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setTests(data);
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
      <h2 className="font-semibold text-2xl">Tests</h2>
      <div className="flex justify-end items-end float-right mx-5 my-2 overflow-hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
            New Test
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full">
            <SheetHeader>
              <SheetTitle>Create New Test</SheetTitle>
            </SheetHeader>
            <NewTestForm />
          </SheetContent>
        </Sheet>
      </div>
      <BatchTable columns={testColumns} data={tests} />
    </div>
  );
};

export default Tests;
