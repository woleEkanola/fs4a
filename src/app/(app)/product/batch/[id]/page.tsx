"use client";

import NewResultForm from "@/components/NewResultForm";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getSingleBatch, getTests } from "@/lib/api-calls";
import { IBatch, ITest } from "@/lib/models/models";
import { QUERY_KEY } from "@/lib/rbac";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { BatchResultTable } from "./data-table";
import { columns } from "./columns";

const BatchDetails = () => {
  const [batch, setBatch] = useState<IBatch>();
  const [tests, setTests] = useState<ITest[]>();
  const params = useParams() as { id: string };

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_SINGLE_BATCH],
    queryFn: async () => {
      if (!params.id) return;
      const { data, error, validationErrors } = await getSingleBatch(params.id);

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setBatch(data);
      }

      return data;
    },
  });

  useQuery({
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
    <h2 className="font-semibold text-2xl">Batch Details</h2>
    <div className="grid grid-cols-2 my-10 w-[50%] min-w-[350px] shadow p-4">
      <p>Batch Name: </p>
      <p>{batch?.name}</p>

      <p>Batch Description: </p>
      <p>{batch?.description}</p>
    </div>
    <div className="flex justify-end items-end mx-5 my-2 overflow-hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
          Run Test
          </Button>
        </SheetTrigger>

        <SheetContent className="w-2/3 sm:w-full overflow-scroll">
          <SheetHeader>
            <SheetTitle>Create New Result</SheetTitle>
          </SheetHeader>
          <NewResultForm tests={tests} productId={batch?.product_id ?? ""} batchId={batch?.id ?? ""} />
        </SheetContent>
      </Sheet>
    </div>
    <BatchResultTable columns={columns} data={batch?.result ?? []} />
  </div>
  );
};

export default BatchDetails;
