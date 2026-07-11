import { sortByKeys } from "../utils/object.js";

class LaboratoryExerciseService {
    constructor(laboratoryExerciseRepository, exerciseSubmissionRepository) {
        this.laboratoryExerciseRepository = laboratoryExerciseRepository;
        this.exerciseSubmissionRepository = exerciseSubmissionRepository;
    }

    async create(data) {
        return this.laboratoryExerciseRepository.create(data);
    }

    async get(studentId, difficulties) {
        const laboratoryExercisesArray = await this.laboratoryExerciseRepository.getByDifficulties(difficulties);

        const laboratoryExercisesGrouped = {};

        for (const laboratoryExercise of laboratoryExercisesArray) {
            const { laboratory, exercise } = laboratoryExercise;

            if (!laboratoryExercisesGrouped[laboratory.name]) {
                laboratoryExercisesGrouped[laboratory.name] = [];
            }

            const isSolved = await this.exerciseSubmissionRepository.hasStudentSolvedExercise(studentId, laboratoryExercise.exerciseId);

            laboratoryExercisesGrouped[laboratory.name].push({
                id: exercise.id,
                name: exercise.name,
                difficulty: exercise.difficulty.name,
                isSolved
            });
        }

        return sortByKeys(await laboratoryExercisesGrouped);
    }

    async deleteAll() {
        return this.laboratoryExerciseRepository.deleteAll();
    }
}

export default LaboratoryExerciseService;
