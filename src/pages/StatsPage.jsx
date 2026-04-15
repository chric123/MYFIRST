import { useContext, useEffect, useState } from "react";
import { StudentContext } from "../context/StudentContext";

export default function StatsPage() {
  const { students } = useContext(StudentContext);
  const [average, setAverage] = useState(0);

  useEffect(() => {
    if (students.length > 0) {
      const avg = students.reduce((sum, s) => sum + Number(s.grade), 0) / students.length;
      setAverage(avg.toFixed(2));
    }
  }, [students]);

  return (
    <div className="p-6">
      <div className="bg-blue-600 text-white p-4 rounded-lg">
        Class Average: {average}
      </div>
    </div>
  );
}
