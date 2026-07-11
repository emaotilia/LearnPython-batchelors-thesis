class StudentRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.student.create({ data })
    }

    async getAll() {
        return await this.prisma.student.findMany()
    }

    async getById(id) {
        return await this.prisma.student.findUnique({ where: { id } })
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.student.findFirst({ where: data })) ||
            (await this.prisma.student.create({ data }))
        )
    }

    async deleteById(id) {
        return await this.prisma.student.delete({ where: { id } })
    }

    async deleteAll() {
        const students = await this.prisma.student.findMany()
        const { count } = await this.prisma.user.deleteMany({
            where: {
                id: {
                    in: students.map(student => student.id)
                }
            }
        })
        return count
    }
}

export default StudentRepository