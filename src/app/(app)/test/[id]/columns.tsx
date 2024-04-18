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
import { ILine } from "@/lib/models/models";
import { toast } from "@/components/ui/use-toast";
import { deleteLine } from "@/lib/api-calls";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";

export type LineProps = {
  name: string;
  test_id: string;
  description: string;
};

interface DeleteProps {
  line: ILine;
}

const HandleDelete = ({ line }: DeleteProps) => {
  const queryClient = useQueryClient();

  const handleDelete = async (id: string) => {
    const { data, error, validationErrors } = await deleteLine(id);

    if (data) {
      toast({
        variant: "default",
        description: "Line deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_TEST] });
    }

    if (error) {
      toast({
        variant: "destructive",
        description: "Failed to delete line",
      });
    }

    if (validationErrors) {
      toast({
        variant: "destructive",
        description:
          "Failed to Deleted Line, please check that you have the permission",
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
                    onClick={() => handleDelete(line.id)}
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

export const columns: ColumnDef<ILine>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "test_id",
    header: "Test_Id",
  },
  {
    accessorKey: "description",
    header: "Description",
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
      const line = row.original;

      return (
        <div className="flex gap-4">
          <HandleDelete line={line} />
        </div>
      );
    },
  },

];
