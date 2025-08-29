// student.controller.ts
import { Request, Response } from 'express';
import { studentService } from './student.service';

const createStudent = async (req: Request, res: Response) => {
  try {
    const { student } = req.body;
    const response = await studentService.createStudentIntoDB(student);

    return res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: response,
    });
  } catch (error) {
    console.log(error);
  }
};

const getStudents = async (req: Request, res: Response) => {
  try {
    const response = await studentService.getStudentsFromDB();
    return res.status(200).json({
      success: true,
      message: 'Student find successfully',
      data: response,
    });
  } catch (error) {
    console.log(error);
  }
};

export const studentController = {
  createStudent,
  getStudents,
};
