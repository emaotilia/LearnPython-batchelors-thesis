import { randomUUID } from "crypto"

class ChangePasswordRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.changePassword.create({ data })
    }

    async getFirst(data) {
        return await this.prisma.changePassword.findFirst({ where: data })
    }

    async getById(id) {
        return await this.prisma.changePassword.findUnique({ where: { id } })
    }

    async getAll() {
        return await this.prisma.changePassword.findMany()
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.changePassword.findFirst({ where: data })) ||
            (await this.prisma.changePassword.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.changePassword.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.changePassword.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.changePassword.deleteMany()
        return count
    }
}

export default ChangePasswordRepository