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
import React from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "./ui/textarea";
import { batchSchema } from "@/lib/models/validation-schema";
import { editBatch, getProducts } from "@/lib/api-calls";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";

interface IEditBatchFormProps {
  id: string;
  name: string;
  product_id: string;
  description?: string;
}

const EditBatchForm = ({ id, name, product_id, description }: IEditBatchFormProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products } = useQuery({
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

      return data;
    },
  });

            type TFormData = z.infer<typeof batchSchema>;

            const form = useForm<TFormData>({ resolver: zodResolver(batchSchema), defaultValues: { product_id, name, description } });

            const onSubmit = async (input: TFormData) => {
              const { data, error, validationErrors } = await editBatch(id, input);

              if (data) {
                toast({
                  variant: "default",
                  description: "Batch updated successfully!",
                  title: "Success"
                });
                queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_PRODUCT] });
                form.reset();
              } else {
                console.error("Failed to update Product", error);

                toast({
                  variant: "destructive",
                  title: "Error",
                  description: "Failed to update batch.",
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
                      <div className="hidden">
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
                                  {products?.map((product) => {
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
                      </div>
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem
                            className="w-full">
                            <FormLabel> Batch Name </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter product name" {...field} />
                            </FormControl>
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
                            <FormLabel> Batch Description </FormLabel>
                            <FormControl>
                              <Textarea placeholder="Please enter the perfect binding cost" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-end my-3">
                        <Button type="submit"
                          disabled={form.formState.isSubmitting}
                          className="text-sm text-white bg-blue-500 py-2 px-4 create-button border border-1 border-blue rounded-sm hover:bg-blue-600 w-full">
                          Update Batch
                        </Button>
                      </div>
                    </div>
                  </form>
                </Form>
              </div>
            );
};

export default EditBatchForm;

