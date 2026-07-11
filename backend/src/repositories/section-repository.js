import { randomUUID } from "crypto"

class SectionRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.section.create({ data })
    }

    async getAll() {
        return await this.prisma.section.findMany()
    }

    async getById(id) {
        return await this.prisma.section.findUnique({ where: { id } })
    }

    async getFirst(data) {
        return await this.prisma.section.findFirst({ where: data })
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.section.findFirst({ where: data })) ||
            (await this.prisma.section.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.section.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.section.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.section.deleteMany()
        return count
    }
}

export default SectionRepository
