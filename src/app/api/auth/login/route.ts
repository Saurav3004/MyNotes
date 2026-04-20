import { signInToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    await connectDB()
    try {
        const { email, password } = await req.json();
        if (!email || !password) {
            return Response.json({
                msg: "All fields are required"
            })
        };

        const user = await User.findOne({ email });

        if (!user) {
            return Response.json({
                msg: "Invalid credentials"
            })
        };

        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if (!isPasswordValid) {
            return Response.json({
                msg: "Invalid credentials"
            })
        };

        const token = signInToken(user._id.toString());
        
        return Response.json({
            success: true,
            token,
            user: {
                id: user._id,
                email: user.email,
                given_name: user.given_name,
            },
        });

    } catch (error:any) {
        throw new Error("Error while logging in")
    }
}