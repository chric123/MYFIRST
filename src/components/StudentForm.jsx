import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function StudentForm() {
  const { addStudent } = useContext(StudentContext);
  const [form, setForm] = useState({ name: "", subject: "", grade: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent({
      name: form.name.trim(),
      subject: form.subject.trim(),
      grade: Number(form.grade),
    });
    setForm({ name: "", subject: "", grade: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm shadow-sm transition focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="Student Name"
        value={form.name}
        required
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm shadow-sm transition focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="Subject"
        value={form.subject}
        required
        onChange={(e) => setForm({ ...form, subject: e.target.value })}
      />
      <input
        type="number"
        min="0"
        max="100"
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm shadow-sm transition focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="Grade (0-100)"
        value={form.grade}
        required
        onChange={(e) => setForm({ ...form, grade: e.target.value })}
      />
      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
      >
        Save Student
      </button>
    </form>
  );
}
