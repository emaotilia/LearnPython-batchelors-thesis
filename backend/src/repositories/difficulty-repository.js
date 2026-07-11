import { randomUUID } from "crypto"

class DifficultyRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.difficulty.create({ data })
    }

    async getAll() {
        return await this.prisma.difficulty.findMany()
    }

    async getById(id) {
        return await this.prisma.difficulty.findUnique({ where: { id } })
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.difficulty.findFirst({ where: data })) ||
            (await this.prisma.difficulty.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async getFirst(data) {
        return await this.prisma.difficulty.findFirst({ where: data })
    }

    async updateById(id, data) {
        return await this.prisma.difficulty.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.difficulty.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.difficulty.deleteMany()
        return count
    }
}

export default DifficultyRepository
