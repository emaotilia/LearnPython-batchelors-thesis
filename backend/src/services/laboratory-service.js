class LaboratoryService {
    constructor(laboratoryRepository) {
        this.laboratoryRepository = laboratoryRepository
    }

    async getAll() {
        return this.laboratoryRepository.getAll()
    }

    async getById(id) {
        return this.laboratoryRepository.getById(id)
    }

    async getFirst(data) {
        return this.laboratoryRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.laboratoryRepository.getOrCreate(data)
    }

    async create(data) {
        return this.laboratoryRepository.create(data)
    }

    async updateById(id, data) {
        return this.laboratoryRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.laboratoryRepository.deleteById(id)
    }

    async deleteAll() {
        return this.laboratoryRepository.deleteAll()
    }
}

export default LaboratoryService