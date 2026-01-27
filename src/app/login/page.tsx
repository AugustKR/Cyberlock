"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/NavBar";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Login failed");
      setLoading(false);
      return;
    }

    router.push("/mode");
  };

  return (
    <>
    <Navbar />
    <div className="flex items-center justify-center w-1/2">
      <div className="w-full border-4 border-black shadow-lg p-6 ">
        <h1 className="text-2xl font-bold text-center">Login</h1>

        {error &&  (
          <div className="mb-4 text-sm text-red-600 border border-red-600 p-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-px p-4">
          <input
            type="email"
            placeholder="Email"
            className="border-2 border-black p-2 text-center"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border-2 border-black p-2 text-center"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            disabled={loading}
            className="border-2 border-black bg-black text-white p-2 font-bold hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <button
            type="button"
            onClick={() => router.push("/signup")}
            className="text-sm underline mt-2"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
