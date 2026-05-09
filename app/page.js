"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [studentsCount, setStudentsCount] = useState(0);
  const [teachersCount, setTeachersCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/students")
      .then((res) => res.json())
      .then((data) => setStudentsCount(data.length));

    fetch("http://localhost:3000/teachers")
      .then((res) => res.json())
      .then((data) => setTeachersCount(data.length));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <h1 className="text-4xl font-bold mb-10 text-center">
          📊 Dashboard
        </h1>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Students Card */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">🎓 Students</h2>
            <p className="text-3xl font-bold text-blue-600">
              {studentsCount}
            </p>

            <Link href="/students">
              <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
                Manage Students
              </button>
            </Link>
          </div>

          {/* Teachers Card */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">👨‍🏫 Teachers</h2>
            <p className="text-3xl font-bold text-green-600">
              {teachersCount}
            </p>

            <Link href="/teachers">
              <button className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
                Manage Teachers
              </button>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}