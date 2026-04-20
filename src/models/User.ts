import mongoose, { models } from "mongoose";

interface User {
    given_name: string;
    family_name?: string;
    email: string;
    password: string;
}

const userSchema = new mongoose.Schema<User>({
    given_name:{
        type:String,
        required:true,
        trim:true
    },
    family_name:{
        type:String
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    }
},{
    timestamps:true
});

export const User = models.User || mongoose.model("User", userSchema);