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
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
import { ColumnDef } from "@tanstack/react-table";
// import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import FormatDate from "@/components/FormatDate";
import React from "react";
import { IResult } from "@/lib/models/models";
import { toast } from "@/components/ui/use-toast";
import { deleteResult } from "@/lib/api-calls";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import Link from "next/link";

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
    accessorKey: "product_id",
    header: "Product_Id",
  },
  {
    accessorKey: "test_id",
    header: "Test_Id",
  },
  {
    accessorKey: "line_id",
    header: "Line_Id",
  },
  {
    accessorKey: "value",
    header: "Value",
  },
  {
    accessorKey: "comment",
    header: "Comment",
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
        <Link href={`/result/${result.id}`} ><button className="rounded-sm h-[40px] w-fit bg-blue-600 hover:bg-blue-500 text-white text-x flex items-center justify-center gap-2 cursor-pointer px-4 shadow-lg hover:shadow-none">View</button></Link>
      );
    },
  },

];
