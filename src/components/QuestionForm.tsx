import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from 'react'
import z from "zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { IProduct } from "@/lib/models/models";
import { createFeedbackResponse, getFeedbacks } from "@/lib/api-calls";
import { QUERY_KEY } from "@/lib/rbac";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { feedbackResponseSchema } from "@/lib/models/validation-schema";
import { useToast } from "./ui/use-toast";
import { Questions } from "@prisma/client";

type Props = {
  product: IProduct;
}

const QuestionForm = (props: Props) => {
  const [questions, setQuestions] = useState<Questions[]>()
  const { toast } = useToast();
  const queryClient = useQueryClient();

  type TFormData = z.infer<typeof feedbackResponseSchema>;

  const form = useForm<TFormData>({ resolver: zodResolver(feedbackResponseSchema) });

  const { isLoading } = useQuery({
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
        setQuestions(data[0].questions);
      }

      return data;
    },
  });

  const onSubmit = async (input: TFormData) => {
    const { data, error, validationErrors } = await createFeedbackResponse(input);

    if (data) {
      toast({
        variant: "default",
        description: "Question conducted successfully!",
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
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit, (error) => console.error(error))} className="form mt-5">

      <div>
          {questions?.map((question: Questions, index) => {
            return (
              <div>
                <div className="my-4 flex gap-2 items-start">
                <FormField
                        control={form.control}
                        name={"product_id"}
                        defaultValue={props.product?.id}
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
                        defaultValue={props.product?.batch.find(item => item.latest)?.id}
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
                        name={"feedback_id"}
                        defaultValue={question.feedback_id}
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

                      
                  <p>{index + 1}.</p>
                  {question.data_type === "number" ?
                  <div>
                    <FormField
                        control={form.control}
                        name={`questions.${index}.question_id`}
                        defaultValue={question.id}
                        render={({ field }) => (
                          <FormItem
                            className="w-full hidden">
                            <FormLabel> Question Id </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter question id" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    <FormField
                      control={form.control}
                      name={`questions.${index}.value`}
                      render={({ field }) => (
                        <FormItem
                          className="w-full">
                          <FormLabel> {question.name} </FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="Enter number value" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div> :
                  question.data_type === "trueOrFalse" ?
                  <div>
                    <FormField
                        control={form.control}
                        name={`questions.${index}.question_id`}
                        defaultValue={question.id}
                        render={({ field }) => (
                          <FormItem
                            className="w-full hidden">
                            <FormLabel> Question Id </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter question id" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    <FormField
                    control={form.control}
                    name={`questions.${index}.value`}
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>{question.name}</FormLabel>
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
                                  />
                  </div> :
                  <div>
                    <FormField
                        control={form.control}
                        name={`questions.${index}.question_id`}
                        defaultValue={question.id}
                        render={({ field }) => (
                          <FormItem
                            className="w-full hidden">
                            <FormLabel> Question Id </FormLabel>
                            <FormControl>
                              <Input placeholder="Please enter question id" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    <FormField
                      control={form.control}
                      name={`questions.${index}.value`}
                      render={({ field }) => (
                        <FormItem
                          className="w-full">
                          <FormLabel> {question.name} </FormLabel>
                          <FormControl>
                            <Input placeholder="Enter text value" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                                }
                </div>
                
              </div>
            )
          })}
          <div className="flex justify-end my-3">
                        <Button type="submit"
                          disabled={form.formState.isSubmitting}
                          className="text-sm text-white bg-[#007B51] py-2 px-4 create-button border border-1 border-blue rounded-sm hover:bg-blue-600 w-full">
                          Submit Result
                        </Button>
                      </div>
      </div>
        </form>
      </Form>

    </div>
  )
}

export default QuestionForm