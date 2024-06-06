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
import prodImg from '../../../assets/imgs/cartimg2.jpg'
import Image from "next/image";
import FormatDate from "@/components/FormatDate";
import QuestionForm from "@/components/QuestionForm";

const ProductDetails = () => {
  const [product, setProduct] = useState<IProduct>();
  const [results, setResults] = useState<IResult[]>([]);
  const [closeQuestionBox, setCloseQuestionBox] = useState(false);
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
        const result = data.batch.find(item => item.latest)
        setResults(result?.result!);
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
    <div style={{marginInline: "10px", overflowX: "hidden", position: "relative"}}>

    <div style={{backgroundColor: "#ECECEC", position: "absolute", top: "16%", left: "50%", width: "65%", minWidth: "320px", transform: "translateX(-50%)", boxShadow: "1px 1px 2px #777", padding:"10px"}} className={` ${closeQuestionBox ? "hidden" : "" }`}>
      <div className="flex items-center justify-between">
        <h2>Feedback Questions</h2>
        <p className="text-2xl" onClick={()=>setCloseQuestionBox(true)}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>

        </p>
      </div>
      <QuestionForm product={product!} />
    </div>

      <h2 className="font-semibold text-2xl text-center my-4">Product</h2>
      <div style={{backgroundColor: "#007B51", height: "55px"}} />
      <h2 style={{fontWeight: "bold", marginBlock: "10px", marginInline: "10px"}} className="my-8">Welcome</h2>
      <div className="flex gap-4">
        <Image src={prodImg} alt="prod-img" style={{width: "160px", height: "190px"}} />
        <div className="flex flex-col gap-2">
          <div>
            <p className="font-bold">Product Name:</p>
            <p>{product?.name}</p>
          </div>
          <div>
            <p className="font-bold">Product Description:</p>
            <p>{product?.description}</p>
          </div>
        </div>
      </div>
      <h2 style={{ paddingInline: "10px", boxShadow: "1px 1px 2px #ccc", paddingBlock: "25px", fontWeight: "bold",  marginBlock: "30px" }} >Batch Date: <FormatDate date={product?.batch.find((prod) => prod.latest === true)?.created_at!} /> </h2>

      <div>
        <div>
          <p className="font-semibold text-xl ml-4 my-4">Results:</p>
          <div className="" style={{paddingInline: "10px", paddingBlock: "25px", overflowY: "scroll", height: "200px", boxShadow: "1px 1px 2px 2px #ccc", marginBlock: "30px",  overflowX: "hidden" }}>
            {results.map((result, index) => (
              <div key={index} className=" grid grid-cols-2 gap-2 my-4" style={{boxShadow: "1px 1px 2px #ccc", padding: "10px"}}>
                <div>
                  <p className="font-bold">{result.line.name}</p>
                  <span className="text-xs">{result.test.name}</span>
                </div>
                <p className="flex justify-center items-center">
                  {result.rating === "great" ? 
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 text-green-700">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m10.598-9.75H14.25M5.904 18.5c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 0 1-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 9.953 4.167 9.5 5 9.5h1.053c.472 0 .745.556.5.96a8.958 8.958 0 0 0-1.302 4.665c0 1.194.232 2.333.654 3.375Z" />
                  </svg> :
                  result.rating === "good" ? 
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 text-yellow-500">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 0 1 3.15 0V15M6.9 7.575a1.575 1.575 0 1 0-3.15 0v8.175a6.75 6.75 0 0 0 6.75 6.75h2.018a5.25 5.25 0 0 0 3.712-1.538l1.732-1.732a5.25 5.25 0 0 0 1.538-3.712l.003-2.024a.668.668 0 0 1 .198-.471 1.575 1.575 0 1 0-2.228-2.228 3.818 3.818 0 0 0-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0 1 16.35 15m.002 0h-.002" />
                  </svg> : 
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 text-red-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7.498 15.25H4.372c-1.026 0-1.945-.694-2.054-1.715a12.137 12.137 0 0 1-.068-1.285c0-2.848.992-5.464 2.649-7.521C5.287 4.247 5.886 4 6.504 4h4.016a4.5 4.5 0 0 1 1.423.23l3.114 1.04a4.5 4.5 0 0 0 1.423.23h1.294M7.498 15.25c.618 0 .991.724.725 1.282A7.471 7.471 0 0 0 7.5 19.75 2.25 2.25 0 0 0 9.75 22a.75.75 0 0 0 .75-.75v-.633c0-.573.11-1.14.322-1.672.304-.76.93-1.33 1.653-1.715a9.04 9.04 0 0 0 2.86-2.4c.498-.634 1.226-1.08 2.032-1.08h.384m-10.253 1.5H9.7m8.075-9.75c.01.05.027.1.05.148.593 1.2.925 2.55.925 3.977 0 1.487-.36 2.89-.999 4.125m.023-8.25c-.076-.365.183-.75.575-.75h.908c.889 0 1.713.518 1.972 1.368.339 1.11.521 2.287.521 3.507 0 1.553-.295 3.036-.831 4.398-.306.774-1.086 1.227-1.918 1.227h-1.053c-.472 0-.745-.556-.5-.96a8.95 8.95 0 0 0 .303-.54" />
                </svg>                

                  }
                </p>
              </div>
            ))}
            

          </div>
      <div style={{backgroundColor: "#007B51", height: "55px", marginBottom: "50px"}} />

        </div>
      </div>
      {/* <div className="grid grid-cols-2 my-10 w-[50%] min-w-[350px] shadow p-4">
        <p>Product Name: </p>
        <p>{product?.name}</p>

        <p>Product Description: </p>
        <p>{product?.description}</p>
      </div>
      <ResultTable columns={columns} data={results} /> */}
    </div>
  );
};

export default ProductDetails;
