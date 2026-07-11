import CourseController from "../../controllers/api/course-controller.js";

import { Router } from "express";

import { courseService } from "../../services/index.js";

const router = Router();

const courseController = new CourseController(
    courseService
);

const {
    getAll
} = courseController;

router.get('', getAll);

export default router;