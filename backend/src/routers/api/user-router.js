import UserController from "../../controllers/api/user-controller.js";

import uploadMiddleware from "../../middlewares/upload-middleware.js";

import { Router } from "express";

import { userService } from "../../services/index.js";

const router = Router();

const userController = new UserController(userService);

const { updateById } = userController;

router.put('/:id', [uploadMiddleware.single('avatarFile')], updateById);

export default router;