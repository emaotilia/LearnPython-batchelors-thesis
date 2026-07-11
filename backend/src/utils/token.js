import jwt from "jsonwebtoken"

export const generateActivateToken = (email) => {
    console.log(process.env.JWT_ACTIVATE_TOKEN_SECRET)
    return jwt.sign({ email }, process.env.JWT_ACTIVATE_TOKEN_SECRET, {
        expiresIn: '1d',
    })
}

export const generateAuthToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_AUTH_TOKEN_SECRET, {
        expiresIn: '7d',
    })
}

export const generateChangeEmailToken = (changeEmailId) => {
    return jwt.sign({ changeEmailId }, process.env.JWT_CHANGE_EMAIL_TOKEN_SECRET, {
        expiresIn: '1d',
    })
}

export const generateChangePasswordToken = (changePasswordId) => {
    return jwt.sign({ changePasswordId }, process.env.JWT_CHANGE_PASSWORD_TOKEN_SECRET, {
        expiresIn: '1d',
    })
}

export const verifyActivateToken = (token) => {
    jwt.verify(token, process.env.JWT_ACTIVATE_TOKEN_SECRET);
}

export const verifyChangeEmailToken = (token) => {
    return jwt.verify(token, process.env.JWT_CHANGE_EMAIL_TOKEN_SECRET);
}

export const verifyChangePasswordToken = (token) => {
    return jwt.verify(token, process.env.JWT_CHANGE_PASSWORD_TOKEN_SECRET);
}