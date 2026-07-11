import { randomUUID } from "crypto"

class ExerciseSubmissionRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async create(data) {
        return await this.prisma.exerciseSubmission.create({ data });
    }

    async hasStudentSolvedExercise(studentId, exerciseId) {
        const submission = await this.prisma.exerciseSubmission.findFirst({
            where: {
                studentId: studentId,
                exerciseId: exerciseId,
                isCorrect: true
            }
        });

        return !!submission;
    }

    async get(studentId, isCorrect, section) {
        const whereQuery = {
            studentId,
            isCorrect: isCorrect,
            exercise: {
                section: {
                    name: section
                }
            }
        }

        return await this.prisma.exerciseSubmission.findMany({
            select: {
                studentId: true,
                exerciseId: true,
                date: true,
                exercise: {
                    select: {
                        difficulty: {
                            select: {
                                name: true
                            }
                        }
                    }
                }
            },
            where: whereQuery
        });
    }

    async getAll() {
        return await this.prisma.exerciseSubmission.findMany();
    }

    async getById(id) {
        return await this.prisma.exerciseSubmission.findUnique({ where: { id } });
    }

    async getOrCreate(data) {
        return (
            (await this.prisma.exerciseSubmission.findFirst({ where: data })) ||
            (await this.prisma.exerciseSubmission.create({
                data: {
                    id: randomUUID(),
                    ...data
                }
            }))
        )
    }

    async getFirst(data) {
        return await this.prisma.exerciseSubmission.findFirst({ where: data });
    }

    async updateById(id, data) {
        return await this.prisma.exerciseSubmission.update({ where: { id }, data });
    }

    async deleteById(id) {
        return await this.prisma.exerciseSubmission.delete({ where: { id } });
    }

    async deleteAll() {
        const { count } = await this.prisma.exerciseSubmission.deleteMany();
        return count;
    }
}

export default ExerciseSubmissionRepository;