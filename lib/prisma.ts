import { Prisma } from '@prisma/client/extension'
import {PrismaClient} from '../src/generated/prisma'
// this creates one instance of prisma for the project 
const globalForPrisma = global as unknown as{
    prisma?: PrismaClient | undefined;
}


export const prisma = globalForPrisma.prisma ?? new PrismaClient({
    log: ['query','error','warn'],
})

// const prisma = globalForPrisma ?? new PrismaClient();
if (process.env.NODE_ENV !=='production') { 
globalForPrisma.prisma = prisma
}

export default prisma 