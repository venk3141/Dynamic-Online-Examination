import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { ExamRoom } from './pages/ExamRoom';
import { Dashboard } from './pages/Dashboard';

// A simple manual router mock since react-router-dom isn't installed yet
const AppRouter = () => {
  const { isAuthenticated } = useAuth();
  const path = window.location.pathname;

  if (path === '/login') return <Login />;
  if (path === '/exam') return <ExamRoom />;
  if (path === '/dashboard') return isAuthenticated ? <Dashboard /> : <Login />;
  
  return <Home />;
};

function App() {
  return (
    <AuthProvider>
      <div className="bg-gray-100 min-h-screen text-gray-800">
        <nav className="bg-gray-800 text-white p-4">
          <ul className="flex gap-4">
            <li><a href="/" className="hover:text-blue-300">Home</a></li>
            <li><a href="/login" className="hover:text-blue-300">Login</a></li>
            <li><a href="/dashboard" className="hover:text-blue-300">Dashboard</a></li>
            <li><a href="/exam" className="hover:text-blue-300">Mock Exam Room</a></li>
          </ul>
        </nav>
        <AppRouter />
      </div>
    </AuthProvider>
  );
}

export default App;
