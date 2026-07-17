export interface IApiError {
  statusCode: number;
  message: string;
  errors?: Record<string, string[]>;
}

export interface IPaginationParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
}

export interface IQueryParams extends IPaginationParams {
  [key: string]: any;
}

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
