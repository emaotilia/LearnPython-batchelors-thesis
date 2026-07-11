class RoleService {
    constructor(userTypeRepository) {
      this.userTypeRepository = userTypeRepository
    }
  
    async getAll() {
      return this.userTypeRepository.getAll()
    }
  
    async getById(id) {
      return this.userTypeRepository.getById(id)
    }
  
    async getFirst(data) {
      return this.userTypeRepository.getFirst(data)
    }
  
    async getOrCreate(data) {
      return this.userTypeRepository.getOrCreate(data)
    }
  
    async create(data) {
      return this.userTypeRepository.create(data)
    }
  
    async updateById(id, data) {
      return this.userTypeRepository.updateById(id, data)
    }
  
    async deleteById(id) {
      return this.userTypeRepository.deleteById(id)
    }
  
    async deleteAll() {
      return this.userTypeRepository.deleteAll()
    }
  }
  
  export default RoleService
  