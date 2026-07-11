import asyncHandler from 'express-async-handler';

class TrainingExerciseController {
    constructor(trainingExerciseService) {
        this.trainingExerciseService = trainingExerciseService;
    }

    get = asyncHandler(async (req, res) => {
        let { studentId, groupBy, difficulties } = req.query;

        groupBy = groupBy || 'dificultate';
        difficulties = difficulties || 'usor,mediu,dificil,foarte dificil';

        difficulties = difficulties.split(',').map(
            (difficulty) => difficulty.trim().charAt(0).toUpperCase() + difficulty.trim().slice(1).toLowerCase()
        );

        const trainingExercises = await this.trainingExerciseService.get(studentId, groupBy, difficulties);

        res.json(trainingExercises);
    })
}

export default TrainingExerciseController;