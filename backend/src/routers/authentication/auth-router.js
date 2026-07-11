
import AuthenticationController from '../../controllers/authentication/auth-controller.js';

import { Router } from 'express';

import {
    userService,
    roleService,
    studentService,
    pendingUserService,
    changeEmailService,
    changePasswordService,
} from '../../services/index.js';

const router = Router();

const authenticationController = new AuthenticationController(
    roleService,
    userService,
    studentService,
    changeEmailService,
    pendingUserService,
    changePasswordService
);

const {
    login,
    logout,
    register,
    activate,
    changeEmail,
    forgotPassword,
    changePassword,
    confirmChangeEmail,
    confirmChangePassword
} = authenticationController;

router.post('/login', login);
router.post('/register', register);
router.post('/activate', activate);
router.post('/change-email', changeEmail);
router.post('/forgot-password', forgotPassword);
router.post('/change-password', changePassword);
router.post('/confirm-change-email', confirmChangeEmail);
router.post('/confirm-change-password', confirmChangePassword);
router.get('/logout', logout);

export default router;