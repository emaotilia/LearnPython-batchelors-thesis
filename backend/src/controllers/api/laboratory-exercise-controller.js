import asyncHandler from 'express-async-handler';

class LaboratoryExerciseController {
    constructor(laboratoryExerciseService) {
        this.laboratoryExerciseService = laboratoryExerciseService;
    }

    get = asyncHandler(async (req, res) => {
        let { studentId, difficulties } = req.query;

        difficulties = difficulties || 'usor,mediu,dificil,foarte dificil';

        difficulties = difficulties.split(',').map(
            (difficulty) => difficulty.trim().charAt(0).toUpperCase() + difficulty.trim().slice(1).toLowerCase()
        );

        const laboratoryExercises = await this.laboratoryExerciseService.get(studentId, difficulties);

        res.json(laboratoryExercises);
    })
}

export default LaboratoryExerciseController;