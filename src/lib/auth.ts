import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export function signInToken(userId:string){
    const token = jwt.sign({userId},JWT_SECRET,{
        expiresIn:"7d"
    })
    
    return token
}

export function verifyToken(token:string){
    try {
        return jwt.verify(token,JWT_SECRET);
    } catch (error:any) {
        return null
    }
}