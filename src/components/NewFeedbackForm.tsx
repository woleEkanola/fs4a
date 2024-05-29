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
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "./ui/textarea";
import { feedbackSchema, testSchema } from "@/lib/models/validation-schema";
import { createFeedback, createTest, getBatches, getProductBatches, getProducts } from "@/lib/api-calls";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import { useRouter } from "next/navigation";
import { IBatch, IProduct } from "@/lib/models/models";

interface OptionType {
  value: string;
  label: string;
}

const NewFeedbackForm = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const router = useRouter();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [batch, setBatch] = useState<IBatch[]>([]);

  useQuery({
    queryKey: [QUERY_KEY.GET_ALL_PRODUCTS],
    queryFn: async () => {
      const { data, error, validationErrors } = await getProducts();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setProducts(data);
      }

      return data;
    },
  });

  useQuery({
    queryKey: [QUERY_KEY.GET_ALL_BATCHES],
    queryFn: async () => {
      const { data, error, validationErrors } = await getBatches();

      if (validationErrors?.length) {
        console.error(validationErrors[0].message);

        return;
      }

      if (error) {
        console.error(error);

        return;
      }

      if (data) {
        setBatch(data);
      }

      return data;
    },
  });


            type TFormData = z.infer<typeof feedbackSchema>;

            const form = useForm<TFormData>({ resolver: zodResolver(feedbackSchema) });

            const onSubmit = async (input: TFormData) => {
              const { data, error, validationErrors } = await createFeedback(input);

              if (data) {
                toast({
                  variant: "default",
                  description: "Feedback created successfully!",
                  title: "Success"
                });
                queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_ALL_FEEDBACK] });
                router.push(`/feedback/${data.id}`);
                form.reset();
              } else {
                console.error("Failed to Create Test", error);

                toast({
                  variant: "destructive",
                  title: "Error",
                  description: "Failed to create feedback.",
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
              <div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit, (error) => console.error(error))} className="form mt-5">
                    <div className="flex flex-col gap-4 items-cente">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem
                            className="w-full">
                            <FormLabel> Feedback Name </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter test name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="product_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel> Select Product </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value as string}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a Data Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {products.map((product) => (
                                  <div>
                                    <SelectItem key={product.id} value={product.id}>{product.name}</SelectItem>
                                  </div>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>

                        )}
                      />

                      <FormField
                        control={form.control}
                        name="batch_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel> Select Batch </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value as string}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a Data Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {batch.map((product) => (
                                  <div>
                                    <SelectItem key={product.id} value={product.id}>{product.name}</SelectItem>
                                  </div>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>

                        )}
                      />
                  
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem
                            className="w-full">
                            <FormLabel> Feedback Description </FormLabel>
                            <FormControl>
                              <Textarea placeholder="Please enter test description" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-end my-3">
                        <Button type="submit"
                          disabled={form.formState.isSubmitting}
                          className="text-sm text-white bg-blue-500 py-2 px-4 create-button border border-1 border-blue rounded-sm hover:bg-blue-600 w-full">
                          Create Feedback
                        </Button>
                      </div>
                    </div>
                  </form>
                </Form>
              </div>
            );
};

export default NewFeedbackForm;

