export interface ApiValidationError {
  field: string;
  message: string;
  type?: string;
}

export interface ApiErrorDetails {
  validation_errors?: ApiValidationError[];
}

export interface ApiErrorBody {
  code: string;
  message: string;
  details?: ApiErrorDetails;
  request_id?: string;
  timestamp?: string;
}

export interface ApiErrorResponse {
  error: ApiErrorBody;
}

export interface PydanticDetail {
  loc: (string|number)[];
  msg: string;
  type: string;
}
export interface PydanticValidationResponse {
  detail: PydanticDetail[];
}
