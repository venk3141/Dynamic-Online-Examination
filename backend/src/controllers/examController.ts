import { Request, Response } from 'express';
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();
import { AuthRequest } from '../middlewares/authMiddleware';

export const createExam = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, duration, passingMarks, questions } = req.body;
    const creatorId = req.user?.id;

    if (!creatorId) return res.status(401).json({ error: "Unauthorized" });

    // Mock response simulating Prisma creation
    /*
    const exam = await prisma.exam.create({
      data: {
        title, description, duration, passingMarks, creatorId,
        questions: {
          create: questions
        }
      }
    });
    */
    res.status(201).json({ message: "Exam created successfully (MOCK)", data: { title, duration } });
  } catch (error) {
    res.status(500).json({ error: "Failed to create exam" });
  }
};

export const getExams = async (req: Request, res: Response) => {
  try {
    // const exams = await prisma.exam.findMany({ include: { _count: { select: { questions: true } } } });
    const mockExams = [{ id: 1, title: "Math 101", duration: 60, passingMarks: 40 }];
    res.status(200).json(mockExams);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch exams" });
  }
};

export const submitAttempt = async (req: AuthRequest, res: Response) => {
  try {
    const { examId, answers } = req.body;
    const studentId = req.user?.id;

    if (!studentId) return res.status(401).json({ error: "Unauthorized" });

    // Logic: calculate score based on answers, save Attempt, save Answer rows.
    let score = 0; // mocked
    
    res.status(200).json({ message: "Exam submitted", score });
  } catch (error) {
    res.status(500).json({ error: "Failed to submit exam" });
  }
};
