"use client";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      placeholder="🔍 Search..."
      className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-blue-400"
      value={value}
      onChange={onChange}
    />
  );
}