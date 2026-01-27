import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import { verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Missing credentials" },
      { status: 400 }
    );
  }

  const db = await connectDB();
  const users = db.collection("users");

  const user = await users.findOne({ email });

  if (!user || !verifyPassword(password, user.password)) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    );
  }

  await users.updateOne(
    { _id: user._id },
    { $set: { lastLogin: new Date() } }
  );

  const cookieStore = await cookies();
  cookieStore.set({
    name: "session",
    value: user._id.toString(),
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return NextResponse.json({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  });
}
