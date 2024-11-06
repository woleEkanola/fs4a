"use client"
import FormatDate from "@/components/FormatDate";
import ProgressiveBar from "@/components/ProgressBar";
import { getSingleProductByname } from "@/lib/api-calls";
import { IProduct, IResult } from "@/lib/models/models";
import { QUERY_KEY } from "@/lib/rbac";
import { calculateTestResult } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

export interface ITestResultArray {
    testName: string;
    failing_test: number;
    passing_test: number;
    summary: string,
    threshold: number
}


const CatFishAquaponic = ()=> {
    const [product, setProduct] = useState<IProduct>()
    const [testResult, setTestResult] = useState<ITestResultArray[] | null>(null);
    

    useQuery({
        queryKey: [QUERY_KEY.GET_SINGLE_PRODUCT],
        queryFn: async () => {
          const { data, error, validationErrors } = await getSingleProductByname({name: "Test"});
    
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
            const calResult = await calculateTestResult(data.id);
            setTestResult(calResult);

          }
        
          return data;
          }
      });

    if(product){ 
      return (
        <section className="px-4 font-manrope">
            <h2 className="font-semibold text-2xl text-center my-4">Product</h2>
      <div style={{backgroundColor: "#007B51", height: "55px"}} />
      <h2 style={{fontWeight: "bold", marginBlock: "10px", marginInline: "10px"}} className="my-8">Welcome</h2>
      <div className="flex items-center gap-4">
        <div className="border p-4 shadow-md rounded-xl">
            <Image src={product.image} alt="prod-img" width={120} height={150} style={{width: "120px", height: "150px"}} />
        </div>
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
          <p className="font-semibold text-xl ml-4 mt-4">Results:</p>
          <div className="" style={{paddingInline: "10px", paddingBlock: "5px", overflowY: "scroll", height: "250px", boxShadow: "1px 1px 2px 2px #ccc", marginBlock: "10px",  overflowX: "hidden" }}>
          <div>
            {testResult ? (
              <>
                {testResult.map((item, index) => (
                  <div key={index} className="grid grid-cols-8 gap-4 p-2">
                    <p className="col-span-2 lg:col-span-1">{item.testName}:</p>
                       <div className="w-full rounded-full mb-4 col-span-6 lg:col-span-7">
                         <ProgressiveBar item={item} />
                       </div>
                  </div>
                ))}
              </>
            ) : (
              <p>No test results available</p>
            )}
          </div>
            </div>
          </div>
          </div>
        </section>
    )
    }else {
        return <div className="min-h-screen w-full pt-10 text-center">Loading...</div>
    }
}

export default CatFishAquaponic