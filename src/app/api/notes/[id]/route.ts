import { connectDB } from "@/lib/db";
import { getUserFromRequest } from "@/lib/getUser";
import { Notes } from "@/models/Notes";

export async function PUT(
  req: Request,
  context : { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await context.params;

   const user = getUserFromRequest(req);
    const userId = typeof user === "string" ? null : user?.userId;

  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, description } = await req.json();
  
  const note = await Notes.findOneAndUpdate(
    {
      _id:id,
      createdBy: userId, 
    },
    { title, description },
    { new: true }
  );


  if (!note) {
    return Response.json({ error: "Note not found" }, { status: 404 });
  }

  return Response.json({ success: true, note });
}

export async function DELETE(
  req: Request,
  context : { params: Promise<{ id: string }> }
) {
  await connectDB();
  const {id} = await context.params

   const user = getUserFromRequest(req);
      const userId = typeof user === "string" ? null : user?.userId;

  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const note = await Notes.findOneAndDelete({
    _id: id,
    createdBy: userId,
  });

  if (!note) {
    return Response.json({ error: "Note not found" }, { status: 404 });
  }

  return Response.json({ success: true });
}