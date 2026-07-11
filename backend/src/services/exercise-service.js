class ExerciseService {
    constructor(exerciseRepository) {
        this.exerciseRepository = exerciseRepository
    }

    async getAll() {
        return this.exerciseRepository.getAll()
    }

    async getById(id) {
        const exercise = await this.exerciseRepository.getById(id);

        return {
            id: exercise.id,
            name: exercise.name,
            input: exercise.input,
            output: exercise.output,
            category: exercise.category.name,
            description: exercise.description,
            hints: exercise.hints.map(({ id, text }) => ({ id, text })),
            tests: exercise.tests.map(({ id, input, output }) => ({ id, input, output }))
        }
    }

    async getFirst(data) {
        return this.exerciseRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.exerciseRepository.getOrCreate(data)
    }

    async create(data) {
        return this.exerciseRepository.create(data)
    }

    async updateById(id, data) {
        return this.exerciseRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.exerciseRepository.deleteById(id)
    }

    async deleteAll() {
        return this.exerciseRepository.deleteAll()
    }
}

export default ExerciseService;