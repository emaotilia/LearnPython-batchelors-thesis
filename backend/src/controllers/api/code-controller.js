import asyncHandler from 'express-async-handler';

import UnprocessableEntityException from '../../exceptions/unprocessable-entity-exception.js';

class CodeController {
    constructor(
        codeService,
        exerciseSubmissionService
    ) {
        this.codeService = codeService;
        this.exerciseSubmissionService = exerciseSubmissionService;
    }

    runCode = asyncHandler(async (req, res) => {
        const { exerciseId, code } = req.body

        if (!exerciseId) {
            throw new UnprocessableEntityException('Campul exerciseId lipseste din corpul cererii!')
        }

        if (!code) {
            throw new UnprocessableEntityException('Campul code lipseste din corpul cererii!')
        }

        const result = await this.codeService.runCode(exerciseId, code);

        res.json({
            message: `Rezultatul rularii este: ${result}`,
            severity: 'success'
        })
    })

    submitCode = asyncHandler(async (req, res) => {
        const { exerciseId, userId, code } = req.body

        if (!exerciseId) {
            throw new UnprocessableEntityException('Campul id lipseste din corpul cererii!')
        }

        if (!code) {
            throw new UnprocessableEntityException('Campul code lipseste din corpul cererii!')
        }

        const result = await this.codeService.submitCode(exerciseId, code);

        await this.exerciseSubmissionService.create({
            exerciseId,
            studentId: userId,
            isCorrect: result.isCorrect
        })

        if (result.isCorrect) {
            res.json({
                result,
                message: 'Exercitiul introdus este corect!',
                severity: 'success'
            })
        } else {
            res.json({
                result,
                message: 'Exercitiul introdus nu este corect!',
                severity: 'error'
            })
        }
    })
}

export default CodeController;