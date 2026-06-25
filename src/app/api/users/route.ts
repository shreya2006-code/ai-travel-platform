import { NextResponse } from "next/server";
import { findUserByEmail } from "@/lib/backend";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const email = url.searchParams.get("email") || "";
  
  // If email is provided, find specific user
  if (email) {
    const user = await findUserByEmail(email);
    return NextResponse.json({ user: user ?? null });
  }
  
  // Otherwise, list all users (admin only)
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  
  const token = authHeader.substring(7);
  const decoded = verifyToken(token);
  
  if (!decoded || decoded.user.portal !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      portal: true,
      org: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
  
  return NextResponse.json({ users });
}
