import cors from "cors";
import path from "path";
import express from "express";
import cookieParser from "cookie-parser";
import authMiddleware from "./middlewares/auth-middleware.js";
import errorMiddleware from "./middlewares/error-middleware.js";

import codeRouter from "./routers/api/code-router.js";
import userRouter from "./routers/api/user-router.js";
import courseRouter from "./routers/api/course-router.js";
import exerciseRouter from "./routers/api/exercise-router.js";
import statisticsRouter from "./routers/api/statistics-router.js";
import trainingExerciseRouter from "./routers/api/training-exercise-router.js";
import laboratoryExerciseRouter from "./routers/api/laboratory-exercise-router.js";

import generatorsRouter from "./routers/generators/generator-router.js";

import authenticationRouter from "./routers/authentication/auth-router.js";

import { fileURLToPath } from 'url';

import { notFoundRoute } from "./routers/not-found/not-found-routes.js";

const app = express();
const port = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use('/static', express.static(path.join(__dirname, 'public')));

app.use(authMiddleware);

app.use('/api/code', codeRouter);
app.use('/api/users', userRouter);
app.use('/api/courses', courseRouter);
app.use('/api/exercises', exerciseRouter);
app.use('/api/statistics', statisticsRouter);
app.use('/api/training-exercises', trainingExerciseRouter);
app.use('/api/laboratory-exercises', laboratoryExerciseRouter);

app.use('/auth', authenticationRouter);

app.use('/generate', generatorsRouter);

app.use(notFoundRoute);

app.use(errorMiddleware);

app.listen(port, () => console.log(`Server is running on port: ${port}`));