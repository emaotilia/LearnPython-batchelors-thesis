class CategoryService {
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    async getAll() {
        return this.categoryRepository.getAll();
    }

    async getById(id) {
        return this.categoryRepository.getById(id)
    }

    async getFirst(data) {
        return this.categoryRepository.getFirst(data);
    }

    async getOrCreate(data) {
        return this.categoryRepository.getOrCreate(data);
    }

    async create(data) {
        return this.categoryRepository.create(data);
    }

    async updateById(id, data) {
        return this.categoryRepository.updateById(id, data);
    }

    async deleteById(id) {
        return this.categoryRepository.deleteById(id);
    }

    async deleteAll() {
        return this.categoryRepository.deleteAll();
    }
}

export default CategoryService;
