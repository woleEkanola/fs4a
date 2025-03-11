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
import { toast } from "@/components/ui/use-toast";
import { deleteBatch, updateToLatestFeedback } from "@/lib/api-calls";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import EditTestForm from "@/components/EditTestForm";
import Link from "next/link";
import { Feedback, Questions } from "@prisma/client";
import { format } from "date-fns";

export type BatchProps = {
  name: string;
  product_id: string;
  description: string;
};

interface DeleteProps {
  test: Feedback;
}

interface LatestFeedbackProps {
  id: string
}

const HandleDelete = ({ test }: DeleteProps) => {
  const queryClient = useQueryClient();

  const handleDelete = async (id: string) => {
    const { data, error, validationErrors } = await deleteBatch(id);

    if (data) {
      toast({
        variant: "default",
        description: "Batch deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_ALL_FEEDBACK] });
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
        Delete Feedback
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            <div className="w-md  h-md p-4">
              Are you sure you want to delete this feedback?
              <div className="flex justify-center items-center  p-3 gap-5">
                <DialogClose>
                  <Button
                    onClick={() => handleDelete(test.id)}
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

const HandleLatestBatch = ({ id }: LatestFeedbackProps) => {
  const queryClient = useQueryClient();

  const handleLatest = async () => {
    const { data, error, validationErrors } = await updateToLatestFeedback({id});

    if (data) {
      toast({
        variant: "default",
        description: "Feedback set to latest",
      });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_ALL_FEEDBACK] });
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
          "Failed to Deleted feedback, please check that you have the permission",
      });
    }
  };

  return (
    <div>
      <button className="text-sm mx-2 cursor-pointer hover:font-semibold" onClick={()=>handleLatest() }>Set to Latest</button>
    </div>
  );
};

export const feedbackColumns: ColumnDef<Feedback & {questions: Questions[]}>[] = [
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
    cell: ({ row }) => {
      const date = format(row.original.created_at, "MMMM d,yyyy") ;

    return (
      <p>{date}</p>
    )
  }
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
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const test = row.original;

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
                    <div>Edit Feedback</div>
                  </SheetTrigger>
                  <SheetContent className="w-1/3 overflow-y-scroll">
                    <SheetHeader className="flex text-start mb-5">
                      <SheetTitle className="text-2xl">Edit Feedback</SheetTitle>
                    </SheetHeader>
                    <EditTestForm
                      id={test.id}
                      name={test.name}
                      description={
                        test.description ? test.description : "no description"
                      }
                    />
                  </SheetContent>
                </Sheet>
              </DropdownMenuItem>

              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <HandleDelete test={test} />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <HandleLatestBatch id={test.id} />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
  {
    id: "view",
    cell: ({ row }) => {
      const test = row.original;

      return (
        <Link href={`/feedback/${test.id}`} ><button style={{backgroundColor: "#00B074"}} className="rounded-sm h-[40px] w-fit text-white text-x flex items-center justify-center gap-2 cursor-pointer px-4 shadow-lg hover:shadow-none">View</button></Link>
      );
    },
  },

];
