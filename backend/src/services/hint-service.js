class HintService {
    constructor(hintRepository) {
        this.hintRepository = hintRepository
    }

    async getAll() {
        return this.hintRepository.getAll()
    }

    async getById(id) {
        return this.hintRepository.getById(id)
    }

    async getFirst(data) {
        return this.hintRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.hintRepository.getOrCreate(data)
    }

    async create(data) {
        return this.hintRepository.create(data)
    }

    async updateById(id, data) {
        return this.hintRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.hintRepository.deleteById(id)
    }

    async deleteAll() {
        return this.hintRepository.deleteAll()
    }
}

export default HintService