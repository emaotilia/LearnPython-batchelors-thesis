import { Router } from "express";

import { statisticsService } from "../../services/index.js";

import StatisticsController from "../../controllers/api/statistics-controller.js";

const router = Router();

const statisticsController = new StatisticsController(statisticsService);

const { get } = statisticsController;

router.get('', get);

export default router;