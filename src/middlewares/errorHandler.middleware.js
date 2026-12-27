export const errorHandler = (error, req, res, next) => {
    const statusCode = error?.statusCode ?? 500;
    const message = error?.message ?? "something went wrong";
    const status = error?.status ?? "error";

    //* send error response
    res.status(statusCode).json ({
        message,
        status,
        stack: error?.stack,
    });
};