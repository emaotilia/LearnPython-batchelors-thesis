import LaboratoryExerciseController from "../../controllers/api/laboratory-exercise-controller.js";

import { Router } from "express";

import { laboratoryExerciseService } from "../../services/index.js";

const router = Router();

const laboratoryExerciseController = new LaboratoryExerciseController(
    laboratoryExerciseService
);

const {
    get
} = laboratoryExerciseController;

router.get('', get);

export default router;