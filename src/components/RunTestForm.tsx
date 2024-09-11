"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { resultSchema } from "@/lib/models/validation-schema";
import { createResult, getLatestBatch, getTests } from "@/lib/api-calls";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import { Textarea } from "./ui/textarea";
import { useRouter } from "next/navigation";

interface ResultFormProps {
  productId: string;
}

const RunTestForm = (props: ResultFormProps) => {
  const [testId, setTestId] = useState<string>("");
  const [batchId, setBatchId] = useState<string>("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const router = useRouter();

  useEffect(()=> {
    console.error("payload: ", props.productId)
  }, [])

  const {data: batchData, isLoading, isFetched } = useQuery({
    queryKey: [QUERY_KEY.GET_LATEST_BATCH],
    queryFn: async () => {
      const { data, error, validationErrors } = await getLatestBatch(props.productId);

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if(data){
        setBatchId(data.id)
      }

      return data;
    },
    
  });

  const { data: testData } = useQuery({
    queryKey: [QUERY_KEY.GET_ALL_TESTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getTests();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      return data;
    },
  });

            type TFormData = z.infer<typeof resultSchema>;

            const form = useForm<TFormData>({ resolver: zodResolver(resultSchema) });

            const onSubmit = async (input: TFormData) => {
              console.error('result payload: ', input)
              const { data, error, validationErrors } = await createResult(input);

              if (data) {
                toast({
                  variant: "default",
                  description: "Test conducted successfully!",
                  title: "Success"
                });
                queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_BATCH] });
                form.reset();
                router.push(`/product/batch/${batchData?.id}`)
              } else {
                console.error("Failed to Create result", error);

                toast({
                  variant: "destructive",
                  title: "Error",
                  description: "Failed to create result.",
                });
              }

              if (validationErrors?.length) {
                toast({
                  variant: "destructive",
                  title: "Error",
                  description: validationErrors[0].message
                });

                return;
              }
            };

            if(isLoading){
              return(
                <div>Loading.....</div>
              )
            }
            
            if(batchId !== "") return (
              <div className="">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit, (error) => console.error(error))} className="form mt-5">
                    <div className="flex flex-col gap-4 items-cente">
                      <FormField
                        control={form.control}
                        name={"product_id"}
                        defaultValue={props.productId}
                        render={({ field }) => (
                          <FormItem
                            className="w-full hidden">
                            <FormLabel> Product Id </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter batch id" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name={"batch_id"}
                        defaultValue={batchId}
                        render={({ field }) => (
                          <FormItem
                            className="w-full hidden">
                            <FormLabel> Batch Id </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter batch id" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="test_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel> Select Test </FormLabel>
                            <Select onValueChange={(val)=>{field.onChange(val); setTestId(val);}} defaultValue={field.value as string}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a test" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {testData?.map((test) => {
                                  return (
                                    <SelectItem key={test.id} value={test.id}>{test.name}</SelectItem>
                                  );
                                })}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>

                        )}
                      />
                      {
                        testId !== "" && testData !== undefined ? testData.find(test => test.id === testId)?.lines.map((line, index) => {
                          return (
                            <div className="mt-4 flex flex-col gap-y-2" key={line.id}>
                              <div className="hidden">
                              <FormField
                                    control={form.control}
                                    name={`lines.${index}.line_id`}
                                    defaultValue={line.id}
                                    render={({ field }) => (
                                      <FormItem
                                        className="w-full">
                                        <FormLabel> Line Id </FormLabel>
                                        <FormControl>
                                          <Input {...field} />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                              </div>
                                { line.data_type === "number" ?
                                  <FormField
                                    control={form.control}
                                    name={`lines.${index}.value`}
                                    render={({ field }) => (
                                      <FormItem
                                        className="w-full">
                                        <FormLabel> {line.name} </FormLabel>
                                        <FormControl>
                                          <Input type="number" placeholder="Enter number value" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  /> :
                                  line.data_type === "trueOrFalse" ?
                                  <FormField
                                  control={form.control}
                                  name={`lines.${index}.value`}
                                  render={({ field }) => (
                                    <FormItem className="space-y-3">
                                      <FormLabel>{line.name}</FormLabel>
                                      <FormControl>
                                        <RadioGroup
                                          onValueChange={field.onChange}
                                          defaultValue={field.value}
                                          className="flex flex-col space-y-1"
                                        >
                                          <FormItem className="flex items-center space-x-3 space-y-0">
                                            <FormControl>
                                              <RadioGroupItem value="true" />
                                            </FormControl>
                                            <FormLabel className="font-normal">
                                              True
                                            </FormLabel>
                                          </FormItem>
                                          <FormItem className="flex items-center space-x-3 space-y-0">
                                            <FormControl>
                                              <RadioGroupItem value="false" />
                                            </FormControl>
                                            <FormLabel className="font-normal">
                                              False
                                            </FormLabel>
                                          </FormItem>
                                        </RadioGroup>
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                /> :
                                <FormField
                                  control={form.control}
                                  name={`lines.${index}.value`}
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel> Select Option </FormLabel>
                                      <Select onValueChange={field.onChange} defaultValue={field.value as string}>
                                        <FormControl>
                                          <SelectTrigger>
                                            <SelectValue placeholder="Choose an option" />
                                          </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                          {line.options.split(",").map((test) => {
                                            return (
                                              <SelectItem key={test} value={test}>{test}</SelectItem>
                                            );
                                          })}
                                        </SelectContent>
                                      </Select>
                                      <FormMessage />
                                    </FormItem>

                                  )}
                                />
                                  // <FormField
                                  //   control={form.control}
                                  //   name={`lines.${index}.value`}
                                  //   render={({ field }) => (
                                  //     <FormItem
                                  //       className="w-full">
                                  //       <FormLabel> {line.name} </FormLabel>
                                  //       <FormControl>
                                  //         <Input placeholder="Enter text value" {...field} />
                                  //       </FormControl>
                                  //       <FormMessage />
                                  //     </FormItem>
                                  //   )}
                                  // />
                                }
                              
                              <FormField
                                control={form.control}
                                name={`lines.${index}.comment`}
                                render={({ field }) => (
                                  <FormItem
                                    className="w-full">
                                    <FormLabel> Comment </FormLabel>
                                    <FormControl>
                                      <Textarea placeholder="Please enter your comment" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                            </div>
                          );
                        }) : null
                      }
                      <div className="flex justify-end my-3">
                        <Button type="submit"
                          disabled={form.formState.isSubmitting}
                          className="text-sm text-white bg-blue-500 py-2 px-4 create-button border border-1 border-blue rounded-sm hover:bg-blue-600 w-full">
                          Submit Result
                        </Button>
                      </div>
                    </div>
                  </form>
                </Form>
              </div> 
            );
};

export default RunTestForm;

