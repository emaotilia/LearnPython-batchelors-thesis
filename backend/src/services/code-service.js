import NotFoundException from "../exceptions/not-found-exception.js";
import BadRequestException from "../exceptions/bad-request-exception.js";

import { writeToFile } from "../utils/file.js";
import { runPythonScript } from "../utils/python.js";
import { getCodeFolderFilePath } from "../utils/path.js";

class CodeService {
    constructor(exerciseRepository) {
        this.exerciseRepository = exerciseRepository;
    }

    async runCode(exerciseId, code) {
        const exercise = await this.exerciseRepository.getById(exerciseId);

        if (!exercise) {
            throw new NotFoundException(`Exercitiul cu id-ul ${exerciseId} nu a fost gasita!`);
        }

        const pythonScriptPath = getCodeFolderFilePath("script.py");

        writeToFile(pythonScriptPath, code);

        try {
            return await runPythonScript(pythonScriptPath, exercise.input);
        }
        catch (error) {
            const errorString = (error);

            if (errorString.startsWith("File")) {
                throw new BadRequestException(errorString.split(",")[1].trim());
            }

            throw new BadRequestException(error);
        }
    }

    async submitCode(exerciseId, code) {
        const exercise = await this.exerciseRepository.getById(exerciseId);

        if (!exercise) {
            throw new NotFoundException(`Exercitiul cu id-ul ${exerciseId} nu a fost gasita!`);
        }

        const pythonScriptPath = getCodeFolderFilePath("script.py");

        writeToFile(pythonScriptPath, code);

        try {
            const { tests } = exercise;

            const result = {
                tests: []
            };

            for (const test of tests) {
                const runResult = await runPythonScript(pythonScriptPath, test.input);

                result.tests.push({
                    expectedOutput: test.output,
                    actualOutput: runResult,
                    input: test.input,
                    isCorrect: runResult === test.output
                });
            }

            result.isCorrect = result.tests.every(({ isCorrect }) => isCorrect);

            return result;
        }
        catch (error) {
            const errorString = (error);

            if (errorString.startsWith("File")) {
                throw new BadRequestException(errorString.split(",")[1].trim());
            }

            throw new BadRequestException(error);
        }
    }
}

export default CodeService;