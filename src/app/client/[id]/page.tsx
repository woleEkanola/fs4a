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
    <div style={{marginInline: "10px", overflowX: "hidden", position: "relative"}}>

    <div style={{backgroundColor: "#ccc", position: "absolute", top: "16%", left: "50%", width: "65%", minWidth: "320px", transform: "translateX(-50%)", boxShadow: "1px 1px 2px #777", padding:"10px"}}>
      <h2>Feedback Questions</h2>
      <QuestionForm />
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
                <p className="flex justify-center items-center"><svg style={{width: "20px", height: "20px"}} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-1">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m10.598-9.75H14.25M5.904 18.5c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 0 1-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 9.953 4.167 9.5 5 9.5h1.053c.472 0 .745.556.5.96a8.958 8.958 0 0 0-1.302 4.665c0 1.194.232 2.333.654 3.375Z" />
                </svg>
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
