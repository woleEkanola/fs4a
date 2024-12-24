"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ColumnDef } from "@tanstack/react-table";
import FormatDate from "@/components/FormatDate";
import React from "react";
import { IResult } from "@/lib/models/models";
import { toast } from "@/components/ui/use-toast";
import { deleteResult, getSingleProduct } from "@/lib/api-calls";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import Link from "next/link";
import { PROJECT_THRESHOLD } from "@/lib/constants";

export type BatchProps = {
  name: string;
  product_id: string;
  description: string;
};

interface DeleteProps {
  results: IResult;
}

const HandleDelete = ({ results }: DeleteProps) => {
  const queryClient = useQueryClient();

  const handleDelete = async (id: string) => {
    const { data, error, validationErrors } = await deleteResult(id);

    if (data) {
      toast({
        variant: "default",
        description: "Result deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_ALL_RESULTS] });
    }

    if (error) {
      toast({
        variant: "destructive",
        description: "Failed to delete result",
      });
    }

    if (validationErrors) {
      toast({
        variant: "destructive",
        description:
          "Failed to Deleted result, please check that you have the permission",
      });
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="rounded-sm h-[40px] w-fit bg-red-600 hover:bg-red-500 text-white text-x flex items-center justify-center gap-2 cursor-pointer px-3 shadow-lg hover:shadow-none">
        Delete
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            <div className="w-md  h-md p-4">
              Are you sure you want to delete this product?
              <div className="flex justify-center items-center  p-3 gap-5">
                <DialogClose>
                  <Button
                    onClick={() => handleDelete(results.id)}
                    className="bg-red-500 text-white  p-3 rounded-sm"
                  >
                    Delete
                  </Button>
                </DialogClose>
                <DialogClose>
                  <Button className="bg-gray hover:bg-gray2 text-black p-3 rounded-sm">
                    Cancel
                  </Button>
                </DialogClose>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export const columns: ColumnDef<IResult>[] = [
  {
    id: "product_name",
    header: "Product Name",
    cell: ({row}) => {
      const product = row.original.product;
      return (
        <p>{product.name}</p>
      )
    }
  },
  {
    id: "test_name",
    header: "Test Name",
    cell: ({row}) => {
      const test = row.original.test;
      return (
        <p>{test.name}</p>
      )
    }
  },
  {
    accessorKey: "line_name",
    header: "Line Name",
    cell: ({row}) => {
      const line = row.original.line;
      return (
        <p>{line.name}</p>
      )
    }
  },
  // {
  //   header: "Project Threshold",
  //   cell: ({row}) => {
  //     const line = row.original.line;
  //     return (
  //       <p>{line.project_threshold}</p>
  //     )
  //   }
  // },
  // {
  //   id: "value",
  //   header: "Value",
  //   cell: ({row}) => {
  //     const myValue = row.original.value
  //     return (
  //       <p>{Array.isArray(myValue) ? "arra" : myValue}</p>
  //     )
  //   }
  // },
  // {
  //   accessorKey: "rating",
  //   header: "Rating",
  //   cell: ({ row }) => {
  //     const rating = row.original.rating;
  //     if(rating === PROJECT_THRESHOLD.GREATER){
  //       return (
  //         <p className="text-green-600 font-bold">{">"}</p>
  //       )
  //     }else if(rating === PROJECT_THRESHOLD.LESS){
  //       return (
  //         <p className="text-red-600 font-bold">{"<"}</p>
  //       )
  //     }else if(rating === PROJECT_THRESHOLD.EQUAL){
  //       return (
  //         <p className="text-blue-600 font-bold">{"="}</p>
  //       )
  //     }
  //   }
  // },
  {
    header: "Intl Threshold",
    cell: ({row}) => {
      const line = row.original.line;
      return (
        <p>{line.intl_threshold}</p>
      )
    }
  },
  {
    id: "value",
    header: "Value",
    cell: ({row}) => {
      const myValue = row.original.value
      return (
        <p>{Array.isArray(myValue) ? "arra" : myValue}</p>
      )
    }
  },
  {
    accessorKey: "rating",
    header: "Intl Rating",
    cell: ({ row }) => {
      const rating = row.original.intl_rating;
      if(rating === PROJECT_THRESHOLD.GREATER){
        return (
          <p className="text-green-600 font-bold">{">"}</p>
        )
      }else if(rating === PROJECT_THRESHOLD.LESS){
        return (
          <p className="text-red-600 font-bold">{"<"}</p>
        )
      }else if(rating === PROJECT_THRESHOLD.EQUAL){
        return (
          <p className="text-blue-600 font-bold">{"="}</p>
        )
      }
    }
  },
  {
    accessorKey: "created_at",
    header: "Created at",
    cell: ({ row }) => <FormatDate date={row.original.created_at} />,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const result = row.original;

      return (
        <div className="flex gap-4">
          <HandleDelete results={result} />
        </div>
      );
    },
  },
  {
    id: "view",
    cell: ({ row }) => {
      const result = row.original;

      return (
        <Link href={`/product/result/${result.id}`} ><button className="rounded-sm h-[40px] w-fit bg-blue-600 hover:bg-blue-500 text-white text-x flex items-center justify-center gap-2 cursor-pointer px-4 shadow-lg hover:shadow-none">View</button></Link>
      );
    },
  },

];
