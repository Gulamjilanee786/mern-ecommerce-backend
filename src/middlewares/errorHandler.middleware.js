export const errorHandler = (error, _, res, __) => {
  const statusCode = error?.statusCode ?? 500;
  const message = error?.message ?? "something went wrong";
  const status = error?.status ?? "error";

  //* send error response
  res.status(statusCode).json({
    message,
    status,
    data: null,
    stack: error?.stack,
  });
};

export default class CustomError extends Error {
  status;
  statusCode;

  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = String(statusCode).startsWith("4") ? "fail" : "error";
    Error.captureStackTrace(this, CustomError);
  }
}