class AdministratorRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.administrator.create({ data })
    }

    async getAll() {
        return await this.prisma.administrator.findMany()
    }

    async getById(id) {
        return await this.prisma.administrator.findUnique({ where: { id } })
    }

    async getByEmail(email) {
        return await this.prisma.administrator.findFirst({ where: { user: { email } } })
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.administrator.findFirst({ where: data })) ||
            (await this.prisma.administrator.create({ data }))
        )
    }

    async deleteById(id) {
        return await this.prisma.administrator.delete({ where: { id } })
    }

    async deleteAll() {
        const administrators = await this.prisma.administrator.findMany()
        const { count } = await this.prisma.user.deleteMany({
            where: {
                id: {
                    in: administrators.map(administrator => administrator.id)
                }
            }
        })
        return count
    }
}

export default AdministratorRepository