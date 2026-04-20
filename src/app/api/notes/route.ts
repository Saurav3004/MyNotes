import { connectDB } from "@/lib/db";
import { getUserFromRequest } from "@/lib/getUser";
import { Notes } from "@/models/Notes";

export async function POST(req:Request){
    await connectDB();

    const user = getUserFromRequest(req);
    const userId = typeof user === "string" ? null : user?.userId;

    if(!userId || typeof userId !== "string"){
        return Response.json({
            msg: "Please login first"
        },{
            status:401
        })
    }
    const {title,description} = await req.json();

    if(!title){
        return Response.json({
            msg: "Title required"
        },{
            status:400
        })
    }

    const note = await Notes.create({
        title,
        description,
        createdBy: userId
    });

    return Response.json({
        msg:"Note created successfully",
        note
    })
}

export async function GET(req: Request) {
  await connectDB();

   const user = getUserFromRequest(req);
    const userId = typeof user === "string" ? null : user?.userId;

  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search");

  const query: any = {
    createdBy: userId, 
  };

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  const notes = await Notes.find(query).sort({ createdAt: -1 });

  return Response.json({ success: true, notes });
}