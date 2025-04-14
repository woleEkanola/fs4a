export interface IBase {
  id: string;
  active: boolean;
  created_at: string;
  updated_at?: string;
  deleted_at?: string;
}

export interface IValidationError {
  field: string;
  rule: string;
  message: string;
}

export interface IApiError extends Error {
  code: string;
  message: string;
}

export interface IApiResponse<T> {
  data?: T;
  validationErrors?: IValidationError[];
  error?: Error;
}

export interface IBatch extends IBase {
  name: string;
  description: string;
  product_id: string;
  result: IResult[];
  latest?: boolean;
}

export interface IProduct extends IBase {
  name: string;
  description: string;
  image: string;
  slug: string;
  batch: IBatch[];
  result: IResult[];
}

export interface ITest extends IBase {
  name: string;
  description: string;
  resultThreshold:number;
  lines: ILine[];
}

export interface IFeedback extends IBase {
  name: string;
  description: string;
  questions: IEditQuestion[];
}

export interface ILine extends IBase {
  name: string;
  description: string;
  data_type: string;
  test_id: string;
  project_threshold: number;
  intl_threshold: number;
  priority_level: number;
  options: string;
  good: string;
  bad: string;
  great: string;
}

export interface IQuestion extends IBase {
  name: string;
  description: string;
  data_type: string;
  feedback_id: string;
}

export interface IEditQuestion {
  id: string
  name: string
  type?: string
  is_required: boolean
  options?: string // JSON string of options
  data_type: string
  feedback_id: string
  description?: string
  created_at: string
  updated_at: string
}

export interface IResult extends IBase {
  test_id: string;
  line_id: string;
  product: IProduct;
  test: ITest;
  line: ILine;
  product_id: string;
  rating: string;
  intl_rating: string;
  value: string | [];
  comment?: string;
}

export interface IFeedbackResponse extends IBase {
  batch_id: string;
  question_id: string;
  product: IProduct;
  batch: IBatch;
  question: IQuestion;
  product_id: string;
  value: string;
  comment?: string;
}
