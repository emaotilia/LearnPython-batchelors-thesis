class LaboratoryExerciseRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async create(data) {
        return await this.prisma.laboratoryExercise.create({ data })
    }

    async getByDifficulties(difficulties) {
        return await this.prisma.laboratoryExercise.findMany({
            include: {
                laboratory: true,
                exercise: {
                    include: {
                        difficulty: true
                    }
                }
            },
            where: {
                exercise: {
                    difficulty: {
                        name: {
                            in: difficulties
                        }
                    }
                }
            }
        });
    }

    async deleteAll() {
        const { count } = await this.prisma.laboratoryExercise.deleteMany();
        return count;
    }
}

export default LaboratoryExerciseRepository;