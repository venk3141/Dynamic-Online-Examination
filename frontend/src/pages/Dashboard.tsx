import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export const Dashboard = () => {
  const { user, logout } = useAuth();
  const [exams, setExams] = useState<any[]>([]);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await api.get('/exams');
        setExams(res.data);
      } catch (err) {
        console.error("Failed to fetch exams", err);
      }
    };
    fetchExams();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white shadow rounded p-6">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-600">Welcome, {user?.email}</p>
          </div>
          <div className="flex gap-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              Role: {user?.role}
            </span>
            <button onClick={logout} className="text-red-600 hover:text-red-800 font-medium">
              Logout
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Available Exams</h2>
          {exams.length === 0 ? (
            <p className="text-gray-500">No exams available right now.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {exams.map((exam) => (
                <div key={exam.id} className="border p-4 rounded hover:shadow-md transition">
                  <h3 className="text-lg font-bold text-blue-700">{exam.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">Duration: {exam.duration} mins | Passing: {exam.passingMarks}%</p>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm w-full">
                    Start Exam
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
