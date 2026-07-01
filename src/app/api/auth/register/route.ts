// creating a Post method to create user 
// we need to import our prisma instance and bcrypt to hash password 
import prisma from "../../../../../lib/prisma";
import bcrypt from 'bcryptjs'
export async function POST(req:Request){
// grabbing what we want from req 
const  {email, password} = await req.json();
console.log(email,password)
const name = "default"
const userName= "Default"
// ** for now the name and username for the user will be default, then they can change it later *** 
// checking if the email or password is missing 
// not sure if we should check if strings are empty here or in the client side of the code 
// will add here for now 
if (!email || !password)
{
    return new Response(JSON.stringify({error:"Missing Email or Password"}),{status:400});
}
// now hash the password 
const saltRounds= 10;
const hashedPassword = await bcrypt.hash(password,saltRounds)
// create the user 
// with a try and catch clause 
try {
    const user = await prisma.user.create({
        data:{email,name,password:hashedPassword,userName}
    })
    // status code 201: the request was successful and resource was created on the server 
    return new Response(JSON.stringify({message:"User created!",user}),{status:201})
}catch(e){
    return new Response(JSON.stringify({message:"Email already exist"}))
}
}
