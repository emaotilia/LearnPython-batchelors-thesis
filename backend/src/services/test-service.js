class TestService {
    constructor(testRepository) {
        this.testRepository = testRepository
    }

    async getAll() {
        return this.testRepository.getAll()
    }

    async getById(id) {
        return this.testRepository.getById(id)
    }

    async getFirst(data) {
        return this.testRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.testRepository.getOrCreate(data)
    }

    async create(data) {
        return this.testRepository.create(data)
    }

    async updateById(id, data) {
        return this.testRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.testRepository.deleteById(id)
    }

    async deleteAll() {
        return this.testRepository.deleteAll()
    }
}

export default TestService