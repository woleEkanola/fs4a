// "use client";

// import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
// import React, { useState } from "react";
// import { BatchTable } from "./data-table";
// import { columns } from "./columns";
// import { useQuery } from "@tanstack/react-query";
// import { getBatches } from "@/lib/api-calls";
// import { QUERY_KEY } from "@/lib/rbac";
// import { IBatch } from "@/lib/models/models";
// import { Button } from "@/components/ui/button";
// import NewBatchForm from "@/components/NewBatchForm";

// const Products = () => {
//   const [products, setProducts] = useState<IBatch[]>([]);

//   const { isLoading } = useQuery({
//     queryKey: [QUERY_KEY.GET_ALL_BATCHES],
//     queryFn: async () => {
//       const { data, error, validationErrors } = await getBatches();

//       if (validationErrors?.length) {
//         console.error(validationErrors[0].message);

//         return;
//       }

//       if (error) {
//         console.error(error);

//         return;
//       }

//       if (data) {
//         setProducts(data);
//       }

//       return data;
//     },
//   });

//   if(isLoading) {
//     return (
//       <div>Loading...</div>
//     );
//   }

//   return (
//     <div>
//       <h2 className="font-semibold text-2xl">Batches</h2>
//       <div className="flex justify-end items-end float-right mx-5 my-2 overflow-hidden">
//         <Sheet>
//           <SheetTrigger asChild>
//             <Button className="ml-4 px-6 whitespace-nowrap bg-blue-600 text-white border">
//             New Batch
//             </Button>
//           </SheetTrigger>

//           <SheetContent className="w-2/3 sm:w-full">
//             <SheetHeader>
//               <SheetTitle>Create New Batch</SheetTitle>
//             </SheetHeader>
//             <NewBatchForm />
//           </SheetContent>
//         </Sheet>
//       </div>
//       <BatchTable columns={columns} data={products} />
//     </div>
//   );
// };

// export default Products;
