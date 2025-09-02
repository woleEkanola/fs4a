"use client"
import FormatDate from "@/components/FormatDate";
import { QuestionnairePrompt } from "@/components/QuestionnairePrompt";
// import ResultBars from "@/components/ResultBars";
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
import { ResultBars } from "@/components/ResultBars";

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
              // No latest batch found, set empty results
              setRes({totalTest: 0, passedTest: 0});
              return;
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

      if(!product){

        return(
          <div className="flex items-center justify-center min-h-screen dark:bg-gray-900">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-800 dark:border-emerald-400" />
          </div>
        ) 
      }
      

    if(product){ 
      return (
        <section className="px-4 font-manrope py-4">
            <h2 className="font-semibold text-2xl text-center my-4">Product</h2>
      <div style={{backgroundColor: "#007B51", height: "55px"}} />
      <HeroVegetation/>
   
      {lastestBatch ? (
        <>
          <h2 style={{ paddingInline: "10px", boxShadow: "1px 1px 2px #ccc", paddingBlock: "25px", fontWeight: "bold",  marginBlock: "30px" }} >Batch Date: <FormatDate date={lastestBatch.created_at} /> </h2>
          {res?.totalTest as number > 0 ? (
            <div>
              <div>
                <ResultBars passedTests={res?.passedTest as number} totalTests={res?.totalTest as number} />
              </div>
              <div className="my-3 italic">
                Summary: {res?.passedTest === res?.totalTest ? <span>This product is good for consumption</span> : <span>This product is bad for consumption</span>}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-600">
              <p className="text-lg font-medium">No test results available for this batch</p>
              <p className="text-sm mt-2">Tests need to be conducted to generate results</p>
            </div>
          )}
          {feedback.find(f => f.latest) && (
            <QuestionnairePrompt feedback={feedback.find(f => f.latest)!} batch_id={lastestBatch.id} product_id={product.id} />
          )}
        </>
      ) : (
        <div className="text-center py-12 text-gray-600">
          <p className="text-xl font-medium mb-2">No Results Available</p>
          <p className="text-base">This product doesn't have any test batches yet.</p>
          <p className="text-sm mt-2 text-gray-500">Please create a batch and conduct tests to see results.</p>
        </div>
      )}

        </section>
    )
    }else {
        return <div className="min-h-screen w-full pt-10 text-center">No product found</div>
    }
}

export default VegetablesAquaponic