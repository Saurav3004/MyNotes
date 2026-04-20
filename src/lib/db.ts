import mongoose from "mongoose";

const MONGO_DB_URI = process.env.MONGO_URI;
if(!MONGO_DB_URI){
    throw new Error("Please provide a mongo url")
}

const cached = (global as any).mongoose || {conn:null,promise:null}
export const connectDB = async () => {
    if(cached.conn) return cached.conn;
    

    if(!cached.promise){
        cached.promise = mongoose.connect(MONGO_DB_URI,{
            dbName:"Notes-app"
        })
    }

    cached.conn = await cached.promise;
    return cached.conn;
}