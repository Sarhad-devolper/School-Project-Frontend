"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [studentsCount, setStudentsCount] = useState(0);
  const [teachersCount, setTeachersCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);

    const studentsRes = await fetch("http://localhost:3000/students");
    const teachersRes = await fetch("http://localhost:3000/teachers");

    const students = await studentsRes.json();
    const teachers = await teachersRes.json();

    setStudentsCount(students.length);
    setTeachersCount(teachers.length);

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      className="
        min-h-screen p-6
        bg-gradient-to-br 
        from-gray-50 to-blue-100
        dark:from-gray-900
        text-black
      "
    >
      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">
          📊 Dashboard
        </h1>

        {/* LOADING */}
        {loading && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Loading...
          </p>
        )}

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Students */}
          <div
            className="
              bg-white
              p-6 sm:p-8 
              rounded-2xl shadow-lg
              transition-all duration-300 
              hover:-translate-y-1 hover:shadow-2xl hover:scale-[1.02]
            "
          >
            <h2 className="text-lg sm:text-xl text-gray-500 mb-2">
              Students
            </h2>

            <p className="text-3xl sm:text-4xl font-bold text-blue-600">
              {studentsCount}
            </p>
          </div>

          {/* Teachers */}
          <div
            className="
              bg-white
              p-6 sm:p-8 
              rounded-2xl shadow-lg
              transition-all duration-300 
              hover:-translate-y-1 hover:shadow-2xl hover:scale-[1.02]
            "
          >
            <h2 className="text-lg sm:text-xl text-gray-500 mb-2">
              Teachers
            </h2>

            <p className="text-3xl sm:text-4xl font-bold text-purple-600">
              {teachersCount}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}