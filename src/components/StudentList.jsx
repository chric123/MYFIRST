import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";

const gradeLabel = (grade) => {
  if (grade >= 90) return "A";
  if (grade >= 80) return "B";
  if (grade >= 70) return "C";
  if (grade >= 60) return "D";
  return "F";
};

const rowClass = (grade) => {
  if (grade >= 90) return "bg-emerald-50 border-emerald-200";
  if (grade >= 80) return "bg-sky-50 border-sky-200";
  if (grade >= 70) return "bg-amber-50 border-amber-200";
  return "bg-rose-50 border-rose-200";
};

export default function StudentList() {
  const { students, deleteStudent, updateStudent } = useContext(StudentContext);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", subject: "", grade: "" });

  const handleEditClick = (student) => {
    setEditId(student._id);
    setEditForm({
      name: student.name,
      subject: student.subject,
      grade: student.grade,
    });
  };

  const handleSaveEdit = async () => {
    if (editForm.name.trim() && editForm.subject.trim() && editForm.grade) {
      await updateStudent(editId, {
        name: editForm.name.trim(),
        subject: editForm.subject.trim(),
        grade: Number(editForm.grade),
      });
      setEditId(null);
      setEditForm({ name: "", subject: "", grade: "" });
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setEditForm({ name: "", subject: "", grade: "" });
  };

  return (
    <>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wide">
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Subject</th>
              <th className="px-3 py-2 text-right">Grade</th>
              <th className="px-3 py-2 text-center">Act</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {students.map((s) => (
              <tr key={s._id} className={`border-l-4 ${rowClass(Number(s.grade))}`}>
                <td className="px-3 py-3 text-slate-700 font-medium">{s.name}</td>
                <td className="px-3 py-3 text-slate-600">{s.subject}</td>
                <td className="px-3 py-3 text-right font-semibold text-slate-700">
                  {s.grade} ({gradeLabel(Number(s.grade))})
                </td>
                <td className="px-3 py-3 text-center flex items-center justify-center gap-2">
                  <button
                    onClick={() => handleEditClick(s)}
                    title="Edit student"
                    className="rounded-md bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-200 transition"
                  >
                    ✎
                  </button>
                  <button
                    onClick={() => deleteStudent(s._id)}
                    title="Delete student"
                    className="rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-200 transition"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr>
                <td className="px-3 py-4 text-center text-slate-500" colSpan={4}>
                  No students yet. Add one using the form.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-lg max-w-md w-full mx-4">
            <h2 className="mb-4 text-lg font-bold">Edit Student</h2>
            <div className="space-y-4">
              <input
                type="text"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Student Name"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              />
              <input
                type="text"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Subject"
                value={editForm.subject}
                onChange={(e) => setEditForm({ ...editForm, subject: e.target.value })}
              />
              <input
                type="number"
                min="0"
                max="100"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Grade (0-100)"
                value={editForm.grade}
                onChange={(e) => setEditForm({ ...editForm, grade: e.target.value })}
              />
              <div className="flex gap-3 justify-end pt-4">
                <button
                  onClick={handleCancel}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 transition"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
