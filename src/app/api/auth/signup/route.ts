import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import crypto from "crypto";

// Hash password with PBKDF2 (same format as your existing users)
function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const iterations = 150000;
  const digest = "sha256";

  const derived = crypto.pbkdf2Sync(password, salt, iterations, 32, digest);
  const hash = derived.toString("hex");

  return `pbkdf2:${digest}:${iterations}$${salt}$${hash}`;
}

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Missing email or password" },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const users = db.collection("users");

    // Check for existing email
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = hashPassword(password);
    const now = new Date();

    // Insert new user
    const result = await users.insertOne({
      email,
      password: hashedPassword,
      name: email.split("@")[0], // default name from email
      progress: { quizzesCompleted: 0, totalScore: 0, totalAttempts: 0, completedAt: [] },
      created_at: now,
      lastLogin: now,
    });

    // Optional: auto-login by setting cookie
    const cookieStore = await cookies();
    cookieStore.set({
      name: "session",
      value: result.insertedId.toString(),
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });

    return NextResponse.json({
      message: "User created successfully",
      userId: result.insertedId,
    });
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
