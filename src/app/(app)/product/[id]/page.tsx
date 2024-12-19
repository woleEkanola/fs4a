"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState } from "react";
import { SingleTestTable } from "./data-table";
import { columns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import { getSingleProduct } from "@/lib/api-calls";
import NewBatchForm from "@/components/NewBatchForm";
import { QUERY_KEY } from "@/lib/rbac";
import { IBatch, ILine, IProduct, ITest } from "@/lib/models/models";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";

const ProductDetails = () => {
  const [product, setProduct] = useState<IProduct>();
  const [batches, setBatches] = useState<IBatch[]>([]);
  const params = useParams() as { id: string };

  const { isLoading } = useQuery({
    queryKey: [QUERY_KEY.GET_SINGLE_PRODUCT],
    queryFn: async () => {
      if (!params.id) return;
      const { data, error, validationErrors } = await getSingleProduct({id: params.id});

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
        setBatches(data.batch);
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
      <div className="flex justify-end items-end mx-5 my-2 overflow-hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
            New Batch
            </Button>
          </SheetTrigger>

          <SheetContent className="w-2/3 sm:w-full">
            <SheetHeader>
              <SheetTitle>Create New Batch</SheetTitle>
            </SheetHeader>
            <NewBatchForm id={product?.id ?? ""} />
          </SheetContent>
        </Sheet>
      </div>
      <SingleTestTable columns={columns} data={batches} />
    </div>
  );
};

export default ProductDetails;
