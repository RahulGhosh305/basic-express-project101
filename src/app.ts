import express, { Application, Request, Response } from 'express';
import { studentRouter } from './app/modular/student/student.route';
import cors from 'cors';

const app: Application = express();

//Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// Application routes

app.use('/api/v1/students', studentRouter);

app.get('/', (req: Request, res: Response) => {
  res.send('Server is running.....Good Work Wow!!!');
});

export default app;
