import {PrismaMariaDb} from "@prisma/adapter-mariadb";
import {PrismaClient} from "../generated/prisma/client.ts";

const rawUrl = process.env.DATABASE_URL;
if (!rawUrl) throw new Error("DATABASE_URL 未设置：确认是否用了 node --env-file=.env");
const url = new URL(rawUrl)

const adapter = new PrismaMariaDb({
    host:url.hostname,
    port:Number(url.port) || 3306,
    user:decodeURIComponent(url.username),
    password:decodeURIComponent(url.password),
    database:url.pathname.slice(1),
    connectionLimit: 10,
    connectTimeout: 5_000,
    idleTimeout: 300,
})

export const prisma = new PrismaClient({adapter,log: ["query"]})