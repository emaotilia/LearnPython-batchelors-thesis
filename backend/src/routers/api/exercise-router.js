import ExerciseController from "../../controllers/api/exercise-controller.js";

import { Router } from "express";

import { exerciseService } from "../../services/index.js";

const router = Router();

const exerciseController = new ExerciseController(
    exerciseService
);

const {
    getById
} = exerciseController;

router.get('/:id', getById);

export default router;