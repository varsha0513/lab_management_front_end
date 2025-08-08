import React, { useState, useEffect } from "react";

interface StudentData {
  name: string;
  attendance: number;
  marks: number;
}

const StudentDashboard: React.FC = () => {
  // Mock student data
  const [student, setStudent] = useState<StudentData>({
    name: "Alice",
    attendance: 90,
    marks: 85,
  });

  // Simulate fetching data from backend
  useEffect(() => {
    // In real backend, you'd fetch this by logged-in student ID
    setStudent({
      name: "Alice",
      attendance: 90,
      marks: 85,
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8 animate-fadeIn">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 drop-shadow-sm">
        Student Dashboard
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          Welcome, {student.name} 🎓
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between p-4 bg-purple-100 rounded-lg shadow-sm">
            <span className="font-medium text-gray-700">Attendance</span>
            <span className="text-purple-700 font-bold">
              {student.attendance}%
            </span>
          </div>

          <div className="flex justify-between p-4 bg-pink-100 rounded-lg shadow-sm">
            <span className="font-medium text-gray-700">Marks</span>
            <span className="text-pink-700 font-bold">{student.marks}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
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

export default StudentDashboard;
