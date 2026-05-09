"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";

import FormModal from "../components/FormModal";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import ConfirmModal from "../components/ConfirmModal";

export default function Teachers() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [teachers, setTeachers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchTeachers = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:3000/teachers");
    const data = await res.json();
    setTeachers(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // ADD / UPDATE
  const handleSubmit = async () => {
    if (!name || !subject) return toast.error("Fill all fields");

    if (editId) {
      await fetch(`http://localhost:3000/teachers/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, subject }),
      });
      toast.success("Teacher updated ✅");
      setEditId(null);
    } else {
      await fetch("http://localhost:3000/teachers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, subject }),
      });
      toast.success("Teacher added 🎉");
    }

    setName("");
    setSubject("");
    setShowModal(false);
    fetchTeachers();
  };

  // DELETE
  const confirmDelete = async () => {
    await fetch(`http://localhost:3000/teachers/${deleteId}`, {
      method: "DELETE",
    });

    toast.success("Deleted 🗑");
    setShowConfirm(false);
    fetchTeachers();
  };

  const startEdit = (t) => {
    setName(t.name);
    setSubject(t.subject);
    setEditId(t._id);
    setShowModal(true);
  };

  const filtered = teachers.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="
        min-h-screen p-6
        bg-gradient-to-br 
        from-purple-50 to-gray-100
        dark:from-gray-900 dark:to-gray-800
        text-black
      "
    >
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="bg-white p-6 rounded-2xl shadow mb-6">
          <h1 className="text-3xl font-bold mb-4">👨‍🏫 Teachers</h1>

          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            onClick={() => {
              setShowModal(true);
              setEditId(null);
              setName("");
              setSubject("");
            }}
            className="
              mt-3
              w-full sm:w-auto 
              bg-purple-500 hover:bg-purple-600 
              text-white px-5 py-2 rounded-lg transition
            "
          >
            ➕ Add Teacher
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
            No teachers found 😕
          </p>
        )}

        {/* LIST */}
        <div className="grid gap-4">
          {filtered.map((t) => (
            <Card
              key={t._id}
              title={t.name}
              subtitle={`Subject: ${t.subject}`}
              onEdit={() => startEdit(t)}
              onDelete={() => {
                setDeleteId(t._id);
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
          title={editId ? "Edit Teacher" : "Add Teacher"}
          fields={[
            {
              placeholder: "Name",
              value: name,
              onChange: (e) => setName(e.target.value),
            },
            {
              placeholder: "Subject",
              value: subject,
              onChange: (e) => setSubject(e.target.value),
            },
          ]}
        />

        {/* CONFIRM MODAL */}
        <ConfirmModal
          show={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={confirmDelete}
          message="Delete this teacher?"
        />
      </div>
    </div>
  );
}