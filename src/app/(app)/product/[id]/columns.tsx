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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ColumnDef } from "@tanstack/react-table";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import FormatDate from "@/components/FormatDate";
import React from "react";
import { IBatch } from "@/lib/models/models";
import { toast } from "@/components/ui/use-toast";
import { deleteBatch, updateToLatestBatch } from "@/lib/api-calls";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import EditBatchForm from "@/components/EditBatchForm";
import { useParams } from "next/navigation";
import Link from "next/link";

export type BatchProps = {
  name: string;
  product_id: string;
  description: string;
};

interface DeleteProps {
  batch: IBatch;
}

interface LatestBatchProps {
  id: string;
}

const HandleDelete = ({ batch }: DeleteProps) => {
  const queryClient = useQueryClient();

  const handleDelete = async (id: string) => {
    const { data, error, validationErrors } = await deleteBatch(id);

    if (data) {
      toast({
        variant: "default",
        description: "Batch deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_PRODUCT] });
    }

    if (error) {
      toast({
        variant: "destructive",
        description: "Failed to delete batch",
      });
    }

    if (validationErrors) {
      toast({
        variant: "destructive",
        description:
          "Failed to Deleted Batch, please check that you have the permission",
      });
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="text-sm mx-2 cursor-pointer hover:font-semibold">
        Delete Batch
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
                    onClick={() => handleDelete(batch.id)}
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

const HandleLatestBatch = ({ id }: LatestBatchProps) => {
  const queryClient = useQueryClient();
  const params = useParams() as { id: string };

  const handleLatest = async () => {
    const input = {latest: true, product_id: params.id};
    const { data, error, validationErrors } = await updateToLatestBatch(id, input);

    if (data) {
      toast({
        variant: "default",
        description: "Batch set to latest",
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_PRODUCT] });
      // queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_ALL_BATCHES] });
    }

    if (error) {
      toast({
        variant: "destructive",
        description: "Failed to set to latest",
      });
    }

    if (validationErrors) {
      toast({
        variant: "destructive",
        description:
          "Failed to Deleted Batch, please check that you have the permission",
      });
    }
  };

  return (
    <div>
      <button className="text-sm mx-2 cursor-pointer hover:font-semibold" onClick={()=>handleLatest() }>Set to Latest</button>
    </div>
  );
};

export const columns: ColumnDef<IBatch>[] = [
  {
    accessorKey: "name",
    header: "Name",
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
      const batch = row.original;

      return (
        <div className="flex gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <DotsHorizontalIcon className="h-4 w-4 cursor-pointer" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Sheet>
                  <SheetTrigger
                    asChild
                    className="text-sm mx-2 my-2 cursor-pointer hover:font-semibold"
                  >
                    <div>Edit Batch</div>
                  </SheetTrigger>
                  <SheetContent className="w-1/3 overflow-y-scroll">
                    <SheetHeader className="flex text-start mb-5">
                      <SheetTitle className="text-2xl">Edit Batch</SheetTitle>
                    </SheetHeader>
                    <EditBatchForm
                      id={batch.id}
                      name={batch.name}
                      product_id={ batch.product_id }
                      description={
                        batch.description ? batch.description : "no description"
                      }
                    />
                  </SheetContent>
                </Sheet>
              </DropdownMenuItem>

              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <HandleDelete batch={batch} />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <HandleLatestBatch id={batch.id} />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
  {
    id: "status",
    header: "Status",
    cell: ({row}) => {
      const batch = row.original;
      if(batch.latest){
      return(
        <div className="bg-blue-600 inline-block rounded-md text-white px-3 py-1">Latest</div>
      )
    }
    }
  },
  {
    id: "view",
    cell: ({ row }) => {
      const batch = row.original;

      return (
        <Link href={`/product/batch/${batch.id}`} ><button className="rounded-sm h-[40px] w-fit bg-blue-600 hover:bg-blue-500 text-white text-x flex items-center justify-center gap-2 cursor-pointer px-4 shadow-lg hover:shadow-none">View</button></Link>
      );
    },
  },

];
