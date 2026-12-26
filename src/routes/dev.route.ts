import {Router} from "express";
import {HttpError} from "../errors.ts";

export const devRouter = Router()

devRouter.get('/boom',(_req,_res)=> {
    throw new Error("boom")
})
devRouter.get('/bad',(_req,_res)=> {
    throw new HttpError(400, "参数不合法：xxx")
})