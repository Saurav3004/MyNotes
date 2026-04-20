import mongoose, { models, Types } from "mongoose";

interface Notes {
    title:string;
    description?: string;
    createdBy: Types.ObjectId;
}

const notesSchema = new mongoose.Schema<Notes>({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    }
},{
    timestamps:true
});

export const Notes = models.Note || mongoose.model("Note", notesSchema);