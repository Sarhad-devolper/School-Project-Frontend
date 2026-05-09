"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";

import FormModal from "../components/FormModal";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";

export default function Students() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchStudents = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:3000/students");
    const data = await res.json();
    setStudents(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ADD / UPDATE
  const handleSubmit = async () => {
    if (!name || !age) return toast.error("Fill all fields");

    if (editId) {
      await fetch(`http://localhost:3000/students/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age }),
      });
      toast.success("Student updated ✅");
      setEditId(null);
    } else {
      await fetch("http://localhost:3000/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age }),
      });
      toast.success("Student added 🎉");
    }

    setName("");
    setAge("");
    setShowModal(false);
    fetchStudents();
  };

  // DELETE
  const confirmDelete = async () => {
    await fetch(`http://localhost:3000/students/${deleteId}`, {
      method: "DELETE",
    });

    toast.success("Deleted 🗑");
    setShowConfirm(false);
    fetchStudents();
  };

  const startEdit = (s) => {
    setName(s.name);
    setAge(s.age);
    setEditId(s._id);
    setShowModal(true);
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="
        min-h-screen p-6
        bg-gradient-to-br 
        from-blue-50 to-gray-100
        dark:from-gray-900 
        text-black 
      "
    >
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow mb-6">
          <h1 className="text-3xl font-bold mb-4">🎓 Students</h1>

          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => {
              setShowModal(true);
              setEditId(null);
              setName("");
              setAge("");
            }}
            className="
              mt-3
              w-full sm:w-auto 
              bg-blue-500 hover:bg-blue-600 
              text-white px-5 py-2 rounded-lg transition
            "
          >
            ➕ Add Student
          </button>
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Loading...
          </p>
        )}

        {/* EMPTY */}
        {!loading && filtered.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No students found 😕
          </p>
        )}

        {/* LIST */}
        <div className="grid gap-4">
          {filtered.map((s) => (
            <Card
              key={s._id}
              title={s.name}
              subtitle={`Age: ${s.age}`}
              onEdit={() => startEdit(s)}
              onDelete={() => {
                setDeleteId(s._id);
                setShowConfirm(true);
              }}
            />
          ))}
        </div>

        {/* FORM MODAL */}
        <FormModal
          show={showModal}
          onClose={() => setShowModal(false)}
          onSubmit={handleSubmit}
          title={editId ? "Edit Student" : "Add Student"}
          fields={[
            {
              placeholder: "Name",
              value: name,
              onChange: (e) => setName(e.target.value),
            },
            {
              placeholder: "Age",
              type: "number",
              value: age,
              onChange: (e) => setAge(e.target.value),
            },
          ]}
        />

        {/* CONFIRM MODAL */}
        <ConfirmModal
          show={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          message="Delete this student?"
        />
      </div>
    </div>
  );
}