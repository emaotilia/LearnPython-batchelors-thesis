class DifficultyService {
    constructor(difficultyRepository) {
        this.difficultyRepository = difficultyRepository
    }

    async getAll() {
        return this.difficultyRepository.getAll()
    }

    async getById(id) {
        return this.difficultyRepository.getById(id)
    }

    async getFirst(data) {
        return this.difficultyRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.difficultyRepository.getOrCreate(data)
    }

    async create(data) {
        return this.difficultyRepository.create(data)
    }

    async updateById(id, data) {
        return this.difficultyRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.difficultyRepository.deleteById(id)
    }

    async deleteAll() {
        return this.difficultyRepository.deleteAll()
    }
}

export default DifficultyService