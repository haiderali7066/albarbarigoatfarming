import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let email = "";

    if (contentType.includes("application/json")) {
      const body = (await req.json()) as { email?: string };
      email = String(body.email || "").trim();
    } else {
      const formData = await req.formData();
      email = String(formData.get("email") || "").trim();
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValidEmail) {
      if (contentType.includes("application/json")) {
        return NextResponse.json(
          { success: false, message: "Please provide a valid email address." },
          { status: 400 }
        );
      }
      return NextResponse.redirect(new URL("/blog?subscribed=invalid", req.url), 303);
    }

    if (contentType.includes("application/json")) {
      return NextResponse.json({
        success: true,
        message: "Subscribed successfully.",
      });
    }

    return NextResponse.redirect(new URL("/blog?subscribed=1", req.url), 303);
  } catch {
    return NextResponse.redirect(new URL("/blog", req.url), 303);
  }
}
