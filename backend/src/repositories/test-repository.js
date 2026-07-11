import { randomUUID } from "crypto"

class TestRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.test.create({ data })
    }

    async getFirst(data) {
        return await this.prisma.test.findFirst({ where: data })
    }

    async getById(id) {
        return await this.prisma.test.findUnique({ where: { id } })
    }

    async getAll() {
        return await this.prisma.test.findMany()
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.test.findFirst({ where: data })) ||
            (await this.prisma.test.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.test.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.test.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.test.deleteMany()
        return count
    }
}

export default TestRepository