import { connectDB } from "@/lib/db";
import { Notes } from "@/models/Notes";

export async function GET() {
  await connectDB();

  const notes = await Notes.find().populate("user", "email");

  return Response.json({ success: true, notes });
}