"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();

  const linkClass = (path) =>
    `block px-4 py-2 rounded-lg transition ${
      pathname === path
        ? "bg-blue-500 text-white"
        : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
    }`;

  return (
    <div
      className="
        w-64 min-h-screen 
        bg-white 
        text-black
        shadow-lg p-4 
        flex flex-col justify-between
      "
    >
      {/* TOP */}
      <div>
        <h2 className="text-2xl font-bold mb-6">📚 School</h2>

        <nav className="space-y-2">
          <Link href="/" className={linkClass("/")}>
            📊 Dashboard
          </Link>

          <Link href="/students" className={linkClass("/students")}>
            🎓 Students
          </Link>

          <Link href="/teachers" className={linkClass("/teachers")}>
            👨‍🏫 Teachers
          </Link>
        </nav>
      </div>
    </div>
  );
}