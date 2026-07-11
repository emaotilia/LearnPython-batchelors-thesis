import { randomUUID } from "crypto"

class CategoryRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async create(data) {
        return await this.prisma.category.create({ data });
    }

    async getAll() {
        return await this.prisma.category.findMany();
    }

    async getById(id) {
        return await this.prisma.category.findUnique({ where: { id } });
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.category.findFirst({ where: data })) ||
            (await this.prisma.category.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async getFirst(data) {
        return await this.prisma.category.findFirst({ where: data });
    }

    async updateById(id, data) {
        return await this.prisma.category.update({ where: { id }, data });
    }

    async deleteById(id) {
        return await this.prisma.category.delete({ where: { id } });
    }

    async deleteAll() {
        const { count } = await this.prisma.category.deleteMany();
        return count;
    }
}

export default CategoryRepository;