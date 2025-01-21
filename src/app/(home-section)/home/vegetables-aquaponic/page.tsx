"use client"
import FormatDate from "@/components/FormatDate";
import { QuestionnairePrompt } from "@/components/QuestionnairePrompt";
import ResultBars from "@/components/ResultBars";
import { getFeedbacks, getSingleProductByname } from "@/lib/api-calls";
import { PROJECT_THRESHOLD } from "@/lib/constants";
import { IProduct } from "@/lib/models/models";
import { QUERY_KEY } from "@/lib/rbac";
import { calculateTestResult } from "@/lib/utils";
import { Feedback, Questions } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import HeroVegetation from "../vegetation-page";

export interface ITestResultArray {
    testName: string;
    failing_test: number;
    passing_test: number;
    summary: string,
    threshold: number
}


const VegetablesAquaponic = ()=> {
    const params = useParams() as { id: string };
    const [product, setProduct] = useState<IProduct>()
    const [testResult, setTestResult] = useState<ITestResultArray[] | null>(null);
    const [res, setRes] = useState<{
      totalTest: number;
      passedTest: number;
  }>()
  const pathName = usePathname();
  const slug = pathName.split('/').filter(Boolean).pop();
    const [feedback, setFeedback] = useState<(Feedback & {questions: Questions[]})[]>([]);
    const lastestBatch = product?.batch.find((prod) => prod.latest)
    
        useQuery({
          queryKey: [QUERY_KEY.GET_ALL_FEEDBACK],
          queryFn: async () => {
            const { data, error, validationErrors } = await getFeedbacks();
      
            if (validationErrors?.length) {
              console.error(validationErrors[0].message);
      
              return;
            }
      
            if (error) {
              console.error(error);
      
              return;
            }
      
            if (data) {
              setFeedback(data);
            }
      
            return data;
          },
        });

  if(!slug){
    return <div>No slug provided</div>
  }

    

    const {isLoading} = useQuery({
        queryKey: [QUERY_KEY.GET_SINGLE_PRODUCT_BY_NAME],
        queryFn: async () => {
          const { data, error, validationErrors } = await getSingleProductByname({name: slug});
    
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

            const batchResult = data.batch.find(b => b.latest);
  
            if (!batchResult) {
              throw new Error("Batch result not found");
            }
          
            // const totalTest = batchResult.result.reduce((sum, line) => sum + (line.line.priority_level), 0)
            const totalTest = batchResult.result.length
            // const passedTest = batchResult.result.filter(r => r.intl_rating === PROJECT_THRESHOLD.LESS).reduce((sum, line) => sum + (line.line.priority_level), 0)
            const passedTest = batchResult.result.filter(r => r.intl_rating === PROJECT_THRESHOLD.LESS).length
            setRes({totalTest, passedTest});

          }
        
          return data;
          }
      });

      if(isLoading){

        return(
          <div className="flex items-center justify-center min-h-screen dark:bg-gray-900">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-800 dark:border-emerald-400" />
          </div>
        ) 
      }
      

    if(product){ 
      return (
        <section className="px-4 font-manrope">
            <h2 className="font-semibold text-2xl text-center my-4">Product</h2>
      <div style={{backgroundColor: "#007B51", height: "55px"}} />
      <HeroVegetation/>
   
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
      <h2 style={{ paddingInline: "10px", boxShadow: "1px 1px 2px #ccc", paddingBlock: "25px", fontWeight: "bold",  marginBlock: "30px" }} >Batch Date: <FormatDate date={product?.batch.find((prod) => prod.latest)?.created_at!} /> </h2>
      {res?.totalTest as number > 0 ? <div>
        <div>
          <ResultBars passedTests={2} />
        </div>
        <div className="my-3 italic">
        Summary: {res?.passedTest === res?.totalTest ? <span>This product is good for consumption</span> : <span>This product is bad for consumption</span>}
        </div>
      </div> : <div>No results</div>}

        <QuestionnairePrompt feedback={feedback[0]} batch_id={lastestBatch?.id as string} product_id={product.id} />

        </section>
    )
    }else {
        return <div className="min-h-screen w-full pt-10 text-center">No product found</div>
    }
}

export default VegetablesAquaponic