class ChangePasswordService {
    constructor(changePasswordRepository) {
        this.changePasswordRepository = changePasswordRepository
    }

    async getAll() {
        return this.changePasswordRepository.getAll()
    }

    async getById(id) {
        return this.changePasswordRepository.getById(id)
    }

    async getFirst(data) {
        return this.changePasswordRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.changePasswordRepository.getOrCreate(data)
    }

    async create(data) {
        return this.changePasswordRepository.create(data)
    }

    async updateById(id, data) {
        return this.changePasswordRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.changePasswordRepository.deleteById(id)
    }

    async deleteAll() {
        return this.changePasswordRepository.deleteAll()
    }
}

export default ChangePasswordService