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
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "./ui/textarea";
import { lineSchema } from "@/lib/models/validation-schema";
import { createLine } from "@/lib/api-calls";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEY } from "@/lib/rbac";
import { ILine } from "@/lib/models/models";

interface LineFormProps {
  line: ILine;
}

const EditLineForm = (props: LineFormProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [multi, setMulti] = useState("")

            type TFormData = z.infer<typeof lineSchema>;

            const form = useForm<TFormData>({ resolver: zodResolver(lineSchema), defaultValues: {name: props.line.name, description: props.line.description} });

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
                        defaultValue={props.line.name}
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
                            <Select onValueChange={(value)=>{field.onChange(value); setMulti(value)}} defaultValue={field.value as string}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a Data Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem key="multiOptions" value="multiOptions">MultiOptions</SelectItem>
                                <SelectItem key="number" value="number">Number</SelectItem>
                                <SelectItem key="trueOrFalse" value="trueOrFalse">TrueOrFalse</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>

                        )}
                      />
                      {multi === "multiOptions" && 
                       <div>
                         <FormField
                         control={form.control}
                         name="options"
                         render={({ field }) => (
                           <FormItem
                             className="w-full">
                             <FormLabel> Options </FormLabel>
                             <FormControl>
                               <Input placeholder="Please enter comma seperated values" {...field} />
                             </FormControl>
                             <FormMessage />
                           </FormItem>
                         )}
                        />
                        <div className=" items-center gap-2 my-2">
                        <FormField
                         control={form.control}
                         name="bad"
                         render={({ field }) => (
                           <FormItem
                             className="w-full">
                             <FormLabel> Bad </FormLabel>
                             <FormControl>
                               <Input placeholder="Please enter comma seperated values" {...field} />
                             </FormControl>
                             <FormMessage />
                           </FormItem>
                         )}
                        />
                        <FormField
                         control={form.control}
                         name="good"
                         render={({ field }) => (
                           <FormItem
                             className="w-full">
                             <FormLabel> Good </FormLabel>
                             <FormControl>
                               <Input placeholder="Please enter comma seperated values" {...field} />
                             </FormControl>
                             <FormMessage />
                           </FormItem>
                         )}
                        />
                        <FormField
                         control={form.control}
                         name="great"
                         render={({ field }) => (
                           <FormItem
                             className="w-full">
                             <FormLabel> Great </FormLabel>
                             <FormControl>
                               <Input placeholder="Please enter comma seperated values" {...field} />
                             </FormControl>
                             <FormMessage />
                           </FormItem>
                         )}
                        />
                        </div>
                       </div> }

                     {multi === "number" && 
                     <div className="flex gap-2 items-center">
                      <FormField
                       control={form.control}
                       name="intl_threshold"
                       render={({ field }) => (
                         <FormItem
                           className="w-full">
                           <FormLabel> Threshold </FormLabel>
                           <FormControl>
                             <Input  placeholder="Enter intl threshold" {...field} />
                           </FormControl>
                           <FormMessage />
                         </FormItem>
                       )}
                     />
                     </div> }
                     {multi === "trueOrFalse" && 
                      <div className="flex items-center gap-2">
                        <FormField
                       control={form.control}
                       name="great"
                       render={({ field }) => (
                         <FormItem
                           className="w-full">
                           <FormLabel> Great </FormLabel>
                           <FormControl>
                             <Input  placeholder="Max great" {...field} />
                           </FormControl>
                           <FormMessage />
                         </FormItem>
                       )}
                     />
                     <FormField
                       control={form.control}
                       name="bad"
                       render={({ field }) => (
                         <FormItem
                           className="w-full">
                           <FormLabel> Bad </FormLabel>
                           <FormControl>
                             <Input placeholder="Max great" {...field} />
                           </FormControl>
                           <FormMessage />
                         </FormItem>
                       )}
                     />
                      </div>
                     }
                      <FormField
                        control={form.control}
                        name="priority_level"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel> Select Priority Level </FormLabel>
                            <Select onValueChange={(value)=>{field.onChange(value);}}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose a Data Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem key="low" value="1">Low</SelectItem>
                                <SelectItem key="mid" value="2">Mid</SelectItem>
                                <SelectItem key="high" value="3">High</SelectItem>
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
                          {form.formState.isSubmitting ? "Loading..." : "Edit Line"}
                        </Button>
                      </div>
                    </div>
                  </form>
                </Form>
              </div>
            );
};

export default EditLineForm;

