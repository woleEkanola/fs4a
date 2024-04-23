// "use client";

// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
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
// import { ColumnDef } from "@tanstack/react-table";
// import { DotsHorizontalIcon } from "@radix-ui/react-icons";
// import FormatDate from "@/components/FormatDate";
// import React from "react";
// import { IBatch } from "@/lib/models/models";
// import { toast } from "@/components/ui/use-toast";
// import { deleteBatch } from "@/lib/api-calls";
// import { Button } from "@/components/ui/button";
// import { useQueryClient } from "@tanstack/react-query";
// import { QUERY_KEY } from "@/lib/rbac";
// import EditBatchForm from "@/components/EditBatchForm";

// export type BatchProps = {
//   name: string;
//   product_id: string;
//   description: string;
// };

// interface DeleteProps {
//   batch: IBatch;
// }

// const HandleDelete = ({ batch }: DeleteProps) => {
//   const queryClient = useQueryClient();

//   const handleDelete = async (id: string) => {
//     const { data, error, validationErrors } = await deleteBatch(id);

//     if (data) {
//       toast({
//         variant: "default",
//         description: "Batch deleted successfully",
//       });
//       queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_ALL_BATCHES] });
//     }

//     if (error) {
//       toast({
//         variant: "destructive",
//         description: "Failed to delete batch",
//       });
//     }

//     if (validationErrors) {
//       toast({
//         variant: "destructive",
//         description:
//           "Failed to Deleted Batch, please check that you have the permission",
//       });
//     }
//   };

//   return (
//     <Dialog>
//       <DialogTrigger className="text-sm mx-2 cursor-pointer hover:font-semibold">
//         Delete Batch
//       </DialogTrigger>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Are you absolutely sure?</DialogTitle>
//           <DialogDescription>
//             <div className="w-md  h-md p-4">
//               Are you sure you want to delete this product?
//               <div className="flex justify-center items-center  p-3 gap-5">
//                 <DialogClose>
//                   <Button
//                     onClick={() => handleDelete(batch.id)}
//                     className="bg-red-500 text-white  p-3 rounded-sm"
//                   >
//                     Delete
//                   </Button>
//                 </DialogClose>
//                 <DialogClose>
//                   <Button className="bg-gray hover:bg-gray2 text-black p-3 rounded-sm">
//                     Cancel
//                   </Button>
//                 </DialogClose>
//               </div>
//             </div>
//           </DialogDescription>
//         </DialogHeader>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export const columns: ColumnDef<IBatch>[] = [
//   {
//     accessorKey: "name",
//     header: "Name",
//   },
//   {
//     accessorKey: "product_id",
//     header: "Product_Id"
//   },
//   {
//     accessorKey: "description",
//     header: "Description",
//   },
//   {
//     accessorKey: "created_at",
//     header: "Created at",
//     cell: ({ row }) => <FormatDate date={row.original.created_at} />,
//   },
//   {
//     id: "actions",
//     header: "Actions",
//     cell: ({ row }) => {
//       const batch = row.original;

//       return (
//         <div className="flex gap-4">
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <DotsHorizontalIcon className="h-4 w-4 cursor-pointer" />
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end">
//               <DropdownMenuLabel>Actions</DropdownMenuLabel>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem asChild>
//                 <Sheet>
//                   <SheetTrigger
//                     asChild
//                     className="text-sm mx-2 my-2 cursor-pointer hover:font-semibold"
//                   >
//                     <div>Edit Batch</div>
//                   </SheetTrigger>
//                   <SheetContent className="w-1/3 overflow-y-scroll">
//                     <SheetHeader className="flex text-start mb-5">
//                       <SheetTitle className="text-2xl">Edit Batch</SheetTitle>
//                     </SheetHeader>
//                     <EditBatchForm
//                       id={batch.id}
//                       name={batch.name}
//                       product_id={ batch.product_id }
//                       description={
//                         batch.description ? batch.description : "no description"
//                       }
//                     />
//                   </SheetContent>
//                 </Sheet>
//               </DropdownMenuItem>

//               <DropdownMenuSeparator />
//               <DropdownMenuItem asChild>
//                 <HandleDelete batch={batch} />
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       );
//     },
//   },

// ];
