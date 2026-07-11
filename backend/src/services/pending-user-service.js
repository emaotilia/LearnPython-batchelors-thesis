class PendingUserService {
    constructor(pendingUserRepository) {
        this.pendingUserRepository = pendingUserRepository
    }

    async getAll() {
        return this.pendingUserRepository.getAll()
    }

    async getById(id) {
        return this.pendingUserRepository.getById(id)
    }

    async getFirst(data) {
        return this.pendingUserRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.pendingUserRepository.getOrCreate(data)
    }

    async create(data) {
        return this.pendingUserRepository.create(data)
    }

    async updateById(id, data) {
        return this.pendingUserRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.pendingUserRepository.deleteById(id)
    }

    async deleteAll() {
        return this.pendingUserRepository.deleteAll()
    }
}

export default PendingUserService