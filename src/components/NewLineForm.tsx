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
import { lineSchema } from "@/lib/models/validation-schema";
import { createLine } from "@/lib/api-calls";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";

interface LineFormProps {
  test_id: string;
}

const NewLineForm = (props: LineFormProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

            type TFormData = z.infer<typeof lineSchema>;

            const form = useForm<TFormData>({ resolver: zodResolver(lineSchema) });

            const onSubmit = async (input: TFormData) => {
              const { data, error, validationErrors } = await createLine(input);

              if (data) {
                toast({
                  variant: "default",
                  description: "Test Line created successfully!",
                  title: "Success"
                });
                queryClient.invalidateQueries({ queryKey: [QUERY_KEY.GET_SINGLE_TEST] });
                form.reset();
              } else {
                console.error("Failed to Create Test Line", error);

                toast({
                  variant: "destructive",
                  title: "Error",
                  description: "Failed to create test line.",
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
                        name="test_id"
                        defaultValue={props.test_id}
                        render={({ field }) => (
                          <FormItem
                            className="w-full hidden">
                            <FormLabel> Test Id </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter product name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem
                            className="w-full">
                            <FormLabel> Line Name </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter line name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="data_type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel> Select Data Type </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value as string}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a Data Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem key="text" value="text">Text</SelectItem>
                                <SelectItem key="number" value="number">Number</SelectItem>
                                <SelectItem key="trueOrFalse" value="trueOrFalse">TrueOrFalse</SelectItem>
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
                            <FormLabel> Line Description </FormLabel>
                            <FormControl>
                              <Textarea placeholder="Please enter line description" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-end my-3">
                        <Button type="submit"
                          disabled={form.formState.isSubmitting}
                          className="text-sm text-white bg-blue-500 py-2 px-4 create-button border border-1 border-blue rounded-sm hover:bg-blue-600 w-full">
                          Create Line
                        </Button>
                      </div>
                    </div>
                  </form>
                </Form>
              </div>
            );
};

export default NewLineForm;

