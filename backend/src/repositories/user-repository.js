import { randomUUID } from "crypto"

class UserRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.user.create({ data })
    }

    async getFirst(data) {
        return await this.prisma.user.findFirst({ where: data })
    }

    async getById(id) {
        return await this.prisma.user.findUnique({ where: { id } })
    }

    async getByEmail(email) {
        return await this.prisma.user.findFirst({ where: { email } })
    }

    async getAll() {
        return await this.prisma.user.findMany()
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.user.findFirst({ where: data })) ||
            (await this.prisma.user.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.user.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.user.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.user.deleteMany()
        return count
    }
}

export default UserRepository