import GeneratorController from '../../controllers/generators/generators.js';

import { Router } from 'express';

import {
    roleService,
    userService,
    hintService,
    testService,
    courseService,
    sectionService,
    categoryService,
    exerciseService,
    difficultyService,
    laboratoryService,
    administratorService,
    trainingExerciseService,
    laboratoryExerciseService
} from '../../services/index.js';

const router = Router();

const generatorController = new GeneratorController(
    roleService,
    userService,
    hintService,
    testService,
    courseService,
    sectionService,
    categoryService,
    exerciseService,
    difficultyService,
    laboratoryService,
    administratorService,
    trainingExerciseService,
    laboratoryExerciseService
);

const {
    generateCourses,
    generateExercises,
    generateAdministrators
} = generatorController;

router.get('/courses', generateCourses);
router.get('/exercises', generateExercises);
router.get('/administrators', generateAdministrators);

export default router;