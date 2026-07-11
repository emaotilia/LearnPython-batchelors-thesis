import { randomUUID } from "crypto"

class PendingUserRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.pendingUser.create({ data })
    }

    async getFirst(data) {
        return await this.prisma.pendingUser.findFirst({ where: data })
    }

    async getById(id) {
        return await this.prisma.pendingUser.findUnique({ where: { id } })
    }

    async getAll() {
        return await this.prisma.pendingUser.findMany()
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.pendingUser.findFirst({ where: data })) ||
            (await this.prisma.pendingUser.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.pendingUser.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.pendingUser.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.pendingUser.deleteMany()
        return count
    }
}

export default PendingUserRepository