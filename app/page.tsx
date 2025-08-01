"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-10 flex flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-4xl font-bold">RBAC Configurator</h1>
      <p className="text-gray-600 max-w-md">
        Welcome to the Role-Based Access Control Tool. Use the links below to manage permissions, roles, and try natural language commands.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mt-6">
        <Link
          href="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          🔐 Login
        </Link>

        <Link
          href="/dashboard"
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
        >
          🧑‍💼 Dashboard
        </Link>

        <Link
          href="/permissions"
          className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
        >
          🛡️ Permissions
        </Link>

        <Link
          href="/roles"
          className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600"
        >
          🎭 Roles
        </Link>

        <Link
          href="/ai-rbac"
          className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700"
        >
          🤖 AI Commands
        </Link>
      </div>
    </main>
  );
}
