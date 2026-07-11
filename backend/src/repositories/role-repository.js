import { randomUUID } from "crypto";

class RoleRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async create(data) {
        return await this.prisma.role.create({ data });
    }

    async getAll() {
        return await this.prisma.role.findMany();
    }

    async getById(id) {
        return await this.prisma.role.findUnique({ where: { id } });
    }

    async getFirst(data) {
        return await this.prisma.role.findFirst({ where: data })
    }

    async getOrCreate(data) {
        return (
            await this.prisma.role.findFirst({ where: data }) ||
            await this.prisma.role.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            })
        )
    }

    async updateById(id, data) {
        return await this.prisma.role.update({ where: { id }, data });
    }

    async deleteById(id) {
        return await this.prisma.role.delete({ where: { id } });
    }

    async deleteAll() {
        const { count } = await this.prisma.role.deleteMany();
        return count;
    }
}

export default RoleRepository;