class UserService {
    constructor(userRepository) {
        this.userRepository = userRepository
    }

    async getAll() {
        return this.userRepository.getAll()
    }

    async getById(id) {
        return this.userRepository.getById(id)
    }

    async getByEmail(email) {
        return this.userRepository.getByEmail(email)
    }

    async getFirst(data) {
        return this.userRepository.getFirst(data)
    }

    async getOrCreate(data) {
        return this.userRepository.getOrCreate(data)
    }

    async create(data) {
        return this.userRepository.create(data)
    }

    async updateById(id, data) {
        return this.userRepository.updateById(id, data)
    }

    async deleteById(id) {
        return this.userRepository.deleteById(id)
    }

    async deleteAll() {
        return this.userRepository.deleteAll()
    }
}

export default UserService