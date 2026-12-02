
"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [password, setPassword] = useState("");

  const hasMinLength = password.length >= 6;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  //const hasNumber = /[0-9]/.test(password);

  const conditions = [
    { label: "At least 6 characters", valid: hasMinLength },
    { label: "At least one uppercase letter (A-Z)", valid: hasUppercase },
    { label: "At least one lowercase letter (a-z)", valid: hasLowercase },
    //{ label: "At least one number (0-9)", valid: hasNumber },
  ];

  const isPasswordValid =
    hasMinLength && hasUppercase && hasLowercase && hasNumber;

  return (
    <main className="flex-1 flex items-center justify-center bg-gray-50 px-6 py-16">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
          Create an Account
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Join our community and make a difference.
        </p>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Photo URL
            </label>
            <input
              type="url"
              name="photoURL"
              placeholder="Enter your photo URL"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            />

            <div className="mt-3 space-y-2">
              {conditions.map((condition, index) => (
                <p
                  key={index}
                  className={`text-sm flex items-center gap-2 ${
                    condition.valid ? "text-green-700" : "text-gray-500"
                  }`}
                >
                  <span>{condition.valid ? "✓" : "○"}</span>
                  {condition.label}
                </p>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!isPasswordValid}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Register
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-green-700 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}


