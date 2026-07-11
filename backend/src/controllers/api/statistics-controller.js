
import asyncHandler from 'express-async-handler';

import UnprocessableEntityException from '../../exceptions/unprocessable-entity-exception.js';

class StatisticsController {
    constructor(statisticsService) {
        this.statisticsService = statisticsService;
    }

    get = asyncHandler(async (req, res) => {
        let { studentId, isCorrect, section } = req.query;

        isCorrect = isCorrect === 'true';
        section = section || 'Laboratoare';

        if (!studentId) {
            throw new UnprocessableEntityException('Campul studentId lipseste din lista de parametrii!')
        }

        const statistics = await this.statisticsService.get(studentId, isCorrect, section);

        res.json(statistics);
    })
}

export default StatisticsController;