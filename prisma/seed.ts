import { PrismaClient } from "../src/generated/prisma";

const prisma = new PrismaClient();

async function main(){

    await prisma.user.upsert({
        where:{email:'chrislopez580@gmail.com'},
        update: {},
        create:{
            email:"chrislopez580@gmail.com",
            name:"Chris",
            password:"test123",
            userName:"chris123"
        }
    })
}

main().catch((e)=>{
    console.error(e);
    process.exit(1);
}).finally(async ()=>{
    await prisma.$disconnect;
})