"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Select as Selecter, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import Select from "react-select";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { resultSchema } from "@/lib/models/validation-schema";
import { createResult } from "@/lib/api-calls";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import { IBatch, ITest } from "@/lib/models/models";
import { Textarea } from "./ui/textarea";

interface ResultFormProps {
  tests: ITest[] | undefined;
  productId: string;
  batchId: string;
}

const NewResultForm = (props: ResultFormProps) => {
  const [testId, setTestId] = useState<string>("");
  const { toast } = useToast();
  const queryClient = useQueryClient();


            type TFormData = z.infer<typeof resultSchema>;

            const form = useForm<TFormData>({ resolver: zodResolver(resultSchema) });

            const onSubmit = async (input: TFormData) => {
              const { data, error, validationErrors } = await createResult(input);

              if (data) {
                toast({
                  variant: "default",
                  description: "Test conducted successfully!",
                  title: "Success"
                });
                queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_BATCH] });
                form.reset();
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

            return (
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
                        defaultValue={props.batchId}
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
                            <Selecter onValueChange={(val)=>{field.onChange(val); setTestId(val);}} defaultValue={field.value as string}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a test" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {props.tests?.map((test) => {
                                  return (
                                    <SelectItem key={test.id} value={test.id}>{test.name}</SelectItem>
                                  );
                                })}
                              </SelectContent>
                            </Selecter>
                            <FormMessage />
                          </FormItem>

                        )}
                      />
                      {
                        testId !== "" && props.tests !== undefined ? props.tests.find(test => test.id === testId)?.lines.map((line, index) => {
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
                                        <FormLabel> {line.name}</FormLabel>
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
                                /> : line.data_type === "multiOptions" ?
                                <FormField
                                    control={form.control}
                                    name={`lines.${index}.value`}
                                    render={(field) => (
                                      <FormItem>
                                        <FormLabel>{line.name}</FormLabel>
                                        <FormControl>
                                          <Select
                                            placeholder="Select items"
                                            options={line.options?.split(",").map((item) => ({
                                              value: item.trim(),
                                              label: item.trim()
                                            }))}
                                            isMulti={true}
                                            onChange={(selectedOptions) => {
                                              const selectedValues = selectedOptions.map(option => option.value).join(', ');
                                              field.field.onChange(selectedValues);
                                            }}
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                              : null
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

export default NewResultForm;

