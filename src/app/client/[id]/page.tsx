"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSingleProduct, getSingleProductResults } from "@/lib/api-calls";
import NewBatchForm from "@/components/NewBatchForm";
import { QUERY_KEY } from "@/lib/rbac";
import { IBatch, ILine, IProduct, IResult, ITest } from "@/lib/models/models";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { SingleTestTable } from "@/app/(app)/test/[id]/data-table";
import { ResultTable } from "./ResultTable";
import { columns } from "./columns";

const ProductDetails = () => {
  const [product, setProduct] = useState<IProduct>();
  const [results, setResults] = useState<IResult[]>([]);
  const params = useParams() as { id: string };

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_SINGLE_PRODUCT],
    queryFn: async () => {
      if (!params.id) return;
      const { data, error, validationErrors } = await getSingleProductResults(params.id);

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setProduct(data);
        setResults(data.batch[0].result);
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
      <h2 className="font-semibold text-2xl">Product Details</h2>
      <div className="grid grid-cols-2 my-10 w-[50%] min-w-[350px] shadow p-4">
        <p>Product Name: </p>
        <p>{product?.name}</p>

        <p>Product Description: </p>
        <p>{product?.description}</p>
      </div>
      <ResultTable columns={columns} data={results} />
    </div>
  );
};

export default ProductDetails;
