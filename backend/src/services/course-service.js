class CourseService {
    constructor(courseRepository) {
        this.courseRepository = courseRepository;
    }

    async getAll() {
        return this.courseRepository.getAll();
    }

    async getById(id) {
        return this.courseRepository.getById(id);
    }

    async getFirst(data) {
        return this.courseRepository.getFirst(data);
    }

    async getOrCreate(data) {
        return this.courseRepository.getOrCreate(data);
    }

    async create(data) {
        return this.courseRepository.create(data);
    }

    async updateById(id, data) {
        return this.courseRepository.updateById(id, data);
    }

    async deleteById(id) {
        return this.courseRepository.deleteById(id);
    }

    async deleteAll() {
        return this.courseRepository.deleteAll();
    }
}

export default CourseService;