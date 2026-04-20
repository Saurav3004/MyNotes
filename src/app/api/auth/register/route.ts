import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req:Request) {
    await connectDB()
    try {
        const {given_name,family_name,email,password} = await req.json()
        if(!given_name || !email || !password){
            return Response.json({
                msg: "All fields are required"
            })
        }
        const userExists = await User.findOne({email});
        if(userExists){
            return Response.json({
                msg:"User already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            given_name,
            family_name,
            email,
            password:hashedPassword
        });

        return Response.json({
            success:true,
            user
        })
    } catch (error:any) {
        throw new Error("Error while registering...")
    }
}