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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { resultSchema } from "@/lib/models/validation-schema";
import { createResult } from "@/lib/api-calls";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import { IProduct, ITest } from "@/lib/models/models";
import { Textarea } from "./ui/textarea";

interface ResultFormProps {
  tests: ITest[];
  products: IProduct[];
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
                queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_ALL_RESULTS] });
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
                        name="product_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel> Select Product </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value as string}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a product" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {props.products?.map((product) => {
                                  return (
                                    <SelectItem key={product.id} value={product.id}>{product.name}</SelectItem>
                                  );
                                })}
                              </SelectContent>
                            </Select>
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
                                {props.tests?.map((test) => {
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
                        testId !== "" && props.tests.find(test => test.id === testId)?.lines.map((line, index) => {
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
                              <FormField
                                control={form.control}
                                name={`lines.${index}.value`}
                                render={({ field }) => (
                                  <FormItem
                                    className="w-full">
                                    <FormLabel> {line.name} </FormLabel>
                                    <FormControl>
                                      <Input placeholder="Please enter value" type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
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
                        })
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

