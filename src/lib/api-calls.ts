import { z } from "zod";
import { IApiError, IApiResponse, IBatch, IFeedback, IFeedbackResponse, ILine, IProduct, IQuestion, IResult, ITest, IValidationError } from "./models/models";
import { batchSchema, feedbackResponseSchema, feedbackSchema, getProductByNameSchema, latestBatchSchema, latestFeedbackSchema, lineSchema, productSchema, questionSchema, resultSchema, singleIdSchema, testSchema, updateBatchSchema, updateFeedbackSchema, updateLineSchema, updateProductSchema, updateTestSchema } from "./models/validation-schema";
import { Feedback, Questions } from "@prisma/client";


async function handleValidationResponse (response: Response) {
  const issues = await response.json() as IValidationError[];
  const data = await response.json() as { error: { code: string; message: string; path: string[] }[] };
  const validationErrors = data.error;

  validationErrors.forEach(error => {
    issues.push({
      rule: error.code,
      message: error.message,
      field: error.path[0],
    });
  });

  return issues;
}

async function handleServerError (response: Response) {
  const data = await response.json() as IApiError;

  return data;
}

async function handleApiCalls<T> (response: Response): Promise<IApiResponse<T>> {
  try {
    if (response.status >= 400 && response.status <= 499) {
      return { validationErrors: await handleValidationResponse(response) };
    }

    if (response.status >= 500) {
      return { error: await handleServerError(response) };
    }

    return { data: await response.json() as T };
  } catch (error) {
    console.error("api call error", error);

    return { ...(error ? { error } : {}) } as IApiResponse<T>;
  }
}

export const getProducts = async (): Promise<IApiResponse<IProduct[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/products", { method: "GET" }));
};

export const createProduct = async (input: z.infer<typeof productSchema>): Promise<IApiResponse<IProduct>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/products", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const editProduct = async (id: string, data: z.infer<typeof updateProductSchema>): Promise<IApiResponse<IProduct>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/products/" + id, {
    method: "PATCH",
    body: JSON.stringify(data),
  }));
};

export const deleteProduct = async (id: string): Promise<IApiResponse<IProduct>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/products/" + id, {
    method: "DELETE",
    headers: { "contentType": "application/json" },
  }));
};

export const getBatches = async (): Promise<IApiResponse<IBatch[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch", { method: "GET" }));
};

export const createBatch = async (input: z.infer<typeof batchSchema>): Promise<IApiResponse<IBatch>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const editBatch = async (id: string, data: z.infer<typeof updateBatchSchema>): Promise<IApiResponse<IBatch>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch/" + id, {
    method: "PATCH",
    body: JSON.stringify(data),
  }));
};

export const deleteBatch = async (id: string): Promise<IApiResponse<IBatch>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch/" + id, {
    method: "DELETE",
    headers: { "contentType": "application/json" },
  }));
};

export const getTests = async (): Promise<IApiResponse<ITest[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/test", { method: "GET" }));
};

export const getFeedbacks = async (): Promise<IApiResponse<(Feedback & {questions: Questions[]})[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedback", { method: "GET" }));
};

export const createTest = async (input: z.infer<typeof testSchema>): Promise<IApiResponse<ITest>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/test", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const createFeedback = async (input: z.infer<typeof feedbackSchema>): Promise<IApiResponse<IFeedback>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedback", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const editTest = async (id: string, data: z.infer<typeof updateTestSchema>): Promise<IApiResponse<ITest>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/test/" + id, {
    method: "PATCH",
    body: JSON.stringify(data),
  }));
};

export const editFeedback = async (id: string, data: z.infer<typeof updateFeedbackSchema>): Promise<IApiResponse<IFeedback>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedback/" + id, {
    method: "PATCH",
    body: JSON.stringify(data),
  }));
};

export const deleteTest = async (id: string): Promise<IApiResponse<ITest>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/test/" + id, {
    method: "DELETE",
    headers: { "contentType": "application/json" },
  }));
};

export const deleteFeedback = async (id: string): Promise<IApiResponse<IFeedback>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedback/" + id, {
    method: "DELETE",
    headers: { "contentType": "application/json" },
  }));
};

export const getSingleTest = async (id: string): Promise<IApiResponse<ITest>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/test/" + id, { method: "POST" }));
};

export const getSingleFeedback = async (id: string): Promise<IApiResponse<IFeedback>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedback/" + id, { method: "POST" }));
};

export const getSingleProduct = async (input: z.infer<typeof singleIdSchema>): Promise<IApiResponse<IProduct>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/products/" + input.id, { 
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const getSingleProductByname = async (input: z.infer<typeof getProductByNameSchema>): Promise<IApiResponse<IProduct | null>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/products/by-name" , { method: "POST",
  body: JSON.stringify(input),
   }));
};

export const getProductBatches = async (id: string): Promise<IApiResponse<IBatch[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch/product" + id, { method: "POST" }));
};

export const getSingleProductResults = async (id: string): Promise<IApiResponse<IProduct>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/products/" + id, { method: "GET" }));
};

export const getLines = async (): Promise<IApiResponse<ILine[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/line", { method: "GET" }));
};

export const getQuestions = async (): Promise<IApiResponse<IQuestion[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/question", { method: "GET" }));
};

export const createLine = async (input: z.infer<typeof lineSchema>): Promise<IApiResponse<ILine>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/line", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const createQuestion = async (input: z.infer<typeof questionSchema>): Promise<IApiResponse<IQuestion>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/question", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const updateQuestion = async (
  id: string,
  input: z.infer<typeof questionSchema>,
): Promise<IApiResponse<IQuestion>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + `/api/question/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    }),
  )
}

export const deleteLine = async (id: string): Promise<IApiResponse<ILine>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/line/" + id, {
    method: "DELETE",
    headers: { "contentType": "application/json" },
  }));
};

export const deleteQuestion = async (id: string): Promise<IApiResponse<IQuestion>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/question/" + id, {
    method: "DELETE",
    headers: { "contentType": "application/json" },
  }));
};

export const getResults = async (): Promise<IApiResponse<IResult[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/result", { method: "GET" }));
};

export const getFeedbackResponse = async (): Promise<IApiResponse<IFeedbackResponse[]>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedbackResponse", { method: "GET" }));
};

export const createResult = async (input: z.infer<typeof resultSchema>): Promise<IApiResponse<IResult>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/result", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const createFeedbackResponse = async (input: z.infer<typeof feedbackResponseSchema>): Promise<IApiResponse<IFeedbackResponse>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedbackResponse", {
    method: "POST",
    body: JSON.stringify(input),
  }));
};

export const deleteResult = async (id: string): Promise<IApiResponse<IResult>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/result/" + id, {
    method: "DELETE",
    headers: { "contentType": "application/json" },
  }));
};

export const getSingleResult = async (id: string): Promise<IApiResponse<IResult>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/result/" + id, { method: "POST" }));
};

export const updateToLatestBatch = async (id: string, data: z.infer<typeof latestBatchSchema>): Promise<IApiResponse<IBatch>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch/latest/" + id, {
    method: "PATCH",
    body: JSON.stringify(data),
  }));
};

export const updateToLatestFeedback = async (data: z.infer<typeof latestFeedbackSchema>): Promise<IApiResponse<IBatch>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/feedback/latest", {
    method: "POST",
    body: JSON.stringify(data),
  }));
};

export const getLatestBatch = async (id: string): Promise<IApiResponse<IBatch>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch/latest/" + id, { method: "POST" }));
};

export const getSingleBatch = async (id: string): Promise<IApiResponse<IBatch>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/batch/" + id, { method: "POST" }));
};


export const getTestResltDetails = async(result_id: string):Promise<IApiResponse<IResult>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/test-result/"+result_id, {method: "GET"}))
}

export const updateLine = async (id: string, data: z.infer<typeof updateLineSchema>): Promise<IApiResponse<ILine>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + "/api/line/" + id, {
    method: "PATCH",
    body: JSON.stringify(data),
  }));
};

export const getProductFeedbackResponses = async (productId: string): Promise<IApiResponse<{
  questions: any[];
  responses: any[];
}>> => {
  return handleApiCalls(await fetch(process.env.NEXT_PUBLIC_BROWSER_URL + `/api/feedbackResponse/product/${productId}`, { 
    method: "GET" 
  }));
};
