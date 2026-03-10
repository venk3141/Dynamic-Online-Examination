@echo off
set PROJECT_DIR=C:\Users\venka\OneDrive\Desktop\fsad\dynamic-exam-system\frontend\src

echo Creating complex React components in %PROJECT_DIR%
cd /d "%PROJECT_DIR%"

:: Create Components Dashboard
echo import React from 'react'; > components\Navbar.tsx
echo export const Navbar = () =^> { return (^<nav className="bg-blue-600 p-4 text-white flex justify-between"^>^<div className="font-bold text-xl"^>ExamPortal^</div^>^<div className="flex gap-4"^>^<button^>Login^</button^>^<button^>Register^</button^>^</div^>^</nav^>); }; >> components\Navbar.tsx

:: Create Pages
echo import React from 'react'; > pages\Home.tsx
echo import { Navbar } from '../components/Navbar'; >> pages\Home.tsx
echo export const Home = () =^> { return (^<div^>^<Navbar /^>^<main className="p-8 text-center"^>^<h1 className="text-3xl font-bold mb-4"^>Welcome to the Dynamic Online Exam System^</h1^>^<p className="text-gray-600"^>Secure, fast, and reliable testing platform.^</p^>^</main^>^</div^>); }; >> pages\Home.tsx

echo import React, { useState } from 'react'; > pages\Login.tsx
echo export const Login = () =^> { const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); return (^<div className="min-h-screen flex items-center justify-center bg-gray-50"^>^<form className="bg-white p-8 rounded shadow-md w-96"^>^<h2 className="text-2xl font-bold mb-4"^>Login^</h2^>^<input type="email" placeholder="Email" className="w-full border p-2 mb-4 rounded" value={email} onChange={(e)=^>setEmail(e.target.value)} /^>^<input type="password" placeholder="Password" className="w-full border p-2 mb-4 rounded" value={password} onChange={(e)=^>setPassword(e.target.value)} /^>^<button className="w-full bg-blue-600 text-white p-2 rounded"^>Sign In^</button^>^</form^>^</div^>); }; >> pages\Login.tsx

echo import React, { useState, useEffect } from 'react'; > pages\ExamRoom.tsx
echo export const ExamRoom = () =^> { const [timeLeft, setTimeLeft] = useState(3600); useEffect(() =^> { const timer = setInterval(() =^> setTimeLeft((prev) =^> prev - 1), 1000); return () =^> clearInterval(timer); }, []); return (^<div className="p-8"^>^<div className="flex justify-between items-center mb-8 border-b pb-4"^>^<h2 className="text-2xl font-bold"^>Mathematics Quiz 101^</h2^>^<div className="text-xl font-mono bg-red-100 text-red-600 px-4 py-2 rounded"^>Time Left: {Math.floor(timeLeft / 60)}:{timeLeft %% 60 ^< 10 ? '0' : ''}{timeLeft %% 60}^</div^>^</div^>^<div className="bg-white p-6 rounded shadow"^>^<h3 className="text-lg font-medium mb-4"^>1. What is the derivative of x^<sup^>2^</sup^>?^</h3^>^<div className="flex flex-col gap-3"^>^<label className="flex items-center gap-2"^>^<input type="radio" name="q1" /^> 2x^</label^>^<label className="flex items-center gap-2"^>^<input type="radio" name="q1" /^> x^</label^>^<label className="flex items-center gap-2"^>^<input type="radio" name="q1" /^> ^<sup^>x^</sup^>2^</label^>^<label className="flex items-center gap-2"^>^<input type="radio" name="q1" /^> 0^</label^>^</div^>^</div^>^<div className="mt-8 flex justify-end"^>^<button className="bg-blue-600 text-white px-6 py-2 rounded"^>Submit Exam^</button^>^</div^>^</div^>); }; >> pages\ExamRoom.tsx

:: Update App.tsx with Routing outline
echo import React from 'react'; > App.tsx
echo import { Home } from './pages/Home'; >> App.tsx
echo import { Login } from './pages/Login'; >> App.tsx
echo import { ExamRoom } from './pages/ExamRoom'; >> App.tsx
echo function App() { return (^<div className="bg-gray-100 min-h-screen text-gray-800"^>^<Home /^> ^<Login /^> ^<ExamRoom /^>^</div^>); } >> App.tsx
echo export default App; >> App.tsx

echo Frontend pages scaffolding complete!
