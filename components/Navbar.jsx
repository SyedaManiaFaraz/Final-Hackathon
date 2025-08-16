import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return (
    <nav className="flex justify-between items-center bg-gray-900 text-white px-6 py-3">
      {/* Left side */}
      <h1 className="text-xl font-bold">Portfolio Builder</h1>

      {/* Right side */}
      <div className="space-x-4">
        {!isLoggedIn ? (
          <>
            <Link href="/login" className="bg-blue-500 px-4 py-2 rounded">Login</Link>
            <Link href="/signup" className="bg-green-500 px-4 py-2 rounded">Signup</Link>
          </>
        ) : (
          <Link href="/dashboard" className="bg-yellow-500 px-4 py-2 rounded">Dashboard</Link>
        )}
      </div>
    </nav>
  );
}
