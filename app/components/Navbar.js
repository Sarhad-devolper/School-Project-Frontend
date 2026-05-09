"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  // Toggle theme
  const toggleDark = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDark(!dark);
  };

  return (
    <div className="
      bg-white
      text-black
      shadow p-4 
      flex flex-col md:flex-row 
      justify-between items-center 
      gap-4
    ">
      
      {/* LINKS */}
      <div className="flex gap-4 md:gap-6 flex-wrap">
        <Link href="/dashboard" className="hover:text-blue-500">
          📊 Dashboard
        </Link>

        <Link href="/students" className="hover:text-blue-500">
          🎓 Students
        </Link>

        <Link href="/teachers" className="hover:text-blue-500">
          👨‍🏫 Teachers
        </Link>
      </div>

      {/* DARK MODE BUTTON
      <button
        onClick={toggleDark}
        className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded transition"
      >
        {dark ? "🌙 Dark" : "☀️ Light"}
      </button> */}

    </div>
  );
}