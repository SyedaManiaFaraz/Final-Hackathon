"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const login = async () => {
    try {
      const res = await axios.post("/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      router.push("/dashboard");
    } catch (err) {
      alert("Login failed ❌");
    }
  };

  const register = async () => {
    try {
      await axios.post("/api/auth/register", { email, password });
      alert("Registered ✅ Now login");
    } catch (err) {
      alert("Registration failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-700">
      {/* Navbar */}
      <nav className="bg-gray-800 shadow-md py-6 px-10 flex items-center">
        <h1 className="text-3xl font-bold text-white">Portfolio Builder</h1>
      </nav>

      {/* Login/Register Form */}
      <div className="flex justify-center items-center mt-20">
        <div className="bg-gray-900 border border-black shadow-lg shadow-black rounded-lg p-8 w-full max-w-md space-y-5">
          <h2 className="text-2xl font-bold text-center text-white">
            Welcome 👋
          </h2>
          <p className="text-sm text-center text-gray-300">
            Login or Register to continue
          </p>

          <input
            className="border border-black p-3 w-full rounded bg-gray-800 text-white focus:ring-2 focus:ring-gray-500 outline-none"
            placeholder="Email"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="border border-black p-3 w-full rounded bg-gray-800 text-white focus:ring-2 focus:ring-gray-500 outline-none"
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex gap-3">
            <button
              className="flex-1 bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition"
              onClick={login}
            >
              Login
            </button>
            <button
              className="flex-1 bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition"
              onClick={register}
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
