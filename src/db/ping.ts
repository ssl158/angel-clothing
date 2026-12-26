import {prisma} from "./prisma.ts";

const rows = await prisma.$queryRaw`SELECT 1`
console.log(rows)
const users = await prisma.user.findMany()
console.log(users)
await prisma.$disconnect()