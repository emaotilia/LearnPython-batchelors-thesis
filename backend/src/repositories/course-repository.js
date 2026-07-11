import { randomUUID } from "crypto";

class CourseRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async create(data) {
        return await this.prisma.course.create({ data });
    }

    async getAll() {
        return await this.prisma.course.findMany(
            {
                include: {
                    administrator: {
                        include: {
                            user: true
                        }
                    }
                }
            }
        );
    }

    async getById(id) {
        return await this.prisma.course.findUnique({ where: { id } });
    }

    async getFirst(data) {
        return await this.prisma.course.findFirst({ where: data })
    }

    async getOrCreate(data) {
        return (
            await this.prisma.course.findFirst({ where: data }) ||
            await this.prisma.course.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            })
        )
    }

    async updateById(id, data) {
        return await this.prisma.course.update({ where: { id }, data });
    }

    async deleteById(id) {
        return await this.prisma.course.delete({ where: { id } });
    }

    async deleteAll() {
        const { count } = await this.prisma.course.deleteMany();
        return count;
    }
}

export default CourseRepository;