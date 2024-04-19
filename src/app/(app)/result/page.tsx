"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from "react";
import { ResultTable } from "./data-table";
import { columns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { getProducts, getResults, getTests } from "@/lib/api-calls";
import { QUERY_KEY } from "@/lib/rbac";
import { IProduct, IResult, ITest } from "@/lib/models/models";
import { Button } from "@/components/ui/button";
import NewResultForm from "@/components/NewResultForm";

const Tests = () => {
  const [results, setResults] = useState<IResult[]>([]);
  const [tests, setTests] = useState<ITest[]>([]);
  const [products, setProducts] = useState<IProduct[]>([]);

  useQuery({
    queryKey: [QUERY_KEY.GET_ALL_PRODUCTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getProducts();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setProducts(data);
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

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_ALL_RESULTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getResults();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setResults(data);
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
      <h2 className="font-semibold text-2xl">Results</h2>
      <div className="flex justify-end items-end float-right mx-5 my-2 overflow-hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
            Run Test
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full overflow-scroll">
            <SheetHeader>
              <SheetTitle>Conduct Test</SheetTitle>
            </SheetHeader>
            <NewResultForm tests={tests} products={products} />
          </SheetContent>
        </Sheet>
      </div>
      <ResultTable columns={columns} data={results} />
    </div>
  );
};

export default Tests;
