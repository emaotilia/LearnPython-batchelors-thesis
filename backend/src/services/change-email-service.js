class ChangeEmailService {
    constructor(changeEmailRepository) {
        this.changeEmailRepository = changeEmailRepository
    }

    async getAll() {
        return this.changeEmailRepository.getAll()
    }

    async getById(id) {
        return this.changeEmailRepository.getById(id)
    }

    async getFirst(data) {
        return this.changeEmailRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.changeEmailRepository.getOrCreate(data)
    }

    async create(data) {
        return this.changeEmailRepository.create(data)
    }

    async updateById(id, data) {
        return this.changeEmailRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.changeEmailRepository.deleteById(id)
    }

    async deleteAll() {
        return this.changeEmailRepository.deleteAll()
    }
}

export default ChangeEmailService