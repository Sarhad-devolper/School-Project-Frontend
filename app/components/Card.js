"use client";

export default function Card({ title, subtitle, onEdit, onDelete }) {
  return (
    <div
      className="
        bg-white 
        p-5 rounded-2xl shadow

        flex flex-col sm:flex-row 
        justify-between items-start sm:items-center 
        gap-4

        transition-all duration-300 
        hover:-translate-y-1 hover:shadow-xl hover:scale-[1.02]
      "
    >
      {/* TEXT */}
      <div>
        <h2 className="text-xl font-semibold text-black">
          {title}
        </h2>

        <p className="text-gray-500">
          {subtitle}
        </p>
      </div>

      {/* BUTTONS */}
      <div className="flex gap-2 w-full sm:w-auto">
        <button
          onClick={onEdit}
          className="
            flex-1 sm:flex-none
            bg-blue-500 hover:bg-blue-600 
            text-white px-4 py-2 rounded-lg 
            transition-all duration-200
          "
        >
          ✏️
        </button>

        <button
          onClick={onDelete}
          className="
            flex-1 sm:flex-none
            bg-red-500 hover:bg-red-600 
            text-white px-4 py-2 rounded-lg 
            transition-all duration-200
          "
        >
          🗑
        </button>
      </div>
    </div>
  );
}