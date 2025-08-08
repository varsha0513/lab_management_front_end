import React, { useState } from "react";

interface Student {
  id: number;
  name: string;
  attendance: number;
  marks: number;
}

const TeacherDashboard: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Alice", attendance: 90, marks: 85 },
    { id: 2, name: "Bob", attendance: 80, marks: 75 },
    { id: 3, name: "Charlie", attendance: 95, marks: 92 },
  ]);

  const updateAttendance = (id: number, value: number) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, attendance: value } : student
      )
    );
  };

  const updateMarks = (id: number, value: number) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, marks: value } : student
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-8 animate-fadeIn">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 drop-shadow-sm">
        Teacher Dashboard
      </h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow-lg overflow-hidden">
          <thead className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
            <tr>
              <th className="py-3 px-6 text-left">Student Name</th>
              <th className="py-3 px-6 text-left">Attendance (%)</th>
              <th className="py-3 px-6 text-left">Marks</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-6">{student.name}</td>
                <td className="py-3 px-6">
                  <input
                    type="number"
                    value={student.attendance}
                    onChange={(e) =>
                      updateAttendance(student.id, Number(e.target.value))
                    }
                    className="w-20 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </td>
                <td className="py-3 px-6">
                  <input
                    type="number"
                    value={student.marks}
                    onChange={(e) =>
                      updateMarks(student.id, Number(e.target.value))
                    }
                    className="w-20 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          onClick={() => alert("Attendance & Marks Saved!")}
          className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Save Changes
        </button>
        <button
          onClick={() => alert("Logged out!")}
          className="bg-red-500 text-white px-6 py-2 rounded-lg shadow-lg hover:bg-red-600 hover:scale-105 transition-transform duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default TeacherDashboard;
