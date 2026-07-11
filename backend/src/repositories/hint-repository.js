import { randomUUID } from "crypto"

class HintRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.hint.create({ data })
    }

    async getFirst(data) {
        return await this.prisma.hint.findFirst({ where: data })
    }

    async getById(id) {
        return await this.prisma.hint.findUnique({ where: { id } })
    }

    async getAll() {
        return await this.prisma.hint.findMany()
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.hint.findFirst({ where: data })) ||
            (await this.prisma.hint.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.hint.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.hint.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.hint.deleteMany()
        return count
    }
}

export default HintRepository