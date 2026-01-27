"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = {
  id: string;
  email: string;
  name?: string;
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
    router.refresh();
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b-2 border-black shadow-[0_4px_0_rgba(0,0,0,0.5)] z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
        <div className="text-xl font-bold text-black">MyApp</div>

        <div className="flex gap-6 items-center">
          <Link
            href="/"
            className={`font-medium ${
              pathname === "/" ? "underline" : ""
            }`}
          >
            Lessons
          </Link>

          {loading ? null : user ? (
            <>
              <span className="font-medium text-black">
                {user.name || user.email}
              </span>

              <button
                onClick={handleLogout}
                className="font-medium underline hover:text-gray-700"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={`font-medium ${
                pathname === "/login" ? "underline" : ""
              }`}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
