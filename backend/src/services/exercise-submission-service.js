class ExerciseSubmissionService {
    constructor(exerciseSubmissionRepository) {
        this.exerciseSubmissionRepository = exerciseSubmissionRepository;
    }

    async getAll() {
        return this.exerciseSubmissionRepository.getAll();
    }

    async getById(id) {
        return this.exerciseSubmissionRepository.getById(id);
    }

    async getFirst(data) {
        return this.exerciseSubmissionRepository.getFirst(data);
    }

    async getOrCreate(data) {
        return this.exerciseSubmissionRepository.getOrCreate(data);
    }

    async create(data) {
        return this.exerciseSubmissionRepository.create(data);
    }

    async updateById(id, data) {
        return this.exerciseSubmissionRepository.updateById(id, data);
    }

    async deleteById(id) {
        return this.exerciseSubmissionRepository.deleteById(id);
    }

    async deleteAll() {
        return this.exerciseSubmissionRepository.deleteAll();
    }
}

export default ExerciseSubmissionService;