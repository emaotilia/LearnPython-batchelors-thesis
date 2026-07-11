import { randomUUID } from "crypto"

class LaboratoryRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.laboratory.create({ data })
    }

    async getAll() {
        return await this.prisma.laboratory.findMany()
    }

    async getById(id) {
        return await this.prisma.laboratory.findUnique({ where: { id } })
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.laboratory.findFirst({ where: data })) ||
            (await this.prisma.laboratory.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async getFirst(data) {
        return await this.prisma.laboratory.findFirst({ where: data })
    }

    async updateById(id, data) {
        return await this.prisma.laboratory.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.laboratory.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.laboratory.deleteMany()
        return count
    }
}

export default LaboratoryRepository