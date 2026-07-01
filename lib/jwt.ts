import jwt from 'jsonwebtoken'

const private_key = process.env.JWT_SECRET as string;

export function signToken(payload:object){
    return jwt.sign(payload,private_key,{expiresIn:"7d"})
}

export function veriftyToken(token:string)
{
    return jwt.verify(token,private_key);
}