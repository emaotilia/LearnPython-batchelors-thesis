import TrainingExerciseController from "../../controllers/api/training-exercise-controller.js";

import { Router } from "express";

import { trainingExerciseService } from "../../services/index.js";

const router = Router();

const trainingExerciseController = new TrainingExerciseController(
    trainingExerciseService
);

const {
    get
} = trainingExerciseController;

router.get('', get);

export default router;