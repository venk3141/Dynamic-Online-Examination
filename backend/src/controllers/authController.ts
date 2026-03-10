import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
// Note: Normally we'd import Prisma Client here once initialized:
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    // Mock response since prisma isn't installed
    // const user = await prisma.user.create({ data: { name, email, password: hashedPassword, role } });
    
    res.status(201).json({ message: "Registration successful. Please run Prisma to sync database!" });
  } catch (error) {
    res.status(500).json({ error: "Registration failed" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    // Mock user DB fetch wrapper:
    // const user = await prisma.user.findUnique({ where: { email } });
    const user = { id: 1, email: "test@test.com", password: "mockhashedpassword", role: "STUDENT" }; // MOCK
    
    // if (!user) return res.status(404).json({ error: "User not found" });
    // const isMatch = await bcrypt.compare(password, user.password);
    // if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });
    
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.status(200).json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
};
