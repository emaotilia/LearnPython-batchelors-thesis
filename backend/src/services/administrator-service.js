class AdministratorService {
    constructor(administratorRepository) {
        this.administratorRepository = administratorRepository;
    }

    async getAll() {
        return this.administratorRepository.getAll();
    }

    async getById(id) {
        return this.administratorRepository.getById(id);
    }

    async getByEmail(email) {
        return this.administratorRepository.getByEmail(email);
    }

    async getOrCreate(data) {
        return this.administratorRepository.getOrCreate(data);
    }

    async create(data) {
        return this.administratorRepository.create(data);
    }

    async deleteById(id) {
        return this.administratorRepository.deleteById(id);
    }

    async deleteAll() {
        return this.administratorRepository.deleteAll();
    }
}

export default AdministratorService;