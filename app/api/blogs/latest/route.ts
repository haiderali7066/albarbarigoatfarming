import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/models/Blog";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const connected = await connectDB();
    if (!connected) {
      return NextResponse.json([]);
    }

    const blogs = await BlogModel.find({
      status: "published",
    })
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();

    return NextResponse.json(
      JSON.parse(JSON.stringify(blogs))
    );
  } catch (error) {
    console.warn("[AI Studio] Database offline for latest blogs — returning empty array:", error);

    return NextResponse.json([]);
  }
}