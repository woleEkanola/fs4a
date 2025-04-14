import z from "zod";

export const productSchema = z.object({
  name: z.string(),
  description: z.string(),
});

export const batchSchema = z.object({
  name: z.string(),
  product_id: z.string(),
  description: z.string(),
});

export const testSchema = z.object({
  name: z.string(),
  description: z.string(),
});

export const feedbackSchema = z.object({
  name: z.string(),
  description: z.string(),
  product_id: z.string().optional(),
  batch_id: z.string().optional()
});

export const feedbackResponseSchema = z.object({
  product_id: z.string(),
  feedback_id: z.string(),
  batch_id: z.string(),
  questions: z.array(
    z.object({
      question_id: z.string(),
      value: z.coerce.string(),
      comment: z.string().optional(),
    })
  ),
});

export const feedbackResponseSchema2 = z.object({
  product_id: z.string(),
  feedback_id: z.string(),
  batch_id: z.string(),
  questions: z.array(
    z.object({
      question_id: z.string(),
      value: z.coerce.string(),
      comment: z.string().optional(),
    })
  ),
});

export const resultSchema = z.object({
  product_id: z.string(),
  test_id: z.string(),
  batch_id: z.string(),
  lines: z.array(
    z.object({
      line_id: z.string(),
      value: z.coerce.string(),
      comment: z.string().optional(),
    })
  ),
});

export const lineSchema = z.object({
  name: z.string(),
  data_type: z.string(),
  test_id: z.string(),
  description: z.string(),
  options: z.string().optional(),
  priority_level: z.coerce.number().optional(),
  intl_threshold: z.coerce.number().optional(),
  value: z.number().optional(),
  good: z.string().optional(),
  bad: z.string().optional(),
  great: z.string().optional(),
});

export const updateLineSchema = z.object({
  name: z.string(),
  data_type: z.string(),
  description: z.string(),
  options: z.string().optional(),
  priority_level: z.coerce.number().optional(),
  intl_threshold: z.coerce.number().optional(),
  value: z.number().optional(),
  good: z.string().optional(),
  bad: z.string().optional(),
  great: z.string().optional(),
});

export const singleTestSchema = z.object({ id: z.string() });

export const updateProductSchema = z.object({
  name: z.string().min(2, { message: "Title must be at least 2 characters long" })
    .max(100, { message: "Title must be at most 100 characters long" })
    .optional(),
  description: z.string().optional(),
});

export const getProductByNameSchema = z.object({
  name: z.string(),
});

export const singleIdSchema = z.object({
  id: z.string(),
});

export const updateBatchSchema = z.object({
  name: z.string().min(2, { message: "Title must be at least 2 characters long" })
    .max(100, { message: "Title must be at most 100 characters long" })
    .optional(),
  product_id: z.string().optional(),
  description: z.string().optional(),
});

export const updateTestSchema = z.object({
  name: z.string().min(2, { message: "Title must be at least 2 characters long" })
    .max(100, { message: "Title must be at most 100 characters long" })
    .optional(),
  description: z.string().optional(),
});

export const updateFeedbackSchema = z.object({
  name: z.string().min(2, { message: "Title must be at least 2 characters long" })
    .max(100, { message: "Title must be at most 100 characters long" })
    .optional(),
  description: z.string().optional(),
});

export const latestBatchSchema = z.object({
  latest: z.boolean(),
  product_id: z.string()
});

export const latestFeedbackSchema = z.object({
  id: z.string()
});

// export const questionSchema = z.object({
//   name: z.string(),
//   data_type: z.string(),
//   feedback_id: z.string(),
//   description: z.string(),
//   value: z.number().optional(),

// });

export const questionSchema = z.object({
  text: z.string().min(1, "Question text is required"),
  type: z.string().optional(),
  feedback_id: z.string(),
  description: z.string().optional(),
  isRequired: z.boolean().default(false),
  allowMultiple: z.boolean().default(false),
  options: z.array(
    z.object({
      id: z.string(),
      value: z.string().min(1, "Option text is required")
    })
  ).optional()
})

export type QuestionSchema = z.infer<typeof questionSchema>


