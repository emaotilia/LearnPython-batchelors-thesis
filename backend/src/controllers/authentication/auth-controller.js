import asyncHandler from "express-async-handler";

import ConflictException from "../../exceptions/conflict-exception.js";
import NotFoundException from "../../exceptions/not-found-exception.js";
import ForbiddenException from "../../exceptions/forbidden-exception.js";
import UnauthorizedAccessException from "../../exceptions/unauthorized-exception.js";
import UnprocessableEntityException from "../../exceptions/unprocessable-entity-exception.js";

import { getCookieExpireDate } from "../../utils/date.js";

import {
    sendActivationEmail,
    sendForgotPasswordEmail
} from "../../utils/email.js";

import {
    comparePasswords,
    generatePasswordHash,
    generateRandomPassword
} from "../../utils/password.js";

import {
    generateAuthToken,
    verifyActivateToken,
    generateActivateToken,
    verifyChangeEmailToken,
    generateChangeEmailToken,
    verifyChangePasswordToken,
    generateChangePasswordToken
} from "../../utils/token.js";

class AuthenticationController {
    constructor(
        roleService,
        userService,
        studentService,
        changeEmailService,
        pendingUserService,
        changePasswordService
    ) {
        this.roleService = roleService;
        this.userService = userService;
        this.studentService = studentService;
        this.changeEmailService = changeEmailService;
        this.pendingUserService = pendingUserService;
        this.changePasswordService = changePasswordService;
    }

    register = asyncHandler(async (req, res) => {
        const { firstName, lastName, email, password } = req.body;

        console.log(req.body);

        if (!firstName) {
            throw new UnprocessableEntityException('Campul firstName lipseste din corpul cererii!');
        }

        if (!lastName) {
            throw new UnprocessableEntityException('Campul lastName lipseste din corpul cererii!');
        }

        if (!email) {
            throw new UnprocessableEntityException('Campul email lipseste din corpul cererii!');
        }

        if (!password) {
            throw new UnprocessableEntityException('Campul password lipseste din corpul cererii!');
        }

        const user = await this.userService.getFirst({ email });

        if (user) {
            throw new ConflictException('Email-ul este deja folosit de alt utilizator!');
        }

        const pendingUser = await this.pendingUserService.getFirst({ email });

        if (pendingUser) {
            throw new ForbiddenException('Email-ul nu este activat!');
        }

        const token = generateActivateToken(email);

        sendActivationEmail(email, token);

        const hashedPassword = await generatePasswordHash(password);

        const studentRole = await this.roleService.getOrCreate({ name: 'Student' });

        this.pendingUserService.create({
            firstName,
            lastName,
            email,
            token,
            password: hashedPassword,
            roleId: studentRole.id
        })

        res.json({ message: 'Te-ai inregistrat cu succes, intra pe email sa activezi contul!', severity: 'info' });
    })

    activate = asyncHandler(async (req, res) => {
        const { token } = req.body;

        if (!token) {
            throw new UnprocessableEntityException('Campul token lipseste din corpul cererii!');
        }

        const pendingUser = await this.pendingUserService.getFirst({ token });

        if (!pendingUser) {
            throw new UnauthorizedAccessException('Token-ul nu este valid!');
        }

        verifyActivateToken(token);

        const { firstName, lastName, email, password, roleId } = pendingUser;

        const newUser = await this.userService.create({ firstName, lastName, email, password, roleId });

        await this.studentService.create({ id: newUser.id });

        await this.pendingUserService.deleteById(pendingUser.id);

        res.json({ message: 'Contul a fost activat, acum te poti conecta!', severity: 'success' })
    })

    login = asyncHandler(async (req, res) => {
        const { email, password } = req.body

        if (!email) {
            throw new UnprocessableEntityException('Campul email lipseste din corpul cererii!');
        }

        if (!password) {
            throw new UnprocessableEntityException('Campul password lipseste din corpul cererii!');
        }

        const pendingUser = await this.pendingUserService.getFirst({ email });

        if (pendingUser) {
            throw new ForbiddenException('Email-ul nu este activat!');
        }

        const user = await this.userService.getFirst({ email });

        if (!user) {
            throw new NotFoundException('Nu exista niciun utilizator cu acest email!');
        }

        if (!await comparePasswords(password, user.password)) {
            throw new UnauthorizedAccessException('Parola incorecta');
        }

        const student = await this.studentService.getById(user.id);

        if (!student) {
            throw new Error('TO BE IMPLEMENTED PROFESSOR / ADMIN!');
        }

        if (student) {
            const token = generateAuthToken(user.id);

            res.cookie("accessToken", JSON.stringify(token), {
                secure: true,
                httpOnly: true,
                expires: getCookieExpireDate({ months: 1 }),
            });

            res.json({
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    avatarUri: user.avatarUri
                },
                message: 'Te-ai autentificat cu success!',
                severity: 'success'
            })
        }
    })

    forgotPassword = asyncHandler(async (req, res) => {
        const { email } = req.body;

        if (!email) {
            throw new UnprocessableEntityException('Campul email lipseste din corpul cererii!');
        }

        const user = await this.userService.getFirst({ email });

        if (!user) {
            throw new NotFoundException(`Nu exista niciun utilizator cu email-ul ${email}!`);
        }

        const randomPassword = generateRandomPassword();

        sendForgotPasswordEmail(email, randomPassword);

        console.log(randomPassword);

        const hashedPassword = await generatePasswordHash(randomPassword);

        await this.userService.updateById(user.id, { password: hashedPassword });

        res.json({ message: 'Un email a fost trimis continand noua parola', severity: 'info' })
    })

    changeEmail = asyncHandler(async (req, res) => {
        const { userId, newEmail } = req.body;

        if (!userId) {
            throw new UnprocessableEntityException('Campul userId lipseste din corpul cererii!');
        }

        if (!newEmail) {
            throw new UnprocessableEntityException('Campul newEmail lipseste din corpul cererii!');
        }

        const user = await this.userService.getById(userId);

        if (!user) {
            throw new NotFoundException(`Nu exista niciun utilizator cu ID-ul ${userId}!`);
        }

        const newChangeEmail = await this.changeEmailService.create({ userId: user.id, oldEmail: user.email, newEmail })

        const token = generateChangeEmailToken(newChangeEmail.id);

        console.log(`http://localhost:5173/app/confirmare-schimbare-email?token=${token}`);

        res.json({ message: 'Un email a fost trimis continand link-ul de confirmare!', severity: 'info' });
    })

    changePassword = asyncHandler(async (req, res) => {
        const { userId, oldPassword, newPassword } = req.body;

        if (!userId) {
            throw new UnprocessableEntityException('Campul userId lipseste din corpul cererii!');
        }

        if (!oldPassword) {
            throw new UnprocessableEntityException('Campul oldPassword lipseste din corpul cererii!');
        }

        if (!newPassword) {
            throw new UnprocessableEntityException('Campul newPassword lipseste din corpul cererii!');
        }

        const user = await this.userService.getById(userId);

        if (!user) {
            throw new NotFoundException(`Nu exista niciun utilizator cu ID-ul ${userId}!`);
        }

        if (!await comparePasswords(oldPassword, user.password)) {
            throw new UnauthorizedAccessException('Parola incorecta');
        }

        const hashedNewPassword = await generatePasswordHash(newPassword);

        const newChangePassword = await this.changePasswordService.create({ userId: user.id, oldPassword: user.password, newPassword: hashedNewPassword });

        const token = generateChangePasswordToken(newChangePassword.id);

        console.log(`http://localhost:5173/app/confirmare-schimbare-parola?token=${token}`)

        res.json({ message: 'Un email a fost trimis continand link-ul de confirmare!', severity: 'info' })
    })

    confirmChangeEmail = asyncHandler(async (req, res) => {
        const { token } = req.body;

        if (!token) {
            throw new UnprocessableEntityException('Campul token lipseste din corpul cererii!');
        }

        const { changeEmailId } = verifyChangeEmailToken(token);

        const changeEmail = await this.changeEmailService.getById(changeEmailId);

        if (!changeEmail) {
            throw new NotFoundException('Nu exista nicio cerere de schimbare de email cu acest ID!');
        }

        const user = await this.userService.getById(changeEmail.userId);

        if (!user) {
            throw new NotFoundException('Nu exista niciun utilizator cu acest ID!');
        }

        await this.userService.updateById(user.id, { email: changeEmail.newEmail });

        res.json({ message: 'Email-ul a fost actualizat cu succes!', severity: 'success', newEmail: changeEmail.newEmail })
    })

    confirmChangePassword = asyncHandler(async (req, res) => {
        const { token } = req.body;

        if (!token) {
            throw new UnprocessableEntityException('Campul token lipseste din corpul cererii!');
        }

        const { changePasswordId } = verifyChangePasswordToken(token);

        const changePassword = await this.changePasswordService.getById(changePasswordId);

        if (!changePassword) {
            throw new NotFoundException('Nu exista nicio cerere de schimbare de parola cu acest ID!');
        }

        const user = await this.userService.getById(changePassword.userId);

        if (!user) {
            throw new NotFoundException('Nu exista niciun utilizator cu acest ID!');
        }

        this.userService.updateById(user.id, { password: changePassword.newPassword });

        res.json({ message: 'Parola a fost actualizata cu succes!', severity: 'success' })
    })

    logout = asyncHandler(async (_req, res) => {
        res.clearCookie('accessToken');
        res.json({ message: 'Ai iesit din aplicatie!', severity: 'success' });
    })
}

export default AuthenticationController;