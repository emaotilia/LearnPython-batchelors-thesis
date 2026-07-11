class SectionService {
    constructor(sectionRepository) {
        this.sectionRepository = sectionRepository
    }

    async getAll() {
        return this.sectionRepository.getAll()
    }

    async getById(id) {
        return this.sectionRepository.getById(id)
    }

    async getFirst(data) {
        return this.sectionRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.sectionRepository.getOrCreate(data)
    }

    async create(data) {
        return this.sectionRepository.create(data)
    }

    async updateById(id, data) {
        return this.sectionRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.sectionRepository.deleteById(id)
    }

    async deleteAll() {
        return this.sectionRepository.deleteAll()
    }
}

export default SectionService
