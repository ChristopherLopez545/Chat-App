import bcrypt from "bcryptjs"
import prisma from "../../../../../lib/prisma"
import { waitForDebugger } from "inspector"
import { signToken } from "../../../../../lib/jwt"
import { serialize } from "cookie"
async function getUserByEmail(userEmail:string){
    const user = await prisma.user.findUnique({
        where : {
            email:userEmail,
        }
    })
    const password: String | undefined = user?.password
    console.log(user)
    // need to add some error handling here, what if the email does not exist
    return {password ,user}
}
export async function POST(req:Request){

    // we are getting the email and password from the request
    const {email, password} = await req.json()
    // we grab the users password from the database
   // const userPass = getUserByEmail(email);
    //const result :object | undefined = await getUserByEmail(email);
    const result = await getUserByEmail(email)
    
    if (result != undefined)
    {
        // fix the any type here, its lazy 
        const userPass:any= result.password
     // then we compare passwords with the input password and store password
        bcrypt.compare(password,userPass, (err,ismatch)=>{
            if (!ismatch){
                // send a response that passwords do not match 
                return new Response(JSON.stringify({message:"Password do not match"}),{status:401})
            }
            else{
                 
                
            }
            const response = {
                message:"You are logged in"
            }
                // the passwords match
                // make the jwt token here 
               
                // store it on the cookies
             const token = signToken({id:result.user?.id, email:result.user?.email})
           const serialized = serialize("OutsiteJWT",token,{
                    httpOnly: true,
                    secure:process.env.NODE_ENV === "production",
                    sameSite:'strict',
                    path: '/',
                })

            return new Response(JSON.stringify({response}),{
                status:200,
                headers:{'Set-Cookie': serialized}
            })
        })   
    }
    

}