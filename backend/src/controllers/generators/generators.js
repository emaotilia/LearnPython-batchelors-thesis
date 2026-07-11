import asyncHandler from "express-async-handler";

import coursesJson from '../../files/courses.json' assert { type: "json" };
import exercisesJson from '../../files/exercises.json' assert { type: "json" };
import administratorsJson from '../../files/administrators.json' assert { type: "json" };

import { generatePasswordHash } from "../../utils/password.js";

class GeneratorController {
    constructor(
        roleService,
        userService,
        hintService,
        testService,
        courseService,
        sectionService,
        categoryService,
        exerciseService,
        difficultyService,
        laboratoryService,
        administratorService,
        trainingExerciseService,
        laboratoryExerciseService
    ) {
        this.roleService = roleService;
        this.userService = userService;
        this.hintService = hintService;
        this.testService = testService;
        this.courseService = courseService;
        this.sectionService = sectionService;
        this.categoryService = categoryService;
        this.exerciseService = exerciseService;
        this.difficultyService = difficultyService;
        this.laboratoryService = laboratoryService;
        this.administratorService = administratorService;
        this.trainingExerciseService = trainingExerciseService;
        this.laboratoryExerciseService = laboratoryExerciseService;
    }

    generateAdministrators = asyncHandler(async (_req, res) => {
        await this.administratorService.deleteAll();

        for (const administratorJson of administratorsJson) {
            const { firstName, lastName, email, password } = administratorJson;

            const hashedPassword = await generatePasswordHash(password);

            const adminRole = await this.roleService.getOrCreate({ name: 'Administrator' });

            const newUser = await this.userService.create({
                email,
                lastName,
                firstName,
                roleId: adminRole.id,
                password: hashedPassword
            })

            await this.administratorService.create({ id: newUser.id })

            console.log(`Administratorul avand email-ul ${email} a fost adaugat cu succes!`)
        }

        res.json({
            message: 'Toti administratorii au fost adaugati cu succes!'
        });
    });

    generateCourses = asyncHandler(async (_req, res) => {
        await this.courseService.deleteAll();

        for (const courseJson of coursesJson) {
            const { name } = courseJson;

            const user = await this.userService.getByEmail('emaotilia@gmail.com');

            const administrator = await this.administratorService.getById(user.id);

            await this.courseService.getOrCreate({ name, administratorId: administrator.id });

            console.log(`Cursul ${name} a fost adaugat cu succes!`)
        }

        res.json({
            message: 'Toate cursurile au fost adaugate cu succes!'
        });
    });

    generateExercises = asyncHandler(async (_req, res) => {
        await this.exerciseService.deleteAll();

        for (const exerciseJson of exercisesJson) {
            const {
                name,
                input,
                hints,
                tests,
                output,
                addedBy,
                sections,
                category,
                difficulty,
                laboratory,
                description,
                inputDescription,
                outputDescription
            } = exerciseJson;

            const exercise = await this.exerciseService.getFirst({ name });

            if (!exercise) {
                const exerciseCategory = await this.categoryService.getOrCreate({ name: category });

                const exerciseDifficulty = await this.difficultyService.getOrCreate({ name: difficulty });

                const administrator = await this.administratorService.getByEmail(addedBy);

                if (!administrator) {
                    throw new NotFoundException(`Nu exista un administrator cu email-ul ${email}!`);
                }

                for (const section of sections) {
                    const exerciseSection = await this.sectionService.getOrCreate({ name: section });

                    const newExercise = await this.exerciseService.create({
                        name,
                        description,
                        inputDescription,
                        outputDescription,
                        input,
                        output,
                        sectionId: exerciseSection.id,
                        categoryId: exerciseCategory.id,
                        difficultyId: exerciseDifficulty.id,
                        administratorId: administrator.id
                    });

                    for (const hint of hints) {
                        await this.hintService.create({ text: hint, exerciseId: newExercise.id });
                    }

                    for (const test of tests) {
                        await this.testService.create({ input: test.input, output: test.output, exerciseId: newExercise.id });
                    }

                    switch (section) {
                        case "Laboratoare":
                            if (laboratory) {
                                const laboratoryEntity = await this.laboratoryService.getOrCreate({ name: laboratory });
                                await this.laboratoryExerciseService.create({ exerciseId: newExercise.id, laboratoryId: laboratoryEntity.id });
                            }
                            break;
                        case "Antrenament":
                            await this.trainingExerciseService.create({ exerciseId: newExercise.id });
                            break;
                    }
                }
            }
        }

        res.json({
            message: 'Exercitiile au fost adaugate cu succes!'
        });
    });
}

export default GeneratorController;