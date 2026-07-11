class TrainingExerciseService {
    constructor(trainingExerciseRepository, exerciseSubmissionRepository) {
        this.trainingExerciseRepository = trainingExerciseRepository
        this.exerciseSubmissionRepository = exerciseSubmissionRepository
    }

    async create(data) {
        return this.trainingExerciseRepository.create(data)
    }

    async groupByDifficulty(studentId, trainingExercises) {
        const results = await Promise.all(trainingExercises.map(async trainingExercise => {
            const { exercise } = trainingExercise;
            const isSolved = await this.exerciseSubmissionRepository.hasStudentSolvedExercise(studentId, trainingExercise.exerciseId);
            
            return {
                key: exercise.difficulty.name,
                value: {
                    id: exercise.id,
                    name: exercise.name,
                    difficulty: exercise.difficulty.name,
                    isSolved
                }
            };
        }));
    
        return results.reduce((accumulator, { key, value }) => {
            if (!accumulator[key]) {
                accumulator[key] = [];
            }
            accumulator[key].push(value);
            return accumulator;
        }, {});
    }

    async groupByCategory(studentId, trainingExercises) {
        const results = await Promise.all(trainingExercises.map(async trainingExercise => {
            const { exercise } = trainingExercise;
            const isSolved = await this.exerciseSubmissionRepository.hasStudentSolvedExercise(studentId, trainingExercise.exerciseId);
    
            return {
                key: exercise.category.name,
                value: {
                    id: exercise.id,
                    name: exercise.name,
                    difficulty: exercise.difficulty.name,
                    isSolved
                }
            };
        }));
    
        return results.reduce((accumulator, { key, value }) => {
            if (!accumulator[key]) {
                accumulator[key] = [];
            }
            accumulator[key].push(value);
            return accumulator;
        }, {});
    }
    
    async groupByRandom(studentId, trainingExercises) {
        const trainingExercisesGrouped = {
            'Group A': [],
            'Group B': [],
            'Group C': [],
            'Group D': []
        };
        
        const letters = ['A', 'B', 'C', 'D'];
        const results = await Promise.all(trainingExercises.map(async (trainingExercise, index) => {
            const { exercise } = trainingExercise;
            const group = letters[index % 4];
            const isSolved = await this.exerciseSubmissionRepository.hasStudentSolvedExercise(studentId, trainingExercise.exerciseId);
            
            return {
                group,
                value: {
                    id: exercise.id,
                    name: exercise.name,
                    difficulty: exercise.difficulty.name,
                    isSolved
                }
            };
        }));
    
        results.forEach(({ group, value }) => {
            trainingExercisesGrouped[`Group ${group}`].push(value);
        });
    
        return trainingExercisesGrouped;
    }

    async get(studentId, groupBy, difficulties) {
        const trainingExercises = await this.trainingExerciseRepository.getByDifficulties(difficulties);

        switch (groupBy) {
            case 'dificultate':
                return this.groupByDifficulty(studentId, trainingExercises);
            case 'categorie':
                return this.groupByCategory(studentId, trainingExercises);
            case 'aleator':
                return this.groupByRandom(studentId, trainingExercises);
            default:
                return this.groupByDifficulty(studentId, trainingExercises);
        }
    }

    async deleteAll() {
        return this.trainingExerciseRepository.deleteAll()
    }
}

export default TrainingExerciseService;