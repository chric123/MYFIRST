import { useContext, useMemo } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

const getAverage = (students) => {
  if (!students || students.length === 0) return 0;
  const sum = students.reduce((total, s) => total + Number(s.grade || 0), 0);
  return Math.round(sum / students.length);
};

export default function StudentPage() {
  const { students } = useContext(StudentContext);
  const average = useMemo(() => getAverage(students), [students]);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-blue-900 text-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-md bg-white/20" />
            <h1 className="text-xl font-bold">Grade Tracker</h1>
          </div>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-200">
            + Add Student
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Class Average</p>
              <p className="mt-2 text-5xl font-bold text-blue-700">{average}%</p>
              <p className="text-sm text-slate-500">{students.length} students tracked</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold">Student Form</h2>
              <StudentForm />
            </div>
          </aside>

          <section className="lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold">Student List</h2>
                <span className="text-sm text-slate-500">{students.length} records</span>
              </div>
              <StudentList />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
