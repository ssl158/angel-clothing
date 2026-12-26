import type {RequestHandler} from "express";
import {fail} from "../response.ts";

export const notFound:RequestHandler = (_req,res) => {
    res.status(404).json(fail(404,"接口不存在"))
}