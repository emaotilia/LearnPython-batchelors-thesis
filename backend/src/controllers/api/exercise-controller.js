import asyncHandler from 'express-async-handler';

class ExerciseController {
    constructor(exerciseService) {
        this.exerciseService = exerciseService;
    }

    getById = asyncHandler(async (req, res) => {
        const { id } = req.params;

        const exercise = await this.exerciseService.getById(id);

        res.json(exercise);
    })
}

export default ExerciseController;