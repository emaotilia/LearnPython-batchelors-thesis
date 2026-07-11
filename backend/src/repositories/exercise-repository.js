import { randomUUID } from "crypto"

class ExerciseRepository {
    constructor(prisma) {
        this.prisma = prisma
    }

    async create(data) {
        return await this.prisma.exercise.create({ data })
    }

    async getFirst(data) {
        return await this.prisma.exercise.findFirst({ where: data })
    }

    async getById(id) {
        return await this.prisma.exercise.findUnique({
            include: {
                hints: true,
                tests: true,
                category: true
            },
            where: {
                id
            }
        })
    }

    async getAll() {
        return await this.prisma.exercise.findMany()
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.exercise.findFirst({ where: data })) ||
            (await this.prisma.exercise.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async updateById(id, data) {
        return await this.prisma.exercise.update({ where: { id }, data })
    }

    async deleteById(id) {
        return await this.prisma.exercise.delete({ where: { id } })
    }

    async deleteAll() {
        const { count } = await this.prisma.exercise.deleteMany()
        return count
    }
}

export default ExerciseRepository;