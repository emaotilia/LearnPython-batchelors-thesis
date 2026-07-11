class TrainingExerciseRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async create(data) {
        return await this.prisma.trainingExercise.create({ data });
    }

    async getByDifficulties(difficulties) {
        return await this.prisma.trainingExercise.findMany({
            include: {
                exercise: {
                    include: {
                        category: true,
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
        const { count } = await this.prisma.trainingExercise.deleteMany();
        return count;
    }
}

export default TrainingExerciseRepository;