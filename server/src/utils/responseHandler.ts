import { Response } from 'express';

interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}

export const sendSuccess = <T>(res: Response, data: T, statusCode = 200) => {
  const response: ApiResponse<T> = {
    success: true,
    data,
    error: null,
  };
  return res.status(statusCode).json(response);
};

export const sendError = (res: Response, message: string, statusCode = 400) => {
  const response: ApiResponse<null> = {
    success: false,
    data: null,
    error: message,
  };
  return res.status(statusCode).json(response);
};