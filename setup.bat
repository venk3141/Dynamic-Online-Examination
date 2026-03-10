@echo off
set PROJECT_DIR=C:\Users\venka\OneDrive\Desktop\fsad\dynamic-exam-system

echo Creating project in %PROJECT_DIR%
mkdir "%PROJECT_DIR%"
cd /d "%PROJECT_DIR%"

:: Backend Structure
mkdir backend
cd backend
mkdir src
cd src
mkdir config controllers middlewares models routes services utils
cd ..
echo {} > package.json
echo { "compilerOptions": { "target": "es2016", "module": "commonjs", "rootDir": "./src", "outDir": "./dist", "esModuleInterop": true, "forceConsistentCasingInFileNames": true, "strict": true, "skipLibCheck": true } } > tsconfig.json
echo PORT=5000 > .env
echo DATABASE_URL="postgresql://user:password@localhost:5432/exam_db?schema=public" >> .env
echo JWT_SECRET="your_super_secret_key" >> .env

:: Backend Files
echo import express from 'express'; > src\server.ts
echo import cors from 'cors'; >> src\server.ts
echo import dotenv from 'dotenv'; >> src\server.ts
echo dotenv.config(); >> src\server.ts
echo const app = express(); >> src\server.ts
echo app.use(cors()); >> src\server.ts
echo app.use(express.json()); >> src\server.ts
echo app.get('/', (req, res) =^> res.send('Dynamic Exam System API is running')); >> src\server.ts
echo const PORT = process.env.PORT ^|^| 5000; >> src\server.ts
echo app.listen(PORT, () =^> console.log(`Server running on port ${PORT}`)); >> src\server.ts

echo model User { > prisma\schema.prisma (simulating folder presence since prisma init failed)
mkdir prisma
echo generator client { > prisma\schema.prisma
echo   provider = "prisma-client-js" >> prisma\schema.prisma
echo } >> prisma\schema.prisma
echo datasource db { >> prisma\schema.prisma
echo   provider = "postgresql" >> prisma\schema.prisma
echo   url      = env("DATABASE_URL") >> prisma\schema.prisma
echo } >> prisma\schema.prisma
echo model User { >> prisma\schema.prisma
echo   id        Int      @id @default(autoincrement()) >> prisma\schema.prisma
echo   name      String >> prisma\schema.prisma
echo   email     String   @unique >> prisma\schema.prisma
echo   password  String >> prisma\schema.prisma
echo   role      Role     @default(STUDENT) >> prisma\schema.prisma
echo   createdAt DateTime @default(now()) >> prisma\schema.prisma
echo } >> prisma\schema.prisma
echo enum Role { ADMIN EXAMINER STUDENT } >> prisma\schema.prisma

cd ..

:: Frontend Structure
mkdir frontend
cd frontend
mkdir src public
cd src
mkdir assets components context hooks pages services utils
cd ..
echo {} > package.json
echo ^<html^>^<head^>^<title^>Exam System^</title^>^</head^>^<body^>^<div id="root"^>^</div^>^</body^>^</html^> > index.html

:: Frontend Files
echo import React from 'react'; > src\main.tsx
echo import ReactDOM from 'react-dom/client'; >> src\main.tsx
echo import App from './App'; >> src\main.tsx
echo import './index.css'; >> src\main.tsx
echo ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(^<React.StrictMode^>^<App /^>^</React.StrictMode^>^); >> src\main.tsx

echo import React from 'react'; > src\App.tsx
echo function App() { return (^<div className="min-h-screen bg-gray-100 flex items-center justify-center"^>^<h1 className="text-4xl font-bold text-blue-600"^>Dynamic Online Examination System^</h1^>^</div^>); } >> src\App.tsx
echo export default App; >> src\App.tsx

echo @tailwind base; > src\index.css
echo @tailwind components; >> src\index.css
echo @tailwind utilities; >> src\index.css

cd ..

echo Project scaffolding complete! Please install Node.js (https://nodejs.org/) and run 'npm install' inside the backend and frontend folders.
