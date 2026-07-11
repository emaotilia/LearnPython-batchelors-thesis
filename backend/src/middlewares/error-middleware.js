import jsonwebtoken from 'jsonwebtoken';

import ConflictException from '../exceptions/conflict-exception.js';
import NotFoundException from '../exceptions/not-found-exception.js';
import ForbiddenException from '../exceptions/forbidden-exception.js';
import BadRequestException from '../exceptions/bad-request-exception.js';
import UnauthorizedException from '../exceptions/unauthorized-exception.js';
import UnprocessableEntityException from '../exceptions/unprocessable-entity-exception.js';

import { SEVERITY } from '../constants/severity-constants.js';

const { JsonWebTokenError } = jsonwebtoken;

const errorMiddleware = (err, _req, res, next) => {
    let statusCode = 500;
    let message = err.message;

    if (err instanceof BadRequestException) {
        statusCode = 400;
    }

    if (err instanceof JsonWebTokenError) {
        statusCode = 401;
        message = 'Token-ul nu este valid!';
    }

    if (err instanceof UnauthorizedException) {
        statusCode = 401;
    }

    if (err instanceof ForbiddenException) {
        statusCode = 403;
    }

    if (err instanceof NotFoundException) {
        statusCode = 404;
    }

    if (err instanceof ConflictException) {
        statusCode = 409;
    }

    if (err instanceof UnprocessableEntityException) {
        statusCode = 422;
    }

    console.log(`Error message: ${message}`);
    console.log(`Error stack: ${err.stack}`);
    console.log(`Error status code: ${statusCode}`);

    res.status(statusCode);

    res.json({
        message,
        severity: SEVERITY.error
    });

    next();
}

export default errorMiddleware;