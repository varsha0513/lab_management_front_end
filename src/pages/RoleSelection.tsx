import React from "react";
import { useNavigate } from "react-router-dom";

const RoleSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: "student" | "teacher") => {
    navigate(`/login/${role}`);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-green-100 animate-fadeIn">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800 drop-shadow-md transition-all duration-500">
        Select Your Role
      </h1>
      <div className="flex gap-6">
        <button
          onClick={() => handleRoleSelect("student")}
          className="px-8 py-4 bg-blue-500 text-white rounded-lg shadow-lg transform hover:scale-105 hover:bg-blue-600 transition-all duration-300 ease-out"
        >
          Student
        </button>
        <button
          onClick={() => handleRoleSelect("teacher")}
          className="px-8 py-4 bg-green-500 text-white rounded-lg shadow-lg transform hover:scale-105 hover:bg-green-600 transition-all duration-300 ease-out"
        >
          Teacher
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;
