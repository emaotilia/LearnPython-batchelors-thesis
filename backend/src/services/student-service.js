class StudentService {
    constructor(studentRepository) {
        this.studentRepository = studentRepository
    }

    async getAll() {
        return this.studentRepository.getAll()
    }

    async getById(id) {
        return this.studentRepository.getById(id)
    }

    async getOrCreate(data) {
        return this.studentRepository.getOrCreate(data)
    }

    async create(data) {
        return this.studentRepository.create(data)
    }

    async deleteById(id) {
        return this.studentRepository.deleteById(id)
    }

    async deleteAll() {
        return this.studentRepository.deleteAll()
    }
}

export default StudentService