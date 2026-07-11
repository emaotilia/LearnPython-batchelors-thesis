import { formatDate } from "../utils/date.js";
import { removeDuplicatesByFields } from "../utils/array.js";

class StatisticsService {
    constructor(exerciseSubmissionRepository) {
        this.exerciseSubmissionRepository = exerciseSubmissionRepository;
    }

    async get(studentId, isCorrect, section) {
        const exercisesSubmissions = await this.exerciseSubmissionRepository.get(studentId, isCorrect, section);

        const distinctExercisesSubmissions = removeDuplicatesByFields(exercisesSubmissions, ["date", "studentId", "exerciseId"]);

        const formattedExercisesSubmissions = distinctExercisesSubmissions.map((exerciseSubmission) => {
            const { date, exercise } = exerciseSubmission;

            return {
                date: date,
                difficulty: exercise.difficulty.name
            }
        });

        const sortedFormatGroupExercisesSubmissions = formattedExercisesSubmissions.sort((a, b) => {
            return a.date - b.date;
        });

        const groupExercisesSubmissions = sortedFormatGroupExercisesSubmissions.reduce((acc, exerciseSubmission) => {
            const { date, difficulty } = exerciseSubmission;

            const formattedDate = formatDate(date);

            if (!acc[formattedDate]) {
                acc[formattedDate] = [];
            }

            acc[formattedDate].push(difficulty);

            return acc;
        }, {});

        const formattedGroupExercisesSubmissions = Object.entries(groupExercisesSubmissions).map(([date, difficulties]) => {
            const numberOfEasy = difficulties.filter((difficulty) => difficulty === "Usor").length;
            const numberOfMedium = difficulties.filter((difficulty) => difficulty === "Mediu").length;
            const numberOfHard = difficulties.filter((difficulty) => difficulty === "Dificil").length;
            const numberOfVeryHard = difficulties.filter((difficulty) => difficulty === "Foarte dificil").length;

            return {
                date,
                easy: numberOfEasy,
                medium: numberOfMedium,
                hard: numberOfHard,
                veryHard: numberOfVeryHard
            }
        });

        return formattedGroupExercisesSubmissions;
    }
}

export default StatisticsService;