import CodeController from "../../controllers/api/code-controller.js";

import { Router } from "express";

import {
    codeService,
    exerciseSubmissionService
} from "../../services/index.js";

const router = Router();

const courseController = new CodeController(
    codeService,
    exerciseSubmissionService
);

const {
    runCode,
    submitCode
} = courseController;

router.post('/run', runCode);
router.post('/submit', submitCode);

export default router;