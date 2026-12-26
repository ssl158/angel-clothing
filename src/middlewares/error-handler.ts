import type {ErrorRequestHandler} from "express"
import {HttpError} from "../errors.ts";
import {fail} from "../response.ts";

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
    const isHttpError = err instanceof HttpError
    const status = isHttpError ? err.status : 500
    const msg = isHttpError ? err.message : "服务器内部错误"
    if (status >= 500) {
        console.error(`${req.method} ${req.originalUrl}`, err)
    } else {
        console.warn(`${req.method} ${req.originalUrl} -> ${status} ${msg}`)
    }
    res.status(status).json(fail(status, msg))
}