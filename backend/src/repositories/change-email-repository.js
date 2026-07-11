import { randomUUID } from "crypto"

class ChangeEmailRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.changeEmail.create({ data })
    }

    async getFirst(data) {
        return await this.prisma.changeEmail.findFirst({ where: data })
    }

    async getById(id) {
        return await this.prisma.changeEmail.findUnique({ where: { id } })
    }

    async getAll() {
        return await this.prisma.changeEmail.findMany()
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.changeEmail.findFirst({ where: data })) ||
            (await this.prisma.changeEmail.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.changeEmail.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.changeEmail.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.changeEmail.deleteMany()
        return count
    }
}

export default ChangeEmailRepository